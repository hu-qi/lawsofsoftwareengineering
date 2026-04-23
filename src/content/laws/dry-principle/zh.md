---
id: dry-principle
lang: zh
title: "DRY( 别重复自己)"
summary: "每一项知识都必须有一个单一、明确、权威的代表性。"
level: Junior
categories: [Design]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/dry-principle/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
translatedFromSourceUpdatedAt: 2026-04-15
---

## 外卖

* DRY原则是避免代码中的知识重复. 如果同一想法或逻辑在多个地方存在,那就是重构信号。
* 当要求发生变化时,你只应在一个地方更新逻辑. 重复的代码增加了不一致和bug的风险(你可能会在一个副本中修正一个bug,而忘记其他的).
* 注意明智地应用 DRY. 而是知识重复, 有时两个代码看起来相似但做不同的工作;将它们合并可能会使事情过于复杂.
