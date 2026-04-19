const fs = require("fs")
const path = require("path")

module.exports = async () => {
  const rootConfig = path.resolve(__dirname, ".git", "config")
  const hasLauncherRemote = fs.existsSync(rootConfig) && /\[remote "(origin|upstream)"\]/.test(fs.readFileSync(rootConfig, "utf8"))
  const run = []

  if (hasLauncherRemote) {
    run.push({
      method: "shell.run",
      params: {
        message: "git pull"
      }
    })
  }

  run.push({
    method: "shell.run",
    params: {
      path: "app",
      message: "git pull"
    }
  })

  run.push({
    method: "shell.run",
    params: {
      venv: "env",
      path: "app",
      message: [
        "uv pip install -e ."
      ]
    }
  })

  run.push({
    method: "shell.run",
    params: {
      venv: "env",
      path: "app",
      message: [
        "uv pip install -e \".[vis]\""
      ]
    }
  })

  run.push({
    method: "script.start",
    params: {
      uri: "torch.js",
      params: {
        venv: "env",
        path: "app"
      }
    }
  })

  run.push({
    when: "{{platform === 'linux' && gpu === 'nvidia'}}",
    method: "shell.run",
    params: {
      venv: "env",
      path: "app",
      message: [
        "uv pip install flashinfer-python -i https://flashinfer.ai/whl/cu128/torch2.9/"
      ]
    }
  })

  run.push({
    when: "{{!exists('app/skyseg.onnx')}}",
    method: "fs.download",
    params: {
      url: "https://huggingface.co/JianyuanWang/skyseg/resolve/main/skyseg.onnx",
      path: "app/skyseg.onnx"
    }
  })

  run.push({
    method: "script.start",
    params: {
      uri: "download-model.js",
      params: {
        filename: "lingbot-map.pt"
      }
    }
  })

  run.push({
    when: "{{exists('app/checkpoints/lingbot-map-long.pt')}}",
    method: "script.start",
    params: {
      uri: "download-model.js",
      params: {
        filename: "lingbot-map-long.pt"
      }
    }
  })

  run.push({
    when: "{{exists('app/checkpoints/lingbot-map-stage1.pt')}}",
    method: "script.start",
    params: {
      uri: "download-model.js",
      params: {
        filename: "lingbot-map-stage1.pt"
      }
    }
  })

  return { run }
}
