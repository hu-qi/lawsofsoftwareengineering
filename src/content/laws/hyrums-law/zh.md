---
id: hyrums-law
lang: zh
title: "赫鲁姆法则"
summary: "拥有足够数量的API用户,您系统的所有可观察行为都将由某人依赖."
level: Senior
categories: [Architecture]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/hyrums-law/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
translatedFromSourceUpdatedAt: 2026-04-15
---

## 外卖

* 随着用户数的增加,你的系统所做的一切都成为一个依赖点. 甚至意外的副作用或错误也会成为某人的工作流程所依赖的"特质".
* Hyrum 的法则警告维护者,任何改变都会为某人破坏某种东西. 消费者可能已经以你没有预期的方式整合了你的API,包括依赖时间,错误消息,格式化等.
* 你软件的实际合同并不只是官方API/spec, 合约甚至可以是非正式的,比如用户习惯的UI.
