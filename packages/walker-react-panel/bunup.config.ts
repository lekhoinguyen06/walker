import path from "node:path";
import postcss from "postcss";
import tailwindPostcss from "@tailwindcss/postcss";
import { defineConfig } from "bunup";
import { tailwindcss } from "@bunup/plugin-tailwindcss";

const inlineTailwindCss = {
  name: "inline-tailwind-css",

  setup(build: any) {
    build.onResolve({ filter: /\.css\?inline$/ }, (args: any) => ({
      path: path.resolve(args.resolveDir, args.path.replace(/\?inline$/, "")),
      namespace: "inline-tailwind-css",
    }));

    build.onLoad(
      {
        filter: /\.css$/,
        namespace: "inline-tailwind-css",
      },
      async (args: any) => {
        const source = await Bun.file(args.path).text();

        const { css } = await postcss([
          tailwindPostcss({
            base: build.config.root,
            transformAssetUrls: false,
          }),
        ]).process(source, { from: args.path });

        return {
          contents: `export default ${JSON.stringify(css)}`,
          loader: "js",
        };
      },
    );
  },
};

const config: any = defineConfig({
  entry: ["src/index.ts"],
  plugins: [inlineTailwindCss, tailwindcss()],
  format: ["esm", "cjs"],
  dts: {
    inferTypes: true,
  },
  clean: true,
  sourcemap: true,
  env: {
    NODE_ENV: "production",
  },
});

export default config;
