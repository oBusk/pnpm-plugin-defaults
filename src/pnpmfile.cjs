module.exports = {
  hooks: {
    updateConfig(config) {
      Object.assign(config, {
        ignoreWorkspaceRootCheck: true,
        minimumReleaseAge: 4320,
        minimumReleaseAgeStrict: true,
        minimumReleaseAgeExcludePrune: true,
        minimumReleaseAgeIgnoreMissingTime: false,
        trustPolicy: 'no-downgrade',
        trustPolicyExcludePrune: true,
        catalogPrune: true,
        resolutionMode: 'lowest-direct',
        dedupePeers: true,
        projectScopedOptionalPeers: true,
        addMissingPeerTypes: true,
        shellEmulator: true,
        autoDedupe: true,
        saveTypes: true,
      })
      if (config.lockfile == null || config.lockfile === true) {
        config.lockfile = {}
      }
      if (
        typeof config.lockfile === 'object' &&
        config.lockfile.includeResolutionSettings !== false
      ) {
        config.lockfile.includeResolutionSettings = true
      }
      if (config.update?.githubActions !== false) {
        config.update = { ...config.update, githubActions: true }
      }
      // pnpm rejects `unused` without `rules`, and passes `permissions` either as
      // a plain map of packages or, when `unused` is set, already grouped.
      config.permissions = config.permissions?.unused
        ? config.permissions
        : { unused: 'prune', rules: config.permissions ?? {} }
      if (config.hoistPattern?.length === 1 && config.hoistPattern[0] === '*') {
        config.hoistPattern = []
      }
      return config
    },
  },
}
