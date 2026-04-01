import { defineConfig, pluginSsg, pluginImage, pluginEntry, pluginBundle } from "minista";

export default defineConfig({
  plugins: [pluginSsg(), pluginImage(), pluginEntry(), pluginBundle()],
});
