/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: ChildProcess

   Runs the current Node.js executable with fixed arguments and observes its completion.

   PRIVATE:

   - main(): Promise<void> — Owns the child process and propagates unsuccessful completion.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { spawn } from "node:child_process";
import process from "node:process";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/**
 * Runs and observes one owned child using fixed, trusted executable arguments.
 * No shell, external command lookup or untrusted input is involved.
 * @returns {Promise<void>} Completion after successful child exit and stdio closure.
 * @throws {Error} If process creation or child execution fails.
 */
const main = async () => {

   const child = spawn(process.execPath, ["--version"], {
      shell: false,
      stdio: ["ignore", "inherit", "inherit"],
      env: { ...process.env, NODE_OPTIONS: "" }
   });

   await new Promise((resolve, reject) => {

      child.once("error", reject);
      child.once("close", (code, signal) => {

         child.off("error", reject);

         if (code === 0 && signal === null) {

            resolve();
            return;

         }

         reject(new Error("Child failed: " + (signal ?? code)));

      });

   });

};


try {

   await main();

} catch (error) {

   console.error(error.message);
   process.exitCode = 1;

}
