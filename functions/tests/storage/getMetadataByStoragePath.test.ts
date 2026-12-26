import { getMetadataByStoragePathHandler } from '../../src';
import { requireInternalApiKey } from '../../src/utils/guards/requireInternalApiKey';
import { requireMethod } from '../../src/utils/guards/requireMethod';
import { mockRequest, mockResponse } from '../utils/mockHttp';
import { expect } from '@jest/globals';

var fileMock: jest.Mock;
var getMetadataMock: jest.Mock;

jest.mock('../../src/bootstrap/admin', () => {
  getMetadataMock = jest.fn(() =>
    Promise.resolve([{ contentType: 'application/pdf', size: '1234' }])
  );
  fileMock = jest.fn(() => ({ getMetadata: getMetadataMock }));

  return {
    __esModule: true,
    storage: {
      bucket: jest.fn(() => ({ file: fileMock })),
    },
  };
});

jest.mock('../../src/utils/guards/requireInternalApiKey');
jest.mock('../../src/utils/guards/requireMethod');

describe('getMetadataByStoragePath', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (requireMethod as jest.Mock).mockReturnValue(true);
    (requireInternalApiKey as jest.Mock).mockReturnValue(true);
  });

  it('returns the stored metadata for the path', async () => {
    const req = mockRequest({ body: { storagePath: 'org/proofs/uid/file.pdf' } });
    const res = mockResponse();
    await getMetadataByStoragePathHandler(req, res);
    expect(fileMock).toHaveBeenCalledWith('org/proofs/uid/file.pdf');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      storagePath: 'org/proofs/uid/file.pdf',
      contentType: 'application/pdf',
      sizeBytes: 1234,
    });
  });

  it('returns if method not post', async () => {
    (requireMethod as jest.Mock).mockReturnValueOnce(false);
    const req = mockRequest({ method: 'GET' });
    const res = mockResponse();
    await getMetadataByStoragePathHandler(req, res);
    expect(requireMethod).toHaveBeenCalledWith(req, res, 'POST');
    expect(getMetadataMock).not.toHaveBeenCalled();
  });

  it('returns if no internal api key', async () => {
    (requireInternalApiKey as jest.Mock).mockReturnValueOnce(false);
    const req = mockRequest();
    const res = mockResponse();
    await getMetadataByStoragePathHandler(req, res);
    expect(requireInternalApiKey).toHaveBeenCalled();
    expect(getMetadataMock).not.toHaveBeenCalled();
  });

  it('returns 415 if content-type is not application/json', async () => {
    const req = mockRequest({
      body: { storagePath: 'org/proofs/uid/file.pdf' },
      is: jest.fn().mockReturnValue(false),
    });
    const res = mockResponse();
    await getMetadataByStoragePathHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(415);
    expect(res.json).toHaveBeenCalledWith({ code: 'UNSUPPORTED_MEDIA_TYPE' });
    expect(getMetadataMock).not.toHaveBeenCalled();
  });

  it('returns 400 if no storage path', async () => {
    const req = mockRequest();
    const res = mockResponse();
    await getMetadataByStoragePathHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ code: 'STORAGE_MISSING_PATH' });
    expect(getMetadataMock).not.toHaveBeenCalled();
  });

  it.each(['path', 'org/proofs/../users/x'])('returns 403 for forbidden path %s', async (path) => {
    const req = mockRequest({ body: { storagePath: path } });
    const res = mockResponse();
    await getMetadataByStoragePathHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({ code: 'STORAGE_PATH_FORBIDDEN' });
    expect(getMetadataMock).not.toHaveBeenCalled();
  });

  it('returns 404 if the object does not exist', async () => {
    getMetadataMock.mockRejectedValueOnce(Object.assign(new Error('No such object'), { code: 404 }));
    const req = mockRequest({ body: { storagePath: 'org/proofs/uid/missing.pdf' } });
    const res = mockResponse();
    await getMetadataByStoragePathHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ code: 'STORAGE_NOT_FOUND' });
  });

  it('returns 500 on other storage failures', async () => {
    getMetadataMock.mockRejectedValueOnce(new Error('boom'));
    const req = mockRequest({ body: { storagePath: 'org/proofs/uid/file.pdf' } });
    const res = mockResponse();
    await getMetadataByStoragePathHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ code: 'STORAGE_METADATA_FAILED' });
  });
});
