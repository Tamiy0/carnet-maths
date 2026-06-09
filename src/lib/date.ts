/** Helpers de date pour le streak et les echeances Leitner. */

/** Cle d'un jour en local, ex. "2026-06-09". Sert au streak. */
export function dayKey(d: Date = new Date()): string {
  const x = new Date(d);
  const y = x.getFullYear();
  const m = String(x.getMonth() + 1).padStart(2, "0");
  const day = String(x.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Cle du jour precedent (pour savoir si le streak continue). */
export function yesterdayKey(): string {
  return dayKey(new Date(Date.now() - 86_400_000));
}

/**
 * Numero de jour (entier) servant d'echeance aux cartes.
 * Base sur le jour CIVIL LOCAL (coherent avec dayKey / le streak) : on prend
 * minuit local projete en UTC, ce qui donne un entier exact qui s'incremente de
 * 1 par jour calendaire, sans derive de fuseau ni de changement d'heure (DST).
 */
export function todayNum(d: Date = new Date()): number {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
}
