/**
 * Combina clases condicionalmente, filtrando valores falsy.
 * Versión mínima del `cn` de shadcn/ui — sin clsx/tailwind-merge porque
 * este proyecto no los tiene instalados y no hay clases conflictivas
 * que fusionar en los componentes actuales.
 */
export function cn(
  ...inputs: Array<string | false | null | undefined | 0>
): string {
  return inputs.filter(Boolean).join(" ");
}
