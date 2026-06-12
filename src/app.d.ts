// See https://svelte.dev/docs/svelte/typescript#Enhancing-built-in-DOM-types
declare module "svelte/elements" {}

export {}; // ensure this is not an ambient module, else types will be overridden instead of augmented
