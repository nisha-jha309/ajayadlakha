/**
 * Focused SVG sanitizer to remove executable content, event handlers,
 * foreignObject/embed/iframe elements, and unsafe URIs before storing/serving.
 */
export function sanitizeSvg(svgBuffer) {
  let svg = svgBuffer.toString('utf8');

  // Remove XML processing instructions that could load external entities
  svg = svg.replace(/<!DOCTYPE[\s\S]*?>/gi, '');
  svg = svg.replace(/<!ENTITY[\s\S]*?>/gi, '');

  // Strip dangerous container and embedded elements
  const blockedTags = [
    'script',
    'foreignObject',
    'iframe',
    'object',
    'embed',
    'applet',
    'audio',
    'video',
    'link',
    'meta',
  ];
  for (const tag of blockedTags) {
    const pairRegex = new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`, 'gi');
    const selfClosingRegex = new RegExp(`<${tag}\\b[^>]*\\/?>`, 'gi');
    svg = svg.replace(pairRegex, '').replace(selfClosingRegex, '');
  }

  // Strip inline event handler attributes (on*)
  svg = svg.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');

  // Strip javascript:, vbscript:, and data:text/html URIs in href/xlink:href/src
  svg = svg.replace(
    /\s+(?:xlink:)?(?:href|src)\s*=\s*(?:"\s*(?:javascript:|vbscript:|data:text\/html)[^"]*"|'\s*(?:javascript:|vbscript:|data:text\/html)[^']*')/gi,
    ''
  );

  // Strip CSS url(javascript:...) or expression(...)
  svg = svg.replace(/expression\s*\([^)]*\)/gi, '');
  svg = svg.replace(/url\s*\(\s*['"]?\s*javascript:[^)]*\)/gi, '');

  return Buffer.from(svg, 'utf8');
}
