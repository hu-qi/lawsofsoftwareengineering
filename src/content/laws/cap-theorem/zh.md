---
id: cap-theorem
lang: zh
title: "CAP 定理"
summary: "分布式系统只能保证两个方面:一致性、可用性和分区容忍性。"
level: Senior
categories: [Architecture]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/cap-theorem/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
translatedFromSourceUpdatedAt: 2026-04-15
---

## 外卖

* 分布式系统只能同时保证三件事中的两件事:一致性、可用性和分区容忍。 当网络健康的时候,你可以拥有所有三个, 但一旦一个分割发生, 你必须放弃一个。
* 当网络分裂发生时,你面临一个选择:保持一致(每个节点都同意,但有些请求可能失败)或保持可用(每个请求都得到一个答案,但数据可能稍有过时). 你无法完全拥有两者。
* 真正的数据库选择一边。 MongoDB倾向于一致性, 在分区内屏蔽写作, 卡桑德拉倾向于可用性,保持灯光并服务查询,即使复制品有短暂的分歧.
