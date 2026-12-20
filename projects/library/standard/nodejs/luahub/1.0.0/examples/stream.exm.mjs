/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   ENTRYPOINT: StreamPipeline

   Transforms a fixed bounded byte source through an owned stream pipeline.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
import { Readable, Transform, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


// The source and destination are owned by this one operation.
// Only synthetic, bounded values are collected here.
const chunks = [];
const source = Readable.from(["one", "two"], { objectMode: false });
const transform = new Transform({
   transform(chunk, encoding, done) {

      done(null, Buffer.from(chunk.toString("utf8").toUpperCase(), "utf8"));

   }
});
const destination = new Writable({
   write(chunk, encoding, done) {

      chunks.push(chunk);
      done();

   }
});

await pipeline(source, transform, destination);

console.log(Buffer.concat(chunks).toString("utf8")); // ONETWO
