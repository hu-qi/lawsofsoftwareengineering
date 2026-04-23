---
id: pesticide-paradox
lang: zh
title: "农药"
summary: "重复进行同样的测试随着时间推移变得不那么有效."
level: Mid
categories: [Quality]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/pesticide-paradox/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
translatedFromSourceUpdatedAt: 2026-04-15
---

## 外卖

* 随着时间的推移,一个过时的测试套件会识别出更少的bug. 这些测试仍然很有帮助,但对于发现新的缺陷已不再有效。
* 这一悖论表明需要不断注入新的测试数据。 试验者决不能对其试验脚本沾沾自喜,认为今后仅靠这些脚本就足够了。
* 通过定期进行新的测试(通过改变现有的测试),你实际上“重新使用农药”,从而提供了捕捉新虫子的机会。 这涉及扩大新功能的测试,尝试新的输入组合,或者也许只是调查新的边界案件.
