import { sign } from 'node:crypto';

export function signWithKey(privateKey) {
  return async (data) => sign('sha256', data, { key: privateKey, dsaEncoding: 'ieee-p1363' });
}
