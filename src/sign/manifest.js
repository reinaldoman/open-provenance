export function buildManifest({ title, signerId }) {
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
              digitalSourceType:
                'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia'
            }
          ]
        }
      }
      // TODO(T3): c2pa.soft-binding — alg from the C2PA approved list, value base64-encoded
    ]
  };
}
