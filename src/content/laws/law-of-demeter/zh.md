---
id: law-of-demeter
lang: zh
title: "Demet法则"
summary: "一个物体只应该与它的近亲,而不是陌生人互动."
level: Mid
categories: [Design]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/law-of-demeter/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
translatedFromSourceUpdatedAt: 2026-04-15
---

## 外卖

* 一个对象只应该调用方法:它本身,它的直接组件,它的函数参数,或者它创造的对象. 它不应该通过一个物体到达另一个物体(“不要和陌生人说话”)。
* 如果对象A只叫B(它的近友),而不能进入B的内部(如C),那么C的更改或C的删除不会影响A. 每个班尽可能少了解其他班,减少变化的影响.
* 它往往导致增加包装方法或代表团。 虽然这可能会增加方法的数量,但会导致更清洁的相互作用。
