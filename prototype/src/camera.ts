export async function startCamera(video: HTMLVideoElement, deviceId?: string) {
  if (!window.isSecureContext) {
    throw new Error('Use trusted HTTPS on your phone or localhost on this computer to enable camera access.')
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('This browser cannot access the camera. Try a current browser with camera support.')
  }
  try {
    video.srcObject = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { ...(deviceId ? { deviceId: { exact: deviceId } } : { facingMode: { ideal: 'environment' } }), width: { ideal: 1920 }, height: { ideal: 1080 } },
    })
    await video.play()
  } catch (error) {
    stopCamera(video)
    if (error instanceof DOMException && error.name === 'NotAllowedError') {
      throw new Error('Camera permission denied. Allow camera access in site and device settings, then try again.')
    }
    throw new Error('Camera unavailable. Connect a webcam or close other apps using the camera, then try again. ' + String(error))
  }
}

export function stopCamera(video: HTMLVideoElement) {
  const stream = video.srcObject as MediaStream | null
  stream?.getTracks().forEach(track => track.stop())
  video.srcObject = null
}

// Match the centered object-fit: cover preview, including on landscape webcams.
export function snapshot(video: HTMLVideoElement) {
  const canvas = document.createElement('canvas')
  canvas.width = 750
  canvas.height = 1050
  const { videoWidth: w, videoHeight: h } = video
  const scale = Math.min(w / canvas.width, h / canvas.height)
  const width = canvas.width * scale
  const height = canvas.height * scale
  canvas.getContext('2d')!.drawImage(video, (w - width) / 2, (h - height) / 2,
    width, height, 0, 0, canvas.width, canvas.height)
  return canvas
}
