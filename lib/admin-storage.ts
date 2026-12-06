import { uploadData, getUrl } from "aws-amplify/storage";
import type { Item } from "./items";
import { resizeImage } from "./resize-image";

/** Downloads items.json from S3 and parses it. Returns [] on first use or error. */
export async function loadItems(): Promise<Item[]> {
  const bucket = process.env.NEXT_PUBLIC_S3_BUCKET;
  const region = process.env.NEXT_PUBLIC_AWS_REGION || "ap-southeast-2";
  try {
    const res = await fetch(
      `https://${bucket}.s3.${region}.amazonaws.com/items.json?t=${Date.now()}`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

/** Serialises the items array and uploads it to S3 as items.json. */
export async function saveItems(items: Item[]): Promise<void> {
  await uploadData({
    path: "items.json",
    data: new Blob([JSON.stringify(items, null, 2)], {
      type: "application/json",
    }),
    options: { contentType: "application/json" },
  }).result;
}

/**
 * Returns a short-lived presigned URL for an S3 image stored by this app.
 * Falls back to the original URL if the path can't be resolved.
 */
export async function resolveImageUrl(s3Url: string): Promise<string> {
  try {
    const path = new URL(s3Url).pathname.slice(1); // strip leading "/"
    const { url } = await getUrl({
      path,
      options: { expiresIn: 3600, validateObjectExistence: false },
    });
    return url.href;
  } catch {
    return s3Url;
  }
}

/**
 * Uploads an image file to S3 under images/{itemId}/ and returns its
 * public HTTPS URL.
 */
export async function uploadItemImage(
  itemId: string,
  file: File
): Promise<string> {
  const { blob, ext, type } = await resizeImage(file);
  const path = `images/${itemId}/${crypto.randomUUID()}.${ext}`;

  await uploadData({
    path,
    data: blob,
    options: {
      contentType: type,
      cacheControl: "public, max-age=31536000, immutable",
    },
  }).result;

  const bucket = process.env.NEXT_PUBLIC_S3_BUCKET;
  const region = process.env.NEXT_PUBLIC_AWS_REGION || "ap-southeast-2";
  return `https://${bucket}.s3.${region}.amazonaws.com/${path}`;
}
