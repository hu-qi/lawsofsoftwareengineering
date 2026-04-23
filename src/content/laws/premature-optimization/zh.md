---
id: premature-optimization
lang: zh
title: "早优化(Knuth的优化原则)"
summary: "先成熟是一切恶根."
level: Junior
categories: [Planning]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/premature-optimization/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
translatedFromSourceUpdatedAt: 2026-04-15
---

## 外卖

* 大部分代码并不运行在性能关键热点,
* Knuth认为,我们应该忘记97%左右的时间的小型效率,并专注于清洁设计和正确的功能.
* 优化代码往往比较复杂或可读性较低. 即使不必要,你也要承担这笔费用。
* 先让它正确工作,然后让它快速,然后使它漂亮。
