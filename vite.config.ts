import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    server: {
      host: "0.0.0.0", // More compatible than "::" for local network access
      port: 8080,
      strictPort: true, // Prevents port hopping if 8080 is busy
      hmr: {
        overlay: true, // Shows errors in the browser for faster debugging
      },
    },
    plugins: [
      react(),
    ],
    resolve: {
      alias: {
        // Standard path aliasing for cleaner imports
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      outDir: "dist",
      sourcemap: mode === "development",
      minify: "esbuild",
      rollupOptions: {
        output: {
          // Enhances caching by splitting dependencies from your app code
          manualChunks: {
            vendor: ["react", "react-dom"],
          },
        },
      },
    },
  };
});