module.exports = {
  run: [
    {
      method: "filepicker.open",
      params: {
        title: "Select a video file",
        path: "app/example",
        filetypes: [
          ["Videos", "*.mp4 *.mov *.avi *.mkv *.webm"]
        ]
      }
    },
    {
      when: "{{input.paths && input.paths[0]}}",
      method: "local.set",
      params: {
        source_video_path: "{{input.paths[0]}}",
        video_path: "{{path.resolve(cwd, 'cache/video-' + Array.from(input.paths[0]).reduce((acc, ch) => ((acc * 31) + ch.charCodeAt(0)) >>> 0, 7).toString(16) + path.extname(input.paths[0]).toLowerCase())}}"
      }
    },
    {
      when: "{{local.source_video_path && local.video_path}}",
      method: "fs.copy",
      params: {
        src: "{{local.source_video_path}}",
        dest: "{{local.video_path}}"
      }
    },
    {
      when: "{{local.video_path && running('start.js')}}",
      method: "script.restart",
      params: {
        uri: "start.js",
        params: {
          model_path: "{{args.model_path ? args.model_path : 'checkpoints/lingbot-map.pt'}}",
          video_path: "{{local.video_path}}",
          fps: "{{args.fps ? args.fps : 10}}",
          mask_sky: "{{args.mask_sky ? true : false}}",
          mode: "{{args.mode ? args.mode : 'streaming'}}",
          window_size: "{{args.window_size ? args.window_size : null}}",
          overlap_size: "{{args.overlap_size ? args.overlap_size : null}}",
          first_k: "{{args.first_k ? args.first_k : null}}",
          stride: "{{args.stride ? args.stride : null}}",
          kv_cache_sliding_window: "{{args.kv_cache_sliding_window ? args.kv_cache_sliding_window : null}}",
          num_scale_frames: "{{args.num_scale_frames ? args.num_scale_frames : null}}",
          keyframe_interval: "{{args.keyframe_interval ? args.keyframe_interval : 1}}",
          camera_num_iterations: "{{args.camera_num_iterations ? args.camera_num_iterations : 4}}",
          no_offload_to_cpu: "{{args.no_offload_to_cpu ? true : false}}",
          use_sdpa: "{{args.use_sdpa ? true : false}}"
        }
      }
    },
    {
      when: "{{local.video_path && !running('start.js')}}",
      method: "script.start",
      params: {
        uri: "start.js",
        params: {
          model_path: "{{args.model_path ? args.model_path : 'checkpoints/lingbot-map.pt'}}",
          video_path: "{{local.video_path}}",
          fps: "{{args.fps ? args.fps : 10}}",
          mask_sky: "{{args.mask_sky ? true : false}}",
          mode: "{{args.mode ? args.mode : 'streaming'}}",
          window_size: "{{args.window_size ? args.window_size : null}}",
          overlap_size: "{{args.overlap_size ? args.overlap_size : null}}",
          first_k: "{{args.first_k ? args.first_k : null}}",
          stride: "{{args.stride ? args.stride : null}}",
          kv_cache_sliding_window: "{{args.kv_cache_sliding_window ? args.kv_cache_sliding_window : null}}",
          num_scale_frames: "{{args.num_scale_frames ? args.num_scale_frames : null}}",
          keyframe_interval: "{{args.keyframe_interval ? args.keyframe_interval : 1}}",
          camera_num_iterations: "{{args.camera_num_iterations ? args.camera_num_iterations : 4}}",
          no_offload_to_cpu: "{{args.no_offload_to_cpu ? true : false}}",
          use_sdpa: "{{args.use_sdpa ? true : false}}"
        }
      }
    }
  ]
}
