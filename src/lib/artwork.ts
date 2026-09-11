export function artworkFor(value: string): string {
  const key = /calculator/.test(value) ? 'calculator' : /phone|focus|productivity|privacy|safe|ad-free/.test(value) ? 'phone' : /math|number|count/.test(value) ? 'math' : /trac|writ|motor/.test(value) ? 'tracing' : /curiosity|science|question/.test(value) ? 'curiosity' : 'english';
  return `/images/collection/${key}-960.webp`;
}
