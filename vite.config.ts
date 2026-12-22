import { defineConfig } from "vite-plus";

export default defineConfig({
	pack: {
		entry: ["lib/index.ts", "lib/config.ts"],
		format: ["esm"],
		dts: true,
		clean: true,
		target: false,
	},
	test: {
		include: ["lib/**/*.test.ts"],
	},
	lint: {
		ignorePatterns: ["dist/**"],
		jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
		rules: {
			"vite-plus/prefer-vite-plus-imports": "error",
		},
		options: { typeAware: true, typeCheck: true },
	},
	fmt: {
		useTabs: true,
		printWidth: 80,
		sortImports: { newlinesBetween: false, partitionByNewline: true },
		sortPackageJson: false,
		ignorePatterns: [
			"**/*.md",
			"**/*.{yml,yaml}",
			"package.json",
			"fixtures/**",
			".stylelintrc",
		],
	},
});
