/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: ConsumerTests

   Defines a separate installed-package static-rendering check without browser or hydration claims.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import assert from "node:assert/strict";
import { test } from "node:test";


// ########## EXTERNAL
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button } from "example-react-ui";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


test("the installed ESM package renders a native button on the server", () => {

   const html = renderToStaticMarkup(createElement(Button, { disabled: true }, "Save"));
   assert.match(html, /<button\b/);
   assert.match(html, /type="button"/);
   assert.match(html, /\bdisabled=""/);
   assert.match(html, />Save<\/button>/);

});
