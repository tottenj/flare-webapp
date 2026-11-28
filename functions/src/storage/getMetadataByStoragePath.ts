import { onRequest, Request } from 'firebase-functions/v2/https';
import { requireMethod } from '../utils/guards/requireMethod';
import { requireInternalApiKey } from '../utils/guards/requireInternalApiKey';
import { INTERNAL_API_KEY } from '../secrets';
import { getInternalApiKey } from '../utils/guards/getInternalApiKey';
import { resolveStorageBucket } from './resolveStorageBucket';
import { isAllowedStoragePath } from './allowedPrefixes';

// Returns the metadata Cloud Storage actually recorded for the object, so the
// app never has to trust client-reported content type or size.
export async function getMetadataByStoragePathHandler(
  req: Request,
  res: Parameters<Parameters<typeof onRequest>[0]>[1]
) {
  if (!requireMethod(req, res, 'POST')) return;
  if (!requireInternalApiKey(req, res, getInternalApiKey())) return;

  if (!req.is('application/json')) {
    res.status(415).json({ code: 'UNSUPPORTED_MEDIA_TYPE' });
    return;
  }

  const { storagePath } = req.body ?? {};
  if (!storagePath || typeof storagePath !== 'string') {
    res.status(400).json({ code: 'STORAGE_MISSING_PATH' });
    return;
  }

  if (!isAllowedStoragePath(storagePath)) {
    res.status(403).json({ code: 'STORAGE_PATH_FORBIDDEN' });
    return;
  }

  try {
    const [metadata] = await resolveStorageBucket().file(storagePath).getMetadata();
    res.status(200).json({
      storagePath,
      contentType: metadata.contentType,
      sizeBytes: Number(metadata.size),
    });
  } catch (err) {
    if ((err as { code?: number })?.code === 404) {
      res.status(404).json({ code: 'STORAGE_NOT_FOUND' });
      return;
    }
    res.status(500).json({ code: 'STORAGE_METADATA_FAILED' });
  }
}

export const getMetadataByStoragePath = onRequest(
  { secrets: [INTERNAL_API_KEY] },
  getMetadataByStoragePathHandler
);
