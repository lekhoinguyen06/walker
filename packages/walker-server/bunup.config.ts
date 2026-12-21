import { defineConfig } from "bunup";

const config: ReturnType<typeof defineConfig> = defineConfig({
  entry: "src/index.ts",
  dts: {
    inferTypes: true,
  },
});

export default config;
