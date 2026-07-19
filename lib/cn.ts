/** Une clases condicionales (filtra falsy). Minimal, sin deps. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
