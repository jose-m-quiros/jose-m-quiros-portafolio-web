export type Attempt = { at: number; failed: boolean };

/**
 * Ventana deslizante: devuelve el segundo en que una fuente acumula `threshold` fallos
 * dentro de los últimos `windowSeconds`, o null si nunca llega.
 */
export function firstAlert(
  attempts: readonly Attempt[],
  threshold: number,
  windowSeconds: number
): number | null {
  const recent: number[] = [];
  for (const { at, failed } of attempts) {
    if (!failed) continue;
    recent.push(at);
    while (recent[0] <= at - windowSeconds) recent.shift();
    if (recent.length >= threshold) return at;
  }
  return null;
}
