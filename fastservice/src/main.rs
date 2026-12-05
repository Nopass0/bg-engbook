mod decision_runtime;
mod speech;

use axum::{
    Json, Router,
    body::Bytes,
    extract::{DefaultBodyLimit, Path, Request, State},
    http::{StatusCode, header},
    middleware::{self, Next},
    response::{IntoResponse, Response},
    routing::{get, post},
};
use moka::future::Cache;
use serde::Deserialize;
use serde_json::{Value, json};
use std::{env, sync::Arc, time::Duration};
use subtle::ConstantTimeEq;
use tokio::sync::Semaphore;

#[derive(Clone)]
struct App {
    token: String,
    cache: Cache<String, Bytes>,
    speech: speech::Speech,
    client: reqwest::Client,
    d3_url: String,
    d3_key: Option<String>,
    d3_model: String,
    d3_slot: Arc<Semaphore>,
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let secret_path = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("../.local/dev.env");
    // dm can start this process before the API has provisioned its local secret.
    let token = loop {
        if let Ok(token) = env::var("FAST_TOKEN") {
            break token;
        }
        let _ = dotenvy::from_path(&secret_path);
        tokio::time::sleep(Duration::from_millis(250)).await;
    };
    if token.len() < 32 {
        return Err("FAST_TOKEN must contain at least 32 bytes".into());
    }
    let (_local_model, d3_model) = decision_runtime::launch().await;
    let app = App {
        token,
        cache: Cache::builder()
            .max_capacity(64 * 1024 * 1024)
            .weigher(|_: &String, data: &Bytes| data.len() as u32 + 256)
            .time_to_live(Duration::from_secs(3600))
            .build(),
        speech: speech::Speech::default(),
        client: reqwest::Client::builder()
            .timeout(Duration::from_secs(110))
            .build()?,
        d3_url: env::var("D3_SYSTEM_ONE_URL")
            .unwrap_or_else(|_| "http://127.0.0.1:8899/v1/systemone".into()),
        d3_key: env::var("D3_API_KEY")
            .ok()
            .filter(|value| !value.is_empty()),
        d3_slot: Arc::new(Semaphore::new(1)),
        d3_model,
    };
    let router = Router::new()
        .route("/tts", post(speech::generate))
        .route("/decision", post(decision))
        .route(
            "/cache/{key}",
            get(read_cache).put(write_cache).delete(remove_cache),
        )
        .layer(DefaultBodyLimit::max(8 * 1024 * 1024))
        .route_layer(middleware::from_fn_with_state(app.clone(), authenticate))
        .route("/health", get(|| async { Json(json!({"ok": true})) }))
        .with_state(app);
    let listener = tokio::net::TcpListener::bind("127.0.0.1:3200").await?;
    println!("Fast service listening on {}", listener.local_addr()?);
    axum::serve(listener, router).await?;
    Ok(())
}

async fn authenticate(State(app): State<App>, req: Request, next: Next) -> Response {
    let actual = req
        .headers()
        .get(header::AUTHORIZATION)
        .and_then(|h| h.to_str().ok())
        .and_then(|h| h.strip_prefix("Bearer "))
        .unwrap_or("");
    if actual.as_bytes().ct_eq(app.token.as_bytes()).into() {
        next.run(req).await
    } else {
        StatusCode::UNAUTHORIZED.into_response()
    }
}

async fn read_cache(State(app): State<App>, Path(key): Path<String>) -> Result<Bytes, StatusCode> {
    app.cache.get(&key).await.ok_or(StatusCode::NOT_FOUND)
}
async fn write_cache(State(app): State<App>, Path(key): Path<String>, body: Bytes) -> StatusCode {
    if key.len() > 128 {
        return StatusCode::BAD_REQUEST;
    }
    app.cache.insert(key, body).await;
    StatusCode::NO_CONTENT
}
async fn remove_cache(State(app): State<App>, Path(key): Path<String>) -> StatusCode {
    app.cache.invalidate(&key).await;
    StatusCode::NO_CONTENT
}

#[derive(Deserialize)]
struct Decision {
    text: String,
    questions: serde_json::Map<String, Value>,
    #[serde(default)]
    images: Vec<String>,
}
async fn decision(
    State(app): State<App>,
    Json(input): Json<Decision>,
) -> Result<Json<Value>, StatusCode> {
    let image_types = [
        "data:image/webp;base64,",
        "data:image/png;base64,",
        "data:image/jpeg;base64,",
    ];
    if input.text.len() > 16000
        || input.questions.is_empty()
        || input.questions.len() > 8
        || input.images.len() > 2
        || input.images.iter().any(|image| {
            image.len() > 1_400_000 || !image_types.iter().any(|prefix| image.starts_with(prefix))
        })
    {
        return Err(StatusCode::BAD_REQUEST);
    }
    let _permit = app
        .d3_slot
        .try_acquire()
        .map_err(|_| StatusCode::SERVICE_UNAVAILABLE)?;
    let mut request = app
        .client
        .post(&app.d3_url)
        .json(&json!({"model":app.d3_model,"state":input.text,"questions":input.questions,"images":input.images}));
    if let Some(key) = &app.d3_key {
        request = request.bearer_auth(key);
    }
    let result = request.send().await.map_err(|_| StatusCode::BAD_GATEWAY)?;
    let result = result
        .error_for_status()
        .map_err(|_| StatusCode::BAD_GATEWAY)?;
    Ok(Json(
        result.json().await.map_err(|_| StatusCode::BAD_GATEWAY)?,
    ))
}
