const MAX_EDGE = 2000;
const QUALITY = 0.82;

function toBlob(
  canvas: HTMLCanvasElement,
  type: string
): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, QUALITY));
}

export async function resizeImage(
  file: File
): Promise<{ blob: Blob; ext: string; type: string }> {
  const original = {
    blob: file as Blob,
    ext: file.name.split(".").pop() || "jpg",
    type: file.type,
  };
  if (!file.type.startsWith("image/") || file.type === "image/gif") {
    return original;
  }

  try {
    const bitmap = await createImageBitmap(file, {
      imageOrientation: "from-image",
    });
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    // Older Safari silently returns a PNG when asked for WebP.
    let blob = await toBlob(canvas, "image/webp");
    let result = { ext: "webp", type: "image/webp" };
    if (!blob || blob.type !== "image/webp") {
      blob = await toBlob(canvas, "image/jpeg");
      result = { ext: "jpg", type: "image/jpeg" };
    }
    if (!blob || blob.size >= file.size) return original;
    return { blob, ...result };
  } catch {
    return original;
  }
}
