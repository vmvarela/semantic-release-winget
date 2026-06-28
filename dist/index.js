import { WingetConfigSchema, github } from '@vmvarela/semantic-release-shared';
export async function verifyConditions(config, context) {
    WingetConfigSchema.parse(config);
    const token = context.env.GH_TOKEN || context.env.GITHUB_TOKEN;
    if (!token)
        throw new Error('[winget] GH_TOKEN or GITHUB_TOKEN required');
    if (!context.env.WINGET_DISPATCH_REPO)
        throw new Error('[winget] WINGET_DISPATCH_REPO env required');
    context.logger.log('[winget] Config valid');
}
export async function publish(config, context) {
    const { identifier } = config;
    const version = context.nextRelease.version;
    const dispatchRepo = context.env.WINGET_DISPATCH_REPO;
    await github.dispatchRepoEvent(dispatchRepo, 'winget-submit', {
        identifier,
        version,
        source_repo: context.repositoryUrl,
    });
    context.logger.log(`[winget] Dispatched winget-submit for ${identifier} v${version}`);
    return { artifacts: [], version };
}
//# sourceMappingURL=index.js.map