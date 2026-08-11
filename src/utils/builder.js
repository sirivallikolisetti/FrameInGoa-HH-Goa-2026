export function builderTitle(role = '', stack = '') {
  const text = `${role} ${stack}`.toLowerCase();
  if (/ai|machine|ml|data/.test(text)) return 'THE AI WAVE RIDER';
  if (/front|react|vue|angular|ui|ux/.test(text)) return 'THE PIXEL SURFER';
  if (/back|node|java|api|server|database|mongo|sql/.test(text)) return 'THE BACKEND ARCHITECT';
  if (/full/.test(text)) return 'THE CODE SURFER';
  if (/design|creative|product/.test(text)) return 'THE CREATIVE BUILDER';
  if (/mobile|android|ios|flutter/.test(text)) return 'THE MOBILE MAKER';
  if (/devops|cloud|aws|azure|docker/.test(text)) return 'THE CLOUD EXPLORER';
  return 'THE PRODUCT BUILDER';
}

export function safeFileName(value = 'Builder') {
  return value.trim().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'Builder';
}
