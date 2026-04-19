module.exports = {
  version: "7.0",
  title: "LingBot-Map",
  description: "[NVIDIA] Streaming 3D reconstruction from Robbyant. On Linux this launcher follows the upstream FlashInfer path; on Windows it uses the SDPA fallback. https://github.com/Robbyant/lingbot-map",
  icon: "icon.png",
  menu: async (kernel, info) => {
    const installed = info.exists("app/env")
    const hasDefaultModel = info.exists("app/checkpoints/lingbot-map.pt")
    const hasLongModel = info.exists("app/checkpoints/lingbot-map-long.pt")
    const hasStage1Model = info.exists("app/checkpoints/lingbot-map-stage1.pt")
    const usesFlashinfer = kernel.platform === "linux" && kernel.gpu === "nvidia"
    const running = {
      install: info.running("install.js"),
      start: info.running("start.js"),
      update: info.running("update.js"),
      reset: info.running("reset.js"),
      download: info.running("download-model.js")
    }
    const createLaunchpadItem = ({ isDefault = false, text = "Launch" } = {}) => ({
      ...(isDefault ? { default: true } : {}),
      icon: "fa-solid fa-play",
      text,
      href: "control.html?raw=true",
      params: {
        backend: usesFlashinfer ? "flashinfer" : "sdpa",
        platform: kernel.platform,
        has_default_model: hasDefaultModel,
        has_long_model: hasLongModel,
        has_stage1_model: hasStage1Model
      }
    })

    if (running.install) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing",
        href: "install.js",
      }]
    } else if (running.download) {
      return [{
        default: true,
        icon: "fa-solid fa-download",
        text: "Downloading Model",
        href: "download-model.js",
      }]
    } else if (installed) {
      if (running.start) {
        const local = info.local("start.js")
        if (local && local.url) {
          return [{
            default: true,
            icon: "fa-solid fa-cube",
            text: "Open Viewer",
            popout: true,
            href: local.url,
          }, createLaunchpadItem({
            text: "Launchpad"
          }), {
            icon: "fa-solid fa-terminal",
            text: "Terminal",
            href: "start.js",
          }]
        }
        return [createLaunchpadItem({
          text: "Launchpad"
        }), {
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Terminal",
          href: "start.js",
        }]
      } else if (running.update) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Updating",
          href: "update.js",
        }]
      } else if (running.reset) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Resetting",
          href: "reset.js",
        }]
      } else {
        return [
          createLaunchpadItem({
            isDefault: true
          }), {
          icon: "fa-solid fa-rotate",
          text: "Update",
          href: "update.js",
        }, {
          icon: "fa-solid fa-plug",
          text: "Install",
          href: "install.js",
        }, {
          icon: "fa-regular fa-circle-xmark",
          text: "Reset",
          href: "reset.js",
        }]
      }
    }

    return [{
      default: true,
      icon: "fa-solid fa-plug",
      text: "Install",
      href: "install.js",
    }]
  }
}
