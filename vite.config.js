import mdx from "@mdx-js/rollup";
import rehypeShiki from "@shikijs/rehype";
import react from "@vitejs/plugin-react";
import rehypeKatex from "rehype-katex";
import rehypeMdxImportMedia from "rehype-mdx-import-media";
import rehypeSlug from "rehype-slug";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { defineConfig } from "vite";
import { contentPlugin } from "./scripts/content.js";

export default defineConfig(({ mode }) => ({
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        remarkPlugins: [remarkFrontmatter, remarkGfm, remarkMath],
        rehypePlugins: [
          rehypeSlug,
          rehypeKatex,
          [rehypeShiki, { themes: { light: "github-light", dark: "github-dark" } }],
          rehypeMdxImportMedia, // ![alt](./diagram.png) next to the article just works
        ],
      }),
    },
    react(),
    contentPlugin(),
  ],
  build: {
    manifest: true, // scripts/postbuild.js reads it to find hashed cover URLs for Open Graph
    // `npm run build:html`: one self-contained file, so no lazy chunks or separate assets
    ...(mode === "single" && {
      assetsInlineLimit: Number.MAX_SAFE_INTEGER,
      rollupOptions: { output: { inlineDynamicImports: true } },
    }),
  },
  css: {
    preprocessorOptions: {
      // Bootstrap 5 still uses @import internally — silence its Sass deprecation noise
      scss: {
        quietDeps: true,
        silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
      },
    },
  },
}));
