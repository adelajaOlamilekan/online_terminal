import { defineConfig, type Options } from "tsup";

export default defineConfig((options: Options) => ({
  entry: ["src/**/*"],
  clean: true,
  format: ["cjs"],

  // Do not bundle native modules such as node-pty
  external: ["node-pty"],
  ...options,
}));
