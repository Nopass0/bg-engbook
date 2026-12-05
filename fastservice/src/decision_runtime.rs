use std::{env, path::Path, time::Duration};
use tokio::{
    net::TcpStream,
    process::{Child, Command},
};

pub async fn launch() -> (Option<Child>, String) {
    if env::var_os("D3_SYSTEM_ONE_URL").is_some() {
        return (
            None,
            env::var("D3_MODEL").unwrap_or_else(|_| "vllm-sr/d3-mini".into()),
        );
    }
    let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("..");
    let python = env::var_os("ENGBOOK_D3_PYTHON")
        .map(std::path::PathBuf::from)
        .unwrap_or_else(|| {
            root.join(if cfg!(windows) {
                ".local/d3/venv/Scripts/python.exe"
            } else {
                ".local/d3/venv/bin/python"
            })
        });
    let available = ["d3-mini", "d3-edge"]
        .into_iter()
        .find(|id| root.join("models").join(id).join(".ready").is_file());
    let Some(id) = available else {
        return (None, "vllm-sr/d3-mini".into());
    };
    let name = format!("vllm-sr/{id}");
    if !python.is_file()
        || matches!(
            tokio::time::timeout(
                Duration::from_millis(250),
                TcpStream::connect("127.0.0.1:8899")
            )
            .await,
            Ok(Ok(_))
        )
    {
        return (None, name);
    }
    let directory = root.join("models").join(id);
    let device = env::var("D3_DEVICE").unwrap_or_else(|_| "cpu".into());
    let mut process = Command::new(python);
    process
        .arg(directory.join("d3_server.py"))
        .arg("--model")
        .arg(&directory)
        .args([
            "--name",
            &name,
            "--device",
            &device,
            "--host",
            "127.0.0.1",
            "--port",
            "8899",
            "--batch-size",
            "2",
            "--no-warmup",
        ])
        .env("HF_HUB_OFFLINE", "1")
        .env("TRANSFORMERS_OFFLINE", "1")
        .env("PYTHONUTF8", "1")
        .env("OMP_NUM_THREADS", "4")
        .kill_on_drop(true);
    match process.spawn() {
        Ok(child) => {
            println!("D3 запускается: {name} ({device})");
            (Some(child), name)
        }
        Err(error) => {
            eprintln!("D3: {error}");
            (None, name)
        }
    }
}
