import { HEX, MEMBER_INK, onInk, type InkName } from '../brand/palette.ts';
import { team } from '../data/atlas.ts';

// ui representation of a team member
export interface Person {
  id: string;
  name: string;
  first: string;
  role: string;
  ink: InkName;
  hex: string;
  text: string;
  portrait: string;
}

// stock cameo portrait ids for demo members
const CAMEO: Record<string, number> = { laila: 3, omar: 4, nour: 11, youssef: 1, karim: 12 };

// sample team (live members come from the store)
export const demoPeople: Person[] = team.members.map((m) => ({
  id: m.id,
  name: m.name,
  first: m.first,
  role: m.role,
  ink: MEMBER_INK[m.id] as InkName,
  hex: HEX[MEMBER_INK[m.id]],
  text: onInk(MEMBER_INK[m.id]),
  portrait: `./ebru/show/cameo-${CAMEO[m.id]}.webp`,
}));

export const personIn = (people: Person[], id: string | undefined): Person | undefined => people.find((p) => p.id === id);
