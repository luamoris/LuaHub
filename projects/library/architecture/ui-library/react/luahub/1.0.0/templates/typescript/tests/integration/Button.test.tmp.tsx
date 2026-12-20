// @vitest-environment jsdom
/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: ButtonTests

   Defines consumer-facing native attribute, callback, variant and disabled-state checks.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## EXTERNAL
import { afterEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";


// ########## MODULES
import { Button } from "../../src/index.js";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


afterEach(cleanup);

test("preserves native button behavior and consumer attributes", () => {

   const onClick = vi.fn();
   render(<Button className="consumer-class" aria-label="Save changes" onClick={onClick}>Save</Button>);

   const button = screen.getByRole("button", { name: "Save changes" });
   expect(button.getAttribute("type")).toBe("button");
   expect(button.classList.contains("consumer-class")).toBe(true);
   expect(button.getAttribute("variant")).toBeNull();

   fireEvent.click(button);
   expect(onClick).toHaveBeenCalledTimes(1);

});

test("supports explicit form submission, variants and disabled state", () => {

   const onClick = vi.fn();
   render(<Button type="submit" variant="secondary" disabled onClick={onClick}>Save</Button>);

   const button = screen.getByRole("button", { name: "Save" });
   expect(button.getAttribute("type")).toBe("submit");
   expect(button.hasAttribute("disabled")).toBe(true);
   expect(button.classList.contains("example-ui-button--secondary")).toBe(true);
   fireEvent.click(button);
   expect(onClick).not.toHaveBeenCalled();

});
