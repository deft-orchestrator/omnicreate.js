import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/omnicreate.js'),
      name: 'omnicreate',
      // the proper extensions will be added
      fileName: 'omnicreate',
    },
  },
});
