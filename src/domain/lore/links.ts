import type { Content, God, Lore, RuneId } from "../content-schema.ts";

type Linked = Pick<Content, "gods" | "lore">;

/** Gods the data links to a rune, in the data's own order. */
export function godsOfRune({ gods }: Linked, runeId: RuneId): God[] {
  return gods.filter((god) => god.runeIds.includes(runeId));
}

export function loreOfRune({ lore }: Linked, runeId: RuneId): Lore[] {
  return lore.filter((entry) => entry.runeIds.includes(runeId));
}

export function loreOfGod({ lore }: Linked, godId: string): Lore[] {
  return lore.filter((entry) => entry.godIds.includes(godId));
}

/** Gods under their group, groups in the order they first appear. */
export function godsByGroup(gods: readonly God[]): [group: string, members: God[]][] {
  const groups = new Map<string, God[]>();
  for (const god of gods) groups.set(god.group, [...(groups.get(god.group) ?? []), god]);
  return [...groups];
}
