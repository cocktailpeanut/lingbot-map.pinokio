module.exports = {
  run: [
    {
      method: "hf.download",
      params: {
        path: "app",
        "_": [
          "robbyant/lingbot-map",
          "{{args.filename ? args.filename : 'lingbot-map.pt'}}"
        ],
        "local-dir": "checkpoints"
      }
    }
  ]
}
