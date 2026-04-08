import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchItems, getItems } from "@/lib/items";

describe("fetchItems", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    delete process.env.S3_BUCKET_URL;
  });

  it("returns hardcoded items when S3_BUCKET_URL is not set", async () => {
    const items = await fetchItems();
    expect(items).toEqual(getItems());
    expect(fetch).not.toHaveBeenCalled();
  });

  it("fetches from S3 when S3_BUCKET_URL is set", async () => {
    process.env.S3_BUCKET_URL = "https://example.s3.amazonaws.com";
    const mockItems = [{ id: "1", name: "Test Item" }];
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => mockItems,
    } as Response);

    const items = await fetchItems();
    expect(fetch).toHaveBeenCalledWith(
      "https://example.s3.amazonaws.com/items.json",
      expect.any(Object)
    );
    expect(items).toEqual(mockItems);
  });

  it("falls back to hardcoded items when S3 returns non-ok response", async () => {
    process.env.S3_BUCKET_URL = "https://example.s3.amazonaws.com";
    vi.mocked(fetch).mockResolvedValueOnce({ ok: false } as Response);

    const items = await fetchItems();
    expect(items).toEqual(getItems());
  });

  it("falls back to hardcoded items when fetch throws", async () => {
    process.env.S3_BUCKET_URL = "https://example.s3.amazonaws.com";
    vi.mocked(fetch).mockRejectedValueOnce(new Error("Network error"));

    const items = await fetchItems();
    expect(items).toEqual(getItems());
  });
});
