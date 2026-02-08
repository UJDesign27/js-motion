import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";
// https://vite.dev/config/
export default defineConfig({
  plugins: [reactRouter(), visualizer()],
});
