import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { configDefaults, defineConfig } from 'vitest/config';

/** Privacidade QODE: caminhos POSIX, symlink e chmod. No Windows a matriz do upstream corre o resto da suíte. */
const QODE_POSIX_TESTS = [
  'server/qode/qode.test.ts',
  'server/qode/b3-alias-learning.test.ts',
  'server/qode/b3-privacy-synth.test.ts',
  'server/qode/canary-matrix.test.ts',
  'server/qode/scanner-privacy.test.ts',
  'server/qode/shell-privacy.test.ts',
  'server/qode/structural-privacy.test.ts',
  'server/http/deliveries-privacy.test.ts',
  'server/http/pty-privacy.test.ts',
  'server/http/remote-ro.c9.test.ts',
  'server/http/remote-ro.integration.test.ts',
  'server/world/uplink-qode-privacy.test.ts',
  'server/sources/opencode/privacy.test.ts',
];

/**
 * Diretório de dados da corrida de testes. `dataDir` sai do HOME de quem corre o processo, não do clone, logo um teste
 * que arranque o servidor (ou que chame `loadConfig()` sem env própria) escreve no `~/.habblaud` de verdade. A pasta
 * descartável é o que mantém a suíte fora de lá; `server/datadir.test.ts` falha se estas linhas saírem.
 */
const DATA_DIR = mkdtempSync(join(tmpdir(), 'habblaud-vitest-'));

export default defineConfig({
  test: {
    include: ['server/**/*.test.ts', 'shared/**/*.test.ts', 'client/src/**/*.test.ts'],
    exclude: [...configDefaults.exclude, ...(process.platform === 'win32' ? QODE_POSIX_TESTS : [])],
    environment: 'node',
    env: { HABBLAUD_DATA_DIR: DATA_DIR, HABBLAUD_USAGE_DIR: join(DATA_DIR, 'usage') },
  },
});
