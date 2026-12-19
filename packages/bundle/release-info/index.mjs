import manifest from './package.json' with { type: 'json' }

export const name = 'hep-platform-release-info'

export function describeRelease() {
  return Object.freeze({ name: manifest.name, version: manifest.version, domain: 'platform' })
}

export function apply(ctx) {
  ctx.provide('hepPlatformReleaseInfo', describeRelease)
}
