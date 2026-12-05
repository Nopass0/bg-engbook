use crate::App;
use axum::{
    Json,
    body::Bytes,
    extract::State,
    http::{StatusCode, header},
    response::IntoResponse,
};
use serde::Deserialize;
use sherpa_onnx::{
    GenerationConfig, OfflineTts, OfflineTtsConfig, OfflineTtsKokoroModelConfig,
    OfflineTtsModelConfig,
};
use std::{
    io::Cursor,
    path::Path,
    sync::{Arc, Mutex},
};
use tokio::sync::Semaphore;

#[derive(Clone)]
pub struct Speech {
    engine: Arc<Mutex<Option<OfflineTts>>>,
    slot: Arc<Semaphore>,
}
impl Default for Speech {
    fn default() -> Self {
        Self {
            engine: Arc::default(),
            slot: Arc::new(Semaphore::new(1)),
        }
    }
}
#[derive(Deserialize)]
pub struct Input {
    text: String,
    voice: String,
    speed: f32,
    hesitate: bool,
}

pub async fn generate(
    State(app): State<App>,
    Json(input): Json<Input>,
) -> Result<impl IntoResponse, StatusCode> {
    let sid = match input.voice.as_str() {
        "af_heart" => 3,
        "am_adam" => 11,
        "bf_emma" => 21,
        "bm_george" => 26,
        _ => return Err(StatusCode::BAD_REQUEST),
    };
    if input.text.trim().is_empty()
        || input.text.chars().count() > 600
        || input.text.contains('\0')
        || !(0.75..=1.25).contains(&input.speed)
    {
        return Err(StatusCode::BAD_REQUEST);
    }
    let slot = app.speech.slot.clone();
    let permit = tokio::time::timeout(std::time::Duration::from_secs(10), slot.acquire_owned())
        .await
        .map_err(|_| StatusCode::SERVICE_UNAVAILABLE)?
        .map_err(|_| StatusCode::SERVICE_UNAVAILABLE)?;
    let result = tokio::task::spawn_blocking(move || {
        let _permit = permit;
        render(&app.speech, input, sid)
    })
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)??;
    Ok(([(header::CONTENT_TYPE, "audio/wav")], result))
}

fn render(speech: &Speech, input: Input, sid: i32) -> Result<Bytes, StatusCode> {
    let mut engine = speech
        .engine
        .lock()
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    if engine.is_none() {
        let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("../models/kokoro");
        let model = root.join("model.int8.onnx");
        if !model.is_file()
            || !root.join("voices.bin").is_file()
            || !root.join("espeak-ng-data").is_dir()
        {
            return Err(StatusCode::SERVICE_UNAVAILABLE);
        }
        let path = |name| Some(root.join(name).to_string_lossy().into_owned());
        let config = OfflineTtsConfig {
            model: OfflineTtsModelConfig {
                kokoro: OfflineTtsKokoroModelConfig {
                    model: path("model.int8.onnx"),
                    voices: path("voices.bin"),
                    tokens: path("tokens.txt"),
                    data_dir: path("espeak-ng-data"),
                    lang: Some("en-us".into()),
                    ..Default::default()
                },
                num_threads: 2,
                provider: Some("cpu".into()),
                ..Default::default()
            },
            max_num_sentences: 1,
            silence_scale: 0.8,
            ..Default::default()
        };
        *engine = OfflineTts::create(&config);
    }
    let text = if input.hesitate {
        format!("Well, um... {}", input.text)
    } else {
        input.text
    };
    let audio = engine
        .as_ref()
        .ok_or(StatusCode::SERVICE_UNAVAILABLE)?
        .generate_with_config::<fn(&[f32], f32) -> bool>(
            &text,
            &GenerationConfig {
                sid,
                speed: input.speed,
                ..Default::default()
            },
            None,
        )
        .ok_or(StatusCode::BAD_GATEWAY)?;
    let mut output = Cursor::new(Vec::new());
    let mut wav = hound::WavWriter::new(
        &mut output,
        hound::WavSpec {
            channels: 1,
            sample_rate: audio.sample_rate() as u32,
            bits_per_sample: 16,
            sample_format: hound::SampleFormat::Int,
        },
    )
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    for &sample in audio.samples() {
        wav.write_sample((sample.clamp(-1.0, 1.0) * 32767.0) as i16)
            .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    }
    wav.finalize()
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(output.into_inner().into())
}
