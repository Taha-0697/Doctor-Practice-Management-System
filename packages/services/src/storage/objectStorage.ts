import { Files } from "files-sdk";
import { neon } from "files-sdk/neon";

const getFiles = () => new Files({ adapter: neon({ bucket: "uploads" }) });

export async function uploadDataUrlOrBuffer(
  key: string,
  data: string | Buffer,
) {
  let body: string | Buffer = data;
  let contentType = "application/octet-stream";
  if (typeof data === "string" && data.startsWith("data:")) {
    const m = data.match(/^data:([^;]+);base64,(.+)$/);
    if (m) {
      contentType = m[1];
      body = Buffer.from(m[2], "base64");
    }
  }
  await getFiles().upload(key, body, { contentType });
  return key;
}

export async function resolveStorageUrl(key: string | null | undefined) {
  if (!key || key.startsWith("data:") || key.startsWith("http"))
    return key ?? null;
  try {
    return await getFiles().url(key, { expiresIn: 3600 });
  } catch {
    return key;
  }
}
