import type { CollectionEntry } from 'astro:content';
import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

export type LawEntry = CollectionEntry<'laws'>;

export async function getAllLaws(): Promise<LawEntry[]> {
  return getCollection('laws');
}

export function isTranslationOutdated(entry: LawEntry): boolean {
  if (entry.data.lang !== 'zh') return false;
  const source = entry.data.sourceUpdatedAt?.getTime();
  const translated = entry.data.translatedFromSourceUpdatedAt?.getTime();
  if (!source || !translated) return false;
  return translated < source;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'zh' : 'en';
}

export function groupById(entries: LawEntry[]): Map<string, LawEntry[]> {
  const map = new Map<string, LawEntry[]>();
  for (const e of entries) {
    const arr = map.get(e.data.id) ?? [];
    arr.push(e);
    map.set(e.data.id, arr);
  }
  return map;
}

export function getEntryByIdLang(entries: LawEntry[], id: string, lang: Lang): LawEntry | undefined {
  return entries.find((e) => e.data.id === id && e.data.lang === lang);
}

export function getRelatedLaws(params: {
  all: LawEntry[];
  current: LawEntry;
  lang: Lang;
  limit?: number;
}): LawEntry[] {
  const { all, current, lang, limit = 4 } = params;
  const currentCats = new Set(current.data.categories);

  const candidates = all.filter(
    (e) => e.data.lang === lang && e.data.id !== current.data.id,
  );

  const scored = candidates
    .map((e) => {
      const shared = e.data.categories.reduce((acc, c) => acc + (currentCats.has(c) ? 1 : 0), 0);
      const levelMatch = e.data.level === current.data.level ? 1 : 0;
      return { e, score: shared * 10 + levelMatch };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.e.data.title.localeCompare(b.e.data.title));

  // 如果没有任何相关项，就退化为同语言按标题取前 N（用于小数据集）
  if (scored.length === 0) {
    return candidates
      .slice()
      .sort((a, b) => a.data.title.localeCompare(b.data.title))
      .slice(0, limit);
  }

  return scored.slice(0, limit).map((x) => x.e);
}
