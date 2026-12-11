// Avoid loading cleaner-spec-reporter on Node.js versions it does not support.
const legacyNode = Number(process.versions.node.split('.')[0]) < 24
const reporter = legacyNode
  ? (await import('node:test/reporters')).spec
  : (await import('cleaner-spec-reporter')).default

export default reporter
