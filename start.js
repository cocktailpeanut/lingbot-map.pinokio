module.exports = async (kernel) => {
  const port = await kernel.port()
  const command = [
    "python demo.py",
    "--model_path \"{{args.model_path ? args.model_path : 'checkpoints/lingbot-map.pt'}}\"",
    "{{args.video_path ? '--video_path \"' + args.video_path + '\"' : '--image_folder \"' + (args.image_folder ? args.image_folder : 'example/church') + '\"'}}",
    "{{args.mask_sky ? '--mask_sky' : ''}}",
    "{{args.mode ? '--mode ' + args.mode : ''}}",
    "{{args.window_size ? '--window_size ' + args.window_size : ''}}",
    "{{args.overlap_size ? '--overlap_size ' + args.overlap_size : ''}}",
    "{{args.fps ? '--fps ' + args.fps : ''}}",
    "{{args.first_k ? '--first_k ' + args.first_k : ''}}",
    "{{args.stride ? '--stride ' + args.stride : ''}}",
    "{{args.kv_cache_sliding_window ? '--kv_cache_sliding_window ' + args.kv_cache_sliding_window : ''}}",
    "{{args.num_scale_frames ? '--num_scale_frames ' + args.num_scale_frames : ''}}",
    "{{args.keyframe_interval ? '--keyframe_interval ' + args.keyframe_interval : ''}}",
    "{{args.camera_num_iterations ? '--camera_num_iterations ' + args.camera_num_iterations : ''}}",
    "{{args.no_offload_to_cpu ? '--no-offload_to_cpu' : ''}}",
    "{{args.use_sdpa ? '--use_sdpa' : ''}}",
    `--port ${port}`
  ].join(" ")

  return {
    daemon: true,
    run: [
      {
        when: "{{args.mask_sky && !exists('app/skyseg.onnx')}}",
        method: "fs.download",
        params: {
          url: "https://huggingface.co/JianyuanWang/skyseg/resolve/main/skyseg.onnx",
          path: "app/skyseg.onnx"
        }
      },
      {
        method: "shell.run",
        params: {
          venv: "env",
          path: "app",
          message: [
            command
          ],
          on: [{
            event: "/3d viewer at (http:\\/\\/[A-Za-z0-9.:-]+)/i",
            done: true
          }, {
            event: "/Traceback \\(most recent call last\\):/",
            kill: true
          }, {
            event: "/Errno 2.*No such file or directory: ''/i",
            break: false
          }, {
            event: "/ValueError.*unsupported.*http.*method/i",
            break: false
          }]
        }
      },
      {
        when: "{{input.event && input.event[1]}}",
        method: "local.set",
        params: {
          url: "{{input.event[1]}}"
        }
      }
    ]
  }
}
