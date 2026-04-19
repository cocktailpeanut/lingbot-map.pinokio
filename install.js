module.exports = {
  run: [
    {
      when: "{{!exists('app/.git')}}",
      method: "shell.run",
      params: {
        message: [
          "git clone --depth 1 https://github.com/Robbyant/lingbot-map.git app",
        ]
      }
    },
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          venv: "env",
          path: "app"
        }
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install -U pip setuptools wheel",
          "uv pip install -e ."
        ]
      }
    },
    {
      when: "{{platform === 'linux' && gpu === 'nvidia'}}",
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install flashinfer-python -i https://flashinfer.ai/whl/cu128/torch2.9/"
        ]
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install -e \".[vis]\""
        ]
      }
    },
    {
      when: "{{!exists('app/skyseg.onnx')}}",
      method: "fs.download",
      params: {
        url: "https://huggingface.co/JianyuanWang/skyseg/resolve/main/skyseg.onnx",
        path: "app/skyseg.onnx"
      }
    },
    {
      method: "script.start",
      params: {
        uri: "download-model.js",
        params: {
          filename: "lingbot-map.pt"
        }
      }
    },
    {
      method: "fs.link",
      params: {
        venv: "app/env"
      }
    }
  ]
}
