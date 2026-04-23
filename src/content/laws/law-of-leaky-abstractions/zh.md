---
id: law-of-leaky-abstractions
lang: zh
title: "淫秽摘要法"
summary: "所有非三角抽象,在某种程度上,都是泄露的."
level: Mid
categories: [Architecture]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/law-of-leaky-abstractions/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
translatedFromSourceUpdatedAt: 2026-04-15
---

## 外卖

* 无论设计如何完善,抽象(图书,框架等)都有依赖于内部细节的边缘案例.
* 开发者应该明白,使用高级工具并不能免除他们知道下面发生的事情,至少是基本的。
* “Leaky”是指你可能遇到性能问题、错误或行为,迫使你考虑抽象所依赖的基本系统(例如网络、OS)。
* 在创造抽象时,力求尽量减少渗漏,并记录其可能破损的情况。
