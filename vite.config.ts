import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import adapter from "@sveltejs/adapter-static";

export default defineConfig({
    plugins: [
        sveltekit({
            adapter: adapter({
                fallback: "index.html",
            }),
            paths: {
                base: "/trestable",
            },
        }),
    ],
});
