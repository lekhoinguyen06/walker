import UnoCSS from "unocss/vite";
import { defineConfig } from "vite";
import presetWind4 from "@unocss/preset-wind4";
import presetAttributify from "@unocss/preset-attributify";
import presetIcons from "@unocss/preset-icons";
import presetTypography from "@unocss/preset-typography";
import dts from "unplugin-dts/vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/index.ts",
      fileName: "index",
      formats: ["es"],
    },
    rolldownOptions: {
      external: /^lit/,
    },
  },
  plugins: [
    dts(),
    UnoCSS({
      mode: "shadow-dom",
      presets: [
        presetWind4(),
        presetAttributify(),
        presetIcons(),
        presetTypography(),
      ],
    }),
  ],
});
