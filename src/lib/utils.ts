export function numberShort(n: number): string {
  return new Intl.NumberFormat("tr-TR").format(n);
}
