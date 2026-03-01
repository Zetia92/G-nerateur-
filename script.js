const imageInput = document.getElementById('imageInput');
const dropzone = document.getElementById('dropzone');
const scaleFactor = document.getElementById('scaleFactor');
const sharpen = document.getElementById('sharpen');
const enhanceBtn = document.getElementById('enhanceBtn');
const downloadBtn = document.getElementById('downloadBtn');
const originalPreview = document.getElementById('originalPreview');
const enhancedPreview = document.getElementById('enhancedPreview');
const statusText = document.getElementById('statusText');
const canvas = document.getElementById('workCanvas');

let sourceImage = null;
let lastOutputDataUrl = null;

function setStatus(text) {
  statusText.textContent = text;
}

function loadSelectedFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    setStatus("Fichier non valide. Choisis une image.");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      sourceImage = img;
      originalPreview.src = img.src;
      enhanceBtn.disabled = false;
      setStatus(`Image chargée (${img.width}x${img.height}). Prête à améliorer.`);
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

imageInput.addEventListener('change', (event) => {
  loadSelectedFile(event.target.files?.[0]);
});

['dragenter', 'dragover'].forEach((evt) => {
  dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
});

['dragleave', 'drop'].forEach((evt) => {
  dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
  });
});

dropzone.addEventListener('drop', (event) => {
  const file = event.dataTransfer?.files?.[0];
  loadSelectedFile(file);
});

function applySimpleSharpen(ctx, width, height, intensity) {
  if (intensity <= 0) return;

  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const out = new Uint8ClampedArray(data);
  const strength = intensity / 100;

  const idx = (x, y, c) => (y * width + x) * 4 + c;
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      for (let c = 0; c < 3; c++) {
        const center = data[idx(x, y, c)] * 5;
        const neighbors =
          data[idx(x - 1, y, c)] +
          data[idx(x + 1, y, c)] +
          data[idx(x, y - 1, c)] +
          data[idx(x, y + 1, c)];

        const sharpened = center - neighbors;
        out[idx(x, y, c)] = Math.max(
          0,
          Math.min(255, data[idx(x, y, c)] + sharpened * strength * 0.25)
        );
      }
    }
  }

  imageData.data.set(out);
  ctx.putImageData(imageData, 0, 0);
}

enhanceBtn.addEventListener('click', () => {
  if (!sourceImage) return;

  const factor = Number(scaleFactor.value);
  const sharpness = Number(sharpen.value);
  const width = sourceImage.width * factor;
  const height = sourceImage.height * factor;

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sourceImage, 0, 0, width, height);

  applySimpleSharpen(ctx, width, height, sharpness);

  lastOutputDataUrl = canvas.toDataURL('image/png');
  enhancedPreview.src = lastOutputDataUrl;
  downloadBtn.disabled = false;
  setStatus(`Image améliorée en ${width}x${height}.`);
});

downloadBtn.addEventListener('click', () => {
  if (!lastOutputDataUrl) return;
  const a = document.createElement('a');
  a.href = lastOutputDataUrl;
  a.download = 'image-amelioree.png';
  a.click();
});
