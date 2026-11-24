import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath } from 'node:url';

registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context);
    } catch (err) {
      if (
        (specifier.startsWith('./') || specifier.startsWith('../')) &&
        context.parentURL &&
        !specifier.endsWith('.ts') &&
        !specifier.endsWith('.tsx') &&
        !specifier.endsWith('.js')
      ) {
        const candidateUrl = new URL(`${specifier}.ts`, context.parentURL);
        if (existsSync(fileURLToPath(candidateUrl))) {
          return nextResolve(candidateUrl.href, context);
        }
      }
      throw err;
    }
  },
});
