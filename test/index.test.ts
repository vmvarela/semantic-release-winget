import { describe, it, expect, beforeEach } from 'vitest';
import { verifyConditions } from '../src/index.js';
import type { PluginContext } from '@vmvarela/semantic-release-shared';

const validConfig = { identifier: 'Vmvarela.MyCLI' };

function makeContext(overrides: Partial<PluginContext> = {}): PluginContext {
  const defaults: PluginContext = {
    logger: { log: () => {}, error: () => {} },
    nextRelease: { version: '1.0.0' },
    branch: { name: 'main' },
    repositoryUrl: 'https://github.com/vmvarela/my-cli',
    env: {},
    cwd: '/tmp/test',
  };
  return { ...defaults, ...overrides };
}

describe('winget', () => {
  let context: PluginContext;
  beforeEach(() => {
    context = makeContext();
  });

  it('requires GH_TOKEN', async () => {
    await expect(verifyConditions(validConfig, context)).rejects.toThrow(/GH_TOKEN/);
  });

  it('requires WINGET_DISPATCH_REPO', async () => {
    const ctx = makeContext({ env: { GH_TOKEN: 'test' } });
    await expect(verifyConditions(validConfig, ctx)).rejects.toThrow(/WINGET_DISPATCH_REPO/);
  });

  it('passes with token + dispatch repo', async () => {
    const ctx = makeContext({
      env: { GH_TOKEN: 'test', WINGET_DISPATCH_REPO: 'vmvarela/winget-packager' },
    });
    await expect(verifyConditions(validConfig, ctx)).resolves.toBeUndefined();
  });

  it('rejects empty config', async () => {
    await expect(verifyConditions({}, context)).rejects.toThrow();
  });

  it('accepts GITHUB_TOKEN as alternative', async () => {
    const ctx = makeContext({
      env: { GITHUB_TOKEN: 'test', WINGET_DISPATCH_REPO: 'vmvarela/winget-packager' },
    });
    await expect(verifyConditions(validConfig, ctx)).resolves.toBeUndefined();
  });
});
