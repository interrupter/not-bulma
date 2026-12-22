import commonjs from "@rollup/plugin-commonjs";
import svelte from "rollup-plugin-svelte";
import babel from "@rollup/plugin-babel";
import postcss from "rollup-plugin-postcss";
import resolve from "@rollup/plugin-node-resolve";
import filesize from "rollup-plugin-filesize";
import sizes from "rollup-plugin-sizes";

import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

// sass 2.x compatibility shim for rollup-plugin-postcss 4.x.
// rollup-plugin-postcss still calls the legacy node-style `sass.render()`
// API, which Dart Sass 2.0 removed in favour of the modern compile API.
// Re-attach a `render` implementation on top of compileStringAsync so the
// existing postcss -> sass pipeline keeps working unchanged.
// Legacy function-style importers (the plugin uses them for `~module`
// imports) are intentionally not wired through: sass 2.x requires object
// importers, and this project only uses relative imports plus node_modules
// lookups via includePaths, which map to loadPaths.
const require = createRequire(import.meta.url);
const sass = require("sass");

if (typeof sass.render !== "function") {
    const outputStyles = {
        nested: "expanded",
        compact: "expanded",
        expanded: "expanded",
        compressed: "compressed",
    };
    sass.render = (options, done) => {
        const {
            file,
            data,
            indentedSyntax,
            sourceMap,
            includePaths = [],
            quietDeps,
            outputStyle,
        } = options;
        const compileOptions = {
            loadPaths: includePaths,
            style: outputStyles[outputStyle] || "expanded",
            quietDeps: !!quietDeps,
            sourceMap: !!sourceMap,
            syntax: indentedSyntax ? "indented" : "scss",
        };
        const compile =
            typeof data === "string" && data.length > 0
                ? sass.compileStringAsync(data, {
                      ...compileOptions,
                      url: file ? pathToFileURL(file).href : undefined,
                  })
                : sass.compileAsync(file, compileOptions);
        compile.then(
            (result) =>
                done(null, {
                    css: result.css,
                    map: result.sourceMap ? JSON.stringify(result.sourceMap) : undefined,
                    stats: {
                        includedFiles: (result.loadedUrls || []).map((url) => {
                            try {
                                return fileURLToPath(url);
                            } catch {
                                return String(url);
                            }
                        }),
                    },
                }),
            done
        );
    };
}

export default {
    input: "src/index.js",
    output: {
        name: "notBulma",
        format: "iife",
        file: "dist/notBulma.js",
        sourcemap: process.env.NODE_ENV === "production" ? false : "inline",
    },
    plugins: [
        svelte({
            emitCss: true,
        }),
        resolve({
            browser: true,
            preferBuiltins: true,
            exportConditions: ["svelte"],
            dedupe: (importee) =>
                importee === "svelte" || importee.startsWith("svelte/"),
        }),
        commonjs(),
        postcss({
            extract: true,
            minimize: true,
            use: [
                [
                    "sass",
                    {
                        includePaths: ["./node_modules"],
                        quietDeps: true,
                    },
                ],
            ],
        }),
        process.env.ENV !== "test" &&
            process.env.ENV !== "debug" &&
            babel({
                presets: [
                    [
                        "@babel/preset-env",
                        {
                            modules: false,
                            targets: "> 5%, not dead",
                        },
                    ],
                ],
                babelHelpers: "bundled",
                plugins: [
                    "@babel/plugin-transform-private-methods",
                    "@babel/plugin-transform-class-properties",
                    "@babel/transform-arrow-functions",
                    "@babel/plugin-transform-classes",
                    /*[
            "@babel/transform-runtime",{
              "regenerator": true,
            }
          ]*/
                ],
                exclude: [
                    "tmpl/**",
                    "build/**",
                    "node_modules/**",
                    "css/**",
                    "js/**",
                    "test/**",
                    "bower_components/**",
                    "assets/*",
                    "dist/**",
                ],
            }) /*,
    (process.env.ENV === 'test' && istanbul({
      extensions: ['.js', '.svelte'],
      compact: false,
      debug: true,
      exclude: ['rollup', 'cypress', 'node_modules/**', 'node_modules/@babel/runtime/helpers/**', 'node_modules/@babel/runtime/regenerator/**', 'node_modules/regenerator-runtime/**']
    }))*/,
        // Rollup 5 no longer invokes plugin hooks declared in object form
        // ({ filter, handler }); @rollup/plugin-babel 7.x relies on
        // object-form resolveId/load hooks for its virtual helper module
        // (\0rollupPluginBabelHelpers.js). Without them, babelHelpers:
        // "bundled" injects helper imports that nothing resolves, and
        // rollup silently externalizes the module (guessing a global
        // name), producing a bundle that throws at load time. These
        // function-form hooks reproduce exactly what the plugin's own
        // hooks would do, keeping the "bundled" strategy intact.
        {
            name: "babel-helpers-virtual-module",
            resolveId(id) {
                if (id === "\0rollupPluginBabelHelpers.js") {
                    return id;
                }
                return null;
            },
            load(id) {
                if (id === "\0rollupPluginBabelHelpers.js") {
                    return require("@babel/core").buildExternalHelpers(
                        null,
                        "module"
                    );
                }
                return null;
            },
        },
        sizes(),
        filesize(),
    ],
};
