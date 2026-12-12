import { describe, it, expect } from 'vitest'
import { clearGitRepositoryEnv, GIT_REPOSITORY_ENV_VARS } from '../vitest.global-setup.js'

describe('clearGitRepositoryEnv', () => {
  it('removes the variables git exports to a hook and keeps the rest', () => {
    const env: NodeJS.ProcessEnv = { PATH: '/usr/bin', GIT_AUTHOR_NAME: 'Someone' }
    for (const name of GIT_REPOSITORY_ENV_VARS) env[name] = '/some/repository'

    clearGitRepositoryEnv(env)

    for (const name of GIT_REPOSITORY_ENV_VARS) expect(env[name]).toBeUndefined()
    expect(env['PATH']).toBe('/usr/bin')
    expect(env['GIT_AUTHOR_NAME']).toBe('Someone')
  })
})
