---
id: amdahls-law
lang: en
title: "Amdahl's Law"
summary: "The speedup from parallelization is limited by the fraction of work that cannot be parallelized."
level: Senior
categories: [Scale]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/amdahls-law/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
---

## Takeaways

* Sequential work sets the ceiling, and no amount of parallelism can overcome it.
* Scaling exposes bottlenecks. More resources make limits visible, not disappear.
* Fix before you scale: reduce sequential paths first. Parallelism comes second.
* It applies to people, too. Decision bottlenecks can dominate at the team scale.

