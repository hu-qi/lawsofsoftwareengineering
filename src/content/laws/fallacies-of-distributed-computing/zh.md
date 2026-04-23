---
id: fallacies-of-distributed-computing
lang: zh
title: "分布式计算系统故障"
summary: "新分布式系统设计师经常提出的一套8个虚假假设."
level: Senior
categories: [Architecture]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/fallacies-of-distributed-computing/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
translatedFromSourceUpdatedAt: 2026-04-15
---

## 外卖

* 网络投放消息,引入延迟,吞吐量有限,可能不安全. 适当搭建的分布式系统必须对这些系统进行追溯、超时、安全措施和动态发现。
* 谬误往往表现在微妙的虫子中. 假设空闲时间为零, 可能会导致聊天远程电话,
* 考虑到这些谬误后, 设计防御性:使用缓存(带宽/不合理), 建筑冗余(网络不可靠),
