// Lets the lazy `import("hls.js")` in hls-loader.ts typecheck before `npm install` has fetched the
// package. hls-loader.ts casts the module to its own minimal type, so this shim never widens real types.
declare module "hls.js";
