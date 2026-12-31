export const TRAINED_ALGORITHMIC_MEDIA =
  'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia';

export function buildManifest({ title }) {
  return {
    claim_generator: 'open-provenance/0.1.0',
    title,
    assertions: [
      {
        label: 'c2pa.actions',
        data: {
          actions: [
            {
              action: 'c2pa.created',
              digitalSourceType: TRAINED_ALGORITHMIC_MEDIA
            }
          ]
        }
      }
      // TODO(T3): c2pa.soft-binding — alg from the C2PA approved list, value base64-encoded
    ]
  };
}