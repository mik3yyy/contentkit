import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"

// The storage must stay private: files open only through the expiring links below.
// Pictures and clips for signed-out visitors come from lib/previews.ts.

const r2 = new S3Client({
  region: "auto",
  forcePathStyle: Boolean(process.env.R2_ENDPOINT),
  // R2_ENDPOINT is only for tests against a local stand-in.
  endpoint: process.env.R2_ENDPOINT ?? `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
})

export async function getUploadUrl(key: string, contentType: string): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: key,
    ContentType: contentType,
  })
  return getSignedUrl(r2, command, { expiresIn: 900 })
}

export async function getDownloadUrl(key: string, filename?: string): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: key,
    // Embed Content-Disposition in the signed URL so browsers download (not open) the file.
    // This also eliminates CORS for link-click downloads (navigation ≠ fetch).
    ...(filename
      ? { ResponseContentDisposition: `attachment; filename="${encodeURIComponent(filename)}"` }
      : {}),
  })
  return getSignedUrl(r2, command, { expiresIn: 3600 })
}
