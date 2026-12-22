/**
 * Minimal class-name joiner — the local stand-in for shadcn's `cn`
 * (clsx + tailwind-merge). This project has no Tailwind, so plain
 * joining is all the Card primitives need.
 */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
