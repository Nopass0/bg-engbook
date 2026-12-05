$ErrorActionPreference = 'Stop'
$workspace = Split-Path -Parent $PSScriptRoot
$folder = Join-Path $workspace '.local/d3'
New-Item -ItemType Directory -Force -Path $folder | Out-Null
$env:UV_PYTHON_INSTALL_DIR = Join-Path $folder 'python'
$env:UV_CACHE_DIR = Join-Path $folder 'cache'

$uv = Join-Path $folder 'uv.exe'
if (!(Test-Path -LiteralPath $uv)) {
    $archive = Join-Path $folder 'uv.zip'
    curl.exe -fLsS --retry 2 -o $archive https://github.com/astral-sh/uv/releases/download/0.13.13/uv-x86_64-pc-windows-msvc.zip
    if ($LASTEXITCODE -ne 0) { throw 'Could not download uv' }
    Expand-Archive -LiteralPath $archive -DestinationPath $folder -Force
    Remove-Item -LiteralPath $archive
}

$python = Join-Path $folder 'venv/Scripts/python.exe'
if (!(Test-Path -LiteralPath $python)) {
    & $uv venv --python 3.12 --managed-python (Join-Path $folder 'venv')
    if ($LASTEXITCODE -ne 0) { throw 'Could not create the D3 Python environment' }
}
& $uv pip install --python $python --index-url https://download.pytorch.org/whl/cpu 'torch==2.15.0' 'torchvision==0.29.2'
if ($LASTEXITCODE -ne 0) { throw 'Could not install CPU PyTorch' }
& $uv pip install --python $python 'transformers==5.17.0' pillow opencv-python-headless safetensors accelerate
if ($LASTEXITCODE -ne 0) { throw 'Could not install the D3 runtime dependencies' }
& bun (Join-Path $PSScriptRoot 'decision-model.ts') --download-only
if ($LASTEXITCODE -ne 0) { throw 'Could not download D3 Edge' }
