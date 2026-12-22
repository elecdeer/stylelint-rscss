import { describe, expect, expectTypeOf, it } from "vite-plus/test";
import { type SecondaryOptions, resolveSecondaryConfig } from "./class_format_options";

describe("SecondaryOptions", () => {
	it("should keep the keywords distinct from string", () => {
		expectTypeOf<SecondaryOptions["component"]>().not.toEqualTypeOf<string>();
	});

	it("should accept any string as a regular expression", () => {
		expectTypeOf<string>().toExtend<SecondaryOptions["component"]>();
	});
});

describe("resolveSecondaryConfig", () => {
	it("should resolve a keyword to its predefined format", () => {
		const { component } = resolveSecondaryConfig({ component: "pascal-case" });

		expect(component.test("MyComponent")).toBe(true);
		expect(component.test("my-component")).toBe(false);
	});

	it("should resolve other strings as a regular expression", () => {
		const { component } = resolveSecondaryConfig({ component: "^x-[a-z]+$" });

		expect(component.test("x-button")).toBe(true);
		expect(component.test("my-component")).toBe(false);
	});
});
