import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

export const s3Client = new S3Client({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
})

export const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME!

export async function uploadToS3(
  key: string,
  body: Buffer | Blob,
  contentType: string
): Promise<string> {
  await s3Client.send(new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    Body: body,
    ContentType: contentType,
  }))
  return `https://${process.env.AWS_CLOUDFRONT_URL}/${key}`
}

export async function getPresignedUrl(key: string): Promise<string> {
  return getSignedUrl(
    s3Client,
    new GetObjectCommand({ Bucket: BUCKET_NAME, Key: key }),
    { expiresIn: 3600 }
  )
}

export async function deleteFromS3(key: string): Promise<void> {
  await s3Client.send(new DeleteObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
  }))
}

export const S3_PATHS = {
  adCreative:   (clientId: string, filename: string) => `clients/${clientId}/creatives/${filename}`,
  adVideo:      (clientId: string, filename: string) => `clients/${clientId}/videos/${filename}`,
  profilePhoto: (userId: string,   filename: string) => `users/${userId}/avatar/${filename}`,
  report:       (clientId: string, filename: string) => `clients/${clientId}/reports/${filename}`,
}
