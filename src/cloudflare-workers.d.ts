// The Workers runtime provides `cloudflare:workers`; declare it for `tsc`.
// Typed access to bindings lives in src/lib/bindings.server.ts.
declare module "cloudflare:workers" {
  export const env: unknown;
}
