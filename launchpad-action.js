const forwardedParams = {
  model_path: "{{args.model_path ? args.model_path : 'checkpoints/lingbot-map.pt'}}",
  mask_sky: "{{args.mask_sky ? true : false}}",
  mode: "{{args.mode ? args.mode : 'streaming'}}",
  window_size: "{{args.window_size ? args.window_size : null}}",
  overlap_size: "{{args.overlap_size ? args.overlap_size : null}}",
  fps: "{{args.fps ? args.fps : null}}",
  first_k: "{{args.first_k ? args.first_k : null}}",
  stride: "{{args.stride ? args.stride : null}}",
  kv_cache_sliding_window: "{{args.kv_cache_sliding_window ? args.kv_cache_sliding_window : null}}",
  num_scale_frames: "{{args.num_scale_frames ? args.num_scale_frames : null}}",
  keyframe_interval: "{{args.keyframe_interval ? args.keyframe_interval : 1}}",
  camera_num_iterations: "{{args.camera_num_iterations ? args.camera_num_iterations : 4}}",
  no_offload_to_cpu: "{{args.no_offload_to_cpu ? true : false}}",
  use_sdpa: "{{args.use_sdpa ? true : false}}"
}

module.exports = {
  run: [
    {
      when: "{{args.action === 'example' && running('start.js')}}",
      method: "script.restart",
      params: {
        uri: "start.js",
        params: {
          ...forwardedParams,
          image_folder: "{{args.image_folder ? args.image_folder : 'example/church'}}"
        }
      }
    },
    {
      when: "{{args.action === 'example' && !running('start.js')}}",
      method: "script.start",
      params: {
        uri: "start.js",
        params: {
          ...forwardedParams,
          image_folder: "{{args.image_folder ? args.image_folder : 'example/church'}}"
        }
      }
    },
    {
      when: "{{args.action === 'images'}}",
      method: "script.start",
      params: {
        uri: "pick-images.js",
        params: {
          ...forwardedParams
        }
      }
    },
    {
      when: "{{args.action === 'video'}}",
      method: "script.start",
      params: {
        uri: "pick-video.js",
        params: {
          ...forwardedParams
        }
      }
    },
    {
      when: "{{args.action === 'model'}}",
      method: "script.start",
      params: {
        uri: "download-model.js",
        params: {
          filename: "{{args.filename}}"
        }
      }
    },
    {
      when: "{{args.action === 'install'}}",
      method: "script.start",
      params: {
        uri: "install.js"
      }
    },
    {
      when: "{{args.action === 'update'}}",
      method: "script.start",
      params: {
        uri: "update.js"
      }
    },
    {
      when: "{{args.action === 'reset'}}",
      method: "script.start",
      params: {
        uri: "reset.js"
      }
    }
  ]
}
