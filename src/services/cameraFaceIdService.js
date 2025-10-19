// Camera-based Face ID (demo only): captures a frame, computes a perceptual hash (aHash),
// and stores/compares it locally. NOT secure; use WebAuthn for production.

const STORAGE_KEY = 'gm_faceid_hash_v1';

function getVideoStream() {
  return navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 320, height: 240 } });
}

function captureFrameToCanvas(video, targetSize = 32) {
  const canvas = document.createElement('canvas');
  canvas.width = targetSize;
  canvas.height = targetSize;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, targetSize, targetSize);
  return canvas;
}

function computeAHashFromCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  const img = ctx.getImageData(0, 0, width, height);
  // convert to grayscale
  const gray = [];
  for (let i = 0; i < img.data.length; i += 4) {
    const r = img.data[i], g = img.data[i + 1], b = img.data[i + 2];
    const y = 0.299 * r + 0.587 * g + 0.114 * b;
    gray.push(y);
  }
  const avg = gray.reduce((a, b) => a + b, 0) / gray.length;
  // build bits
  let bits = '';
  for (let i = 0; i < gray.length; i++) bits += gray[i] > avg ? '1' : '0';
  return bits;
}

function hammingDistance(a, b) {
  if (!a || !b || a.length !== b.length) return Infinity;
  let d = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++;
  return d;
}

export const cameraFaceIdService = {
  async enroll() {
    const stream = await getVideoStream();
    const video = document.createElement('video');
    video.srcObject = stream;
    await video.play();
    await new Promise(r => setTimeout(r, 500)); // warmup
    const canvas = captureFrameToCanvas(video, 32);
    const hash = computeAHashFromCanvas(canvas);
    stream.getTracks().forEach(t => t.stop());
    localStorage.setItem(STORAGE_KEY, hash);
    return { ok: true };
  },

  async verify(threshold = 300) {
    const enrolled = localStorage.getItem(STORAGE_KEY);
    if (!enrolled) return { ok: false, reason: 'no_enrollment' };
    const stream = await getVideoStream();
    const video = document.createElement('video');
    video.srcObject = stream;
    await video.play();
    await new Promise(r => setTimeout(r, 500));
    const canvas = captureFrameToCanvas(video, 32);
    const hash = computeAHashFromCanvas(canvas);
    stream.getTracks().forEach(t => t.stop());
    const dist = hammingDistance(enrolled, hash);
    return { ok: dist <= threshold, distance: dist };
  },

  clear() {
    localStorage.removeItem(STORAGE_KEY);
  }
};

export default cameraFaceIdService;





