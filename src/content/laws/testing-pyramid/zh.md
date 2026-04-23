---
id: testing-pyramid
lang: zh
title: "测试金字塔"
summary: "一个项目应该有许多快速单元测试,更少的集成测试,并且只有少量UI测试."
level: Junior
categories: [Quality]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/testing-pyramid/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
translatedFromSourceUpdatedAt: 2026-04-15
---

## 外卖

* 单位测试是你开始的地方。 单位测试作为单独的功能运行并快速执行. 这意味着你可以负担很多单位测试。
* 单位试验后,必须设置集成试验层. 这些都验证了模块的整合。 您需要的整合测试比单位测试要少。
* 在顶级模拟现实世界用户假想中进行端到端测试. 它们是必要的,但缓慢和昂贵。
* 以这种方式组织测试,你得到快速反馈(大多数测试都是快速单元测试),当UI测试失败时,更有可能是由于一个真正的问题。
