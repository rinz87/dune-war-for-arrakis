// Human-readable rendering of a resolved Harkonnen action (the instruction shown to the player).
// Pure & testable — no React. Turns a HarkonnenAction into a plain-English directive.

import type { HarkonnenAction } from "../engine/harkonnenActions";
import { areaLabel } from "../engine/describeArea";
import { IMPASSABLE } from "../engine/board";
import { getUiLanguage } from "../ui2/i18n";

// Re-export so existing UI imports (`./describeAction`) keep working.
export { areaLabel };

// Impassable (red) border pairs, both directions, for quick lookup.
const IMPASSABLE_PAIRS = new Set<string>(
  IMPASSABLE.flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]),
);

/** True if any step of a move path crosses an impassable (red) border — which the Harkonnen ignore. */
export function pathCrossesImpassable(path: readonly string[]): boolean {
  for (let i = 1; i < path.length; i++) {
    if (IMPASSABLE_PAIRS.has(`${path[i - 1]}|${path[i]}`)) return true;
  }
  return false;
}

/** Trailing note appended to a move that crosses a red border (a Harkonnen-only privilege). */
export const IMPASSABLE_NOTE =
  "crossing an impassable border — the Harkonnen ignore these";

function unitsPhrase(u: {
  regular: number;
  elite: number;
  special_elite: number;
}): string {
  const parts: string[] = [];
  if (u.regular) parts.push(getUiLanguage() === "ru" ? `${u.regular} обычн.` : `${u.regular} regular`);
  if (u.elite) parts.push(getUiLanguage() === "ru" ? `${u.elite} элитн.` : `${u.elite} elite`);
  if (u.special_elite) parts.push(getUiLanguage() === "ru" ? `${u.special_elite} сардаукар(ов)` : `${u.special_elite} Sardaukar`);
  return parts.length ? parts.join(" + ") : getUiLanguage() === "ru" ? "нет отрядов" : "no units";
}

export { unitsPhrase };

/** A short headline for the action (for buttons / titles). */
export function actionHeadline(a: HarkonnenAction): string {
  switch (a.kind) {
    case "attack_sietch":
      return getUiLanguage() === "ru" ? "Атаковать сиетч" : "Attack a sietch";
    case "attack_legion":
      return getUiLanguage() === "ru" ? "Атаковать легион" : "Attack a legion";
    case "move":
      return getUiLanguage() === "ru" ? "Перемещение" : "Move";
    case "deploy":
      return getUiLanguage() === "ru" ? "Размещение войск" : "Deploy";
    case "mentat":
      return "Ментат";
    case "house_replace":
      return getUiLanguage() === "ru" ? "Дом — улучшить отряды" : "House — upgrade units";
    case "house_place_vehicles":
      return getUiLanguage() === "ru" ? "Дом — разместить технику" : "House — place vehicles";
    case "none":
      return getUiLanguage() === "ru" ? "Нет действия" : "No action";
  }
}

/** Full instruction text for the player to execute on the physical board. */
export function describeAction(a: HarkonnenAction): string {
  const ru = getUiLanguage() === "ru";
  switch (a.kind) {
    case "attack_sietch":
      return ru
        ? `Атакуйте сиетч в области «${areaLabel(a.sietch)}» легионом Харконненов из области «${areaLabel(a.attacker)}»${a.useOrnithopter ? ", используя орнитоптер для перевозки войск" : ""}.`
        : `Attack the sietch at ${areaLabel(a.sietch)} with the Harkonnen legion in ${areaLabel(a.attacker)}${a.useOrnithopter ? ", using an ornithopter (troop-transport)" : ""}.`;
    case "attack_legion":
      return ru
        ? `Атакуйте легион Атрейдесов в области «${areaLabel(a.defender)}» легионом Харконненов из области «${areaLabel(a.attacker)}».`
        : `Attack the Atreides legion in ${areaLabel(a.defender)} with the Harkonnen legion in ${areaLabel(a.attacker)}.`;
    case "move":
      return ru
        ? `Переместите легион Харконненов из области «${areaLabel(a.path[0])}» в область «${areaLabel(a.path[a.path.length - 1])}».${pathCrossesImpassable(a.path) ? " Харконнены могут пересекать непроходимые границы." : ""}`
        : `Move the Harkonnen legion from ${areaLabel(a.path[0])} to ${areaLabel(a.path[a.path.length - 1])}.${pathCrossesImpassable(a.path) ? ` (${IMPASSABLE_NOTE})` : ""}`;
    case "deploy": {
      const lines = a.placements.map((p) => {
        const where = areaLabel(p.settlement);
        const units = unitsPhrase(p.units);
        const leader = p.leader ? (ru ? ` и лидер ${p.leader}` : ` and ${p.leader}`) : "";
        return ru ? `${units}${leader} в области «${where}»` : `${units}${leader} in ${where}`;
      });
      return ru ? `Разместите войска: ${lines.join("; ")}.` : `Deploy ${lines.join("; ")}.`;
    }
    case "mentat":
      return ru
        ? "Ментат: возьмите 2 карты планирования из разных колод по очереди и немедленно разыграйте их. Выбирайте каждую карту ниже по мере добора."
        : "Mentat: draw 2 planning cards and play them immediately, alternating decks. Pick each card below as you draw it.";
    case "house_replace":
      return ru
        ? `Дом: замените ${a.count} ${a.count === 1 ? "обычный отряд" : "обычных отряда"} ${a.count === 1 ? "элитным" : "элитными"} в легионе в области «${areaLabel(a.legion)}».`
        : `House: replace ${a.count} regular unit${a.count === 1 ? "" : "s"} with elite${a.count === 1 ? "" : "s"} in the legion at ${areaLabel(a.legion)}.`;
    case "house_place_vehicles":
      return ru
        ? "Дом: разместите 2 единицы техники (1 сборщик пряности и 1 орнитоптер) по правилам размещения техники."
        : "House: place 2 vehicles (1 harvester + 1 ornithopter), following the vehicle-placement rules.";
    case "none":
      return ru
        ? `Харконнены не могут выполнить действие (${a.reason}).`
        : `No Harkonnen action is possible (${a.reason}).`;
  }
}
