module.exports = {
  run: [
    {
      method: "filepicker.open",
      params: {
        title: "Select an image folder",
        type: "folder",
        path: "app/example"
      }
    },
    {
      when: "{{input.paths && input.paths[0]}}",
      method: "local.set",
      params: {
        image_folder: "{{input.paths[0]}}"
      }
    },
    {
      when: "{{local.image_folder && running('start.js')}}",
      method: "script.restart",
      params: {
        uri: "start.js",
        params: {
          model_path: "{{args.model_path ? args.model_path : 'checkpoints/lingbot-map.pt'}}",
          image_folder: "{{local.image_folder}}",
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
      when: "{{local.image_folder && !running('start.js')}}",
      method: "script.start",
      params: {
        uri: "start.js",
        params: {
          model_path: "{{args.model_path ? args.model_path : 'checkpoints/lingbot-map.pt'}}",
          image_folder: "{{local.image_folder}}",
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
