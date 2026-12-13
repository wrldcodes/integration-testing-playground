import adapter from '@sveltejs/adapter-auto';
import preprocess from 'svelte-preprocess';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/** @type {import('@sveltejs/kit').Config} */
const config = {
  // Consult https://github.com/sveltejs/svelte-preprocess
  // for more information about preprocessors
  preprocess: preprocess(),

  kit: {
    adapter: adapter(),
    target: '#svelte',
    ssr: false,
  },
};

export default config;
