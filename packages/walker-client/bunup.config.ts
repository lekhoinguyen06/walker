import { defineConfig } from "bunup";

export default defineConfig({
  entry: ["src/client/index.ts", "src/client/client/index.ts"],
  format: ["esm", "cjs"],
  target: "browser",
  clean: true,
  dts: true,
});
