const MAX_SIDE = 2400;

export async function normalizeImage(file) {
  if (!file) throw new Error('Please choose an image.');
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  const isHeic = type.includes('heic') || type.includes('heif') || /\.(heic|heif)$/.test(name);
  const supported = isHeic || type.includes('jpeg') || type.includes('jpg') || type.includes('png') || /\.(jpe?g|png|heic|heif)$/.test(name);
  if (!supported) throw new Error('Please use a JPG, PNG or HEIC photo.');
  if (file.size > 25 * 1024 * 1024) throw new Error('That photo is too large. Please choose an image under 25 MB.');

  let blob = file;
  if (isHeic) {
    try {
      if (!window.heic2any) {
        await loadScript('https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js');
      }
      blob = await window.heic2any({ blob: file, toType: 'image/jpeg', quality: 0.92 });
      if (Array.isArray(blob)) blob = blob[0];
    } catch {
      throw new Error('This HEIC photo could not be processed. Try another HEIC or save it as JPG.');
    }
  }

  const url = URL.createObjectURL(blob);
  try {
    const img = await loadImage(url);
    const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.92);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not read this image.'));
    img.src = src;
  });
}

export function loadDataUrl(src) {
  return loadImage(src);
}

function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error('HEIC conversion library could not be loaded. Check your internet connection or save the photo as JPG.'));document.head.appendChild(s);});}
