# @vmvarela/semantic-release-winget

Submit packages to [winget-pkgs](https://github.com/microsoft/winget-pkgs) via repository dispatch during semantic-release.

## Install

```bash
npm install --save-dev @vmvarela/semantic-release-winget
```

## Usage

```yml
# .releaserc.yml
plugins:
  - '@semantic-release/commit-analyzer'
  - '@semantic-release/release-notes-generator'
  - '@semantic-release/github'
  - '@semantic-release/npm'
  - '@semantic-release/git'
  - '@vmvarela/semantic-release-winget'
```

## Configuration

| Option       | Type     | Description            |
|-------------|----------|------------------------|
| `identifier` | `string` | Winget package identifier (e.g. `Vmvarela.MyCLI`) |

### Environment variables

| Variable                 | Description                              |
|--------------------------|------------------------------------------|
| `GH_TOKEN` / `GITHUB_TOKEN` | GitHub token with repo permissions    |
| `WINGET_DISPATCH_REPO`      | Repo to dispatch the winget-submit event to (e.g. `vmvarela/winget-packager`) |
