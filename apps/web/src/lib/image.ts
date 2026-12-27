import { ApiError } from "./client";

/** Shrinks a photo to what the gateway takes and drops its metadata. */
export async function prepare(file: File) {
  if (
    !["image/jpeg", "image/png"].includes(file.type) ||
    file.size > 20 * 1024 * 1024
  )
    throw new ApiError("upload", 413);
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1440 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error();
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const result = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.88),
  );
  if (!result || result.size > 2097152) throw new ApiError("upload", 413);
  return result;
}
