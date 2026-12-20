/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   SCRIPT: Pack

   Creates a local npm archive through the caller-authorized npm CLI without publication.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import process from "node:process";
import { mkdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


const root = new URL("../", import.meta.url);

// npm runs this script and supplies the npm CLI JavaScript path.
const npmCli = process.env.npm_execpath;

if (!npmCli) {
   throw new Error("Run through npm run pack:local.");
}

await mkdir(new URL("build/packages/", root), { recursive: true });
const result = spawnSync(process.execPath, [npmCli, "pack", "--pack-destination", "build/packages"], {
   cwd: fileURLToPath(root),
   stdio: "inherit"
});

if (result.error) {
   throw result.error;
}

if (result.signal !== null) {
   throw new Error("npm pack terminated by signal: " + result.signal);
}

process.exitCode = result.status ?? 1;
