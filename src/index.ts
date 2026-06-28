import { WingetConfigSchema, github } from '@vmvarela/semantic-release-shared';
import type { WingetConfig, PluginContext, PrepareResult } from '@vmvarela/semantic-release-shared';

export async function verifyConditions(config: unknown, context: PluginContext): Promise<void> {
  WingetConfigSchema.parse(config);
  const token = context.env.GH_TOKEN || context.env.GITHUB_TOKEN;
  if (!token) throw new Error('[winget] GH_TOKEN or GITHUB_TOKEN required');
  if (!context.env.WINGET_DISPATCH_REPO) throw new Error('[winget] WINGET_DISPATCH_REPO env required');
  context.logger.log('[winget] Config valid');
}

export async function publish(config: unknown, context: PluginContext): Promise<PrepareResult> {
  const { identifier } = config as WingetConfig;
  const version = context.nextRelease.version;
  const dispatchRepo = context.env.WINGET_DISPATCH_REPO as string;

  await github.dispatchRepoEvent(dispatchRepo, 'winget-submit', {
    identifier,
    version,
    source_repo: context.repositoryUrl,
  });

  context.logger.log(`[winget] Dispatched winget-submit for ${identifier} v${version}`);
  return { artifacts: [], version };
}
