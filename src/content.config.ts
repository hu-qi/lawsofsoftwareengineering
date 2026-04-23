import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const langEnum = z.enum(['en', 'zh']);

// 这些枚举值建议保持“稳定 key”（英文），中文仅用于 UI 展示层翻译。
const levelEnum = z.enum(['Junior', 'Mid', 'Senior']);
const categoryEnum = z.enum([
  'Architecture',
  'Teams',
  'Planning',
  'Quality',
  'Scale',
  'Design',
  'Decisions',
]);

const laws = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/laws' }),
  schema: z.object({
    /** 稳定 ID：同一条 law 的中英文必须一致 */
    id: z.string().min(1),
    /** 当前内容语言 */
    lang: langEnum,

    title: z.string().min(1),
    summary: z.string().min(1),

    level: levelEnum,
    categories: z.array(categoryEnum).min(1),

    /** 原文来源（建议填原站 law 详情页 URL） */
    sourceUrl: z.string().url().optional(),
    /** 许可说明（仅展示用） */
    license: z.string().optional(),

    /**
     * 记录原文最后更新时间（用于判断译文是否过期）
     * - en：填原文更新时间
     * - zh：也填“对应原文”的更新时间
     */
    sourceUpdatedAt: z.coerce.date().optional(),
    /**
     * 译文基于哪个原文版本翻译（仅 zh 需要）
     */
    translatedFromSourceUpdatedAt: z.coerce.date().optional(),
  }),
});

export const collections = { laws };

