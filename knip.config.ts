import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: [],
  project: ["src/**/*.ts"],
  ignore: [
    "src/presentation/index.ts", // Package entry point (main field in package.json) - exports are used by npm package consumers
  ],
  ignoreDependencies: ["tslib"], // tslib is a runtime dependency
  ignoreBinaries: ["goreleaser", "jq", "brew"], // goreleaser: build scripts, jq: package size script, brew: Homebrew install test
  ignoreExportsUsedInFile: false,
  includeEntryExports: true,
  typescript: {
    config: ["tsconfig.json"],
  },
};

export default config;
