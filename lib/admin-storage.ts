import { uploadData, downloadData } from "aws-amplify/storage";
import type { Item } from "./items";

/** Downloads items.json from S3 and parses it. Returns [] on first use or error. */
export async function loadItems(): Promise<Item[]> {
  try {
    const { body } = await downloadData({ path: "items.json" }).result;
    const text = await body.text();
    return JSON.parse(text) as Item[];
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
 * Uploads an image file to S3 under images/{itemId}/ and returns its
 * public HTTPS URL.
 */
export async function uploadItemImage(
  itemId: string,
  file: File
): Promise<string> {
  const ext = file.name.split(".").pop() || "jpg";
  const path = `images/${itemId}/${Date.now()}.${ext}`;

  await uploadData({
    path,
    data: file,
    options: { contentType: file.type },
  }).result;

  const bucket = process.env.NEXT_PUBLIC_S3_BUCKET;
  const region = process.env.NEXT_PUBLIC_AWS_REGION || "ap-southeast-2";
  return `https://${bucket}.s3.${region}.amazonaws.com/${path}`;
}
