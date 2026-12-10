// States are an API contract, not UI copy. Renaming requires an RFC.
export const STATES = Object.freeze({
  VALID: 'valid',
  BROKEN: 'broken',
  NO_CREDENTIALS: 'no_credentials',
  UNSUPPORTED: 'unsupported'
});

export const WARNINGS = Object.freeze({
  UNTRUSTED_SIGNER: 'untrusted_signer',
  REVOKED: 'revoked',
  OUT_OF_WINDOW: 'out_of_window',
  STALE_TRUSTLIST: 'stale_trustlist',
  URL_REWRITTEN: 'url_rewritten',
  SCREENSHOT_SUSPECTED: 'screenshot_suspected',
  FORMAT_LOSSY: 'format_lossy'
});
