export type Lang = 'en' | 'zh';

export const LANGS: Lang[] = ['en', 'zh'];

export function isLang(value: string): value is Lang {
  return (LANGS as string[]).includes(value);
}

export const UI = {
  en: {
    siteTitle: 'Laws (Personal Study)',
    subtitle:
      'A personal, private collection for studying principles and patterns in software engineering.',
    level: 'Level',
    category: 'Category',
    all: 'All',
    view: 'View',
    back: 'Back to list',
    otherLanguage: 'Other language',
    translationOutdated: 'Translation may be outdated',
    source: 'Source',
    license: 'License',
    lastUpdated: 'Last updated',
    clickCard: 'Click any card to learn more',
    searchPlaceholder: 'Search…',
    laws: 'Laws',
    relatedLaws: 'Related Laws',
  },
  zh: {
    siteTitle: '软件工程定律（自用学习）',
    subtitle: '用于个人学习的私有条目库（不公开分享改编/译文）。',
    level: '级别',
    category: '分类',
    all: '全部',
    view: '查看',
    back: '返回列表',
    otherLanguage: '切换语言',
    translationOutdated: '译文可能已过期',
    source: '来源',
    license: '许可',
    lastUpdated: '更新时间',
    clickCard: '点击卡片查看详情',
    searchPlaceholder: '搜索…',
    laws: '条目',
    relatedLaws: '相关条目',
    notTranslated: '尚未翻译',
    showingEnglish: '中文尚未翻译，当前显示英文原文（私用学习）',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export const LEVEL_LABEL: Record<Lang, Record<'Junior' | 'Mid' | 'Senior', string>> = {
  en: { Junior: 'Junior', Mid: 'Mid-Level', Senior: 'Senior' },
  zh: { Junior: '初级', Mid: '中级', Senior: '高级' },
};

export const CATEGORY_LABEL: Record<
  Lang,
  Record<
    | 'Architecture'
    | 'Teams'
    | 'Planning'
    | 'Quality'
    | 'Scale'
    | 'Design'
    | 'Decisions',
    string
  >
> = {
  en: {
    Architecture: 'Architecture',
    Teams: 'Teams',
    Planning: 'Planning',
    Quality: 'Quality',
    Scale: 'Scale',
    Design: 'Design',
    Decisions: 'Decisions',
  },
  zh: {
    Architecture: '架构',
    Teams: '团队',
    Planning: '计划',
    Quality: '质量',
    Scale: '规模',
    Design: '设计',
    Decisions: '决策',
  },
};
