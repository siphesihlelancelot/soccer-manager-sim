export async function sliceSpriteSheet(imageUrl: string, cols = 5, rows = 4, removeDarkBg = true): Promise<string[]> {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = imageUrl;
  await img.decode();

  const tileW = Math.floor(img.width / cols);
  const tileH = Math.floor(img.height / rows);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [];
  canvas.width = tileW;
  canvas.height = tileH;

  const tiles: string[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.clearRect(0, 0, tileW, tileH);
      ctx.drawImage(img, c * tileW, r * tileH, tileW, tileH, 0, 0, tileW, tileH);
      if (removeDarkBg) {
        const frame = ctx.getImageData(0, 0, tileW, tileH);
        const data = frame.data;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i] < 24 && data[i + 1] < 30 && data[i + 2] < 46) {
            data[i + 3] = 0;
          }
        }
        ctx.putImageData(frame, 0, 0);
      }
      tiles.push(canvas.toDataURL('image/png'));
    }
  }
  return tiles;
}
