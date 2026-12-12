import { rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/**
 * Tests get a throwaway data directory (`OPENFOX_DATA_DIR` in the vitest configs)
 * so nothing they create — worktrees, databases — can land in the developer's real
 * OpenFox data directory. This removes it once the run is over.
 *
 * The path is recomputed here rather than read from the environment: a vitest
 * config's `env` block is applied to the test workers, not to this main process,
 * where a global setup runs. The configs and this file share the same formula,
 * and the config is evaluated in this same process, so `process.pid` matches.
 */
export function testDataDir(): string {
  return join(tmpdir(), `openfox-test-data-${process.pid}`)
}

/**
 * Variables git sets for a hook (`git commit` runs the pre-commit hook with
 * GIT_DIR and GIT_INDEX_FILE pointing at the repository being committed). Left in
 * place they leak into every `git` a test runs in a temporary repository, which
 * then reads and writes the committing repository's index instead of its own
 * (the submodule case in e2e/git-status-watcher.test.ts failed that way, only
 * under the hook).
 */
export const GIT_REPOSITORY_ENV_VARS = [
  'GIT_DIR',
  'GIT_WORK_TREE',
  'GIT_INDEX_FILE',
  'GIT_PREFIX',
  'GIT_COMMON_DIR',
  'GIT_OBJECT_DIRECTORY',
  'GIT_ALTERNATE_OBJECT_DIRECTORIES',
  'GIT_NAMESPACE',
] as const

export function clearGitRepositoryEnv(env: NodeJS.ProcessEnv = process.env): void {
  for (const name of GIT_REPOSITORY_ENV_VARS) delete env[name]
}

export default function setup(): () => Promise<void> {
  // Runs in the main process before the workers are forked, so they inherit the
  // cleaned environment.
  clearGitRepositoryEnv()
  return async () => {
    await rm(testDataDir(), { recursive: true, force: true })
  }
}
