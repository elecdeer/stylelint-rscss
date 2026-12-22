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
			// `ClassificationStyle | string` collapses to string, but it documents the accepted keywords.
			"typescript/no-redundant-type-constituents": "off",
			// False positive: stylelint omits the secondary options at runtime although its types require them.
			"typescript/no-useless-default-assignment": "off",
			// postcss-selector-parser nodes implement toString(), so interpolating them is intended.
			"typescript/restrict-template-expressions": "off",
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
