declare module 'he' {
    export function encode(value: string): string;
    export function decode(value: string): string;
  }
  

  // tailwindcss.d.ts
declare module 'tailwindcss/lib/util/flattenColorPalette' {
  // You can define the module's types or just declare it as 'any' for now
  const flattenColorPalette: any;
  export default flattenColorPalette;
}
