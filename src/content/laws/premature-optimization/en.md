---
id: premature-optimization
lang: en
title: "Premature Optimization (Knuth's Optimization Principle)"
summary: "Premature optimization is the root of all evil."
level: Junior
categories: [Planning]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/premature-optimization/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
---

## Takeaways

* Most code doesn’t run in performance-critical hotspots, so obsessing over micro-optimizations everywhere wastes time and makes code harder to read and maintain.
* According to Knuth, we should forget about small efficiencies about 97% of the time, and focus on clean design and correct functionality.
* Optimized code is often more complex or less readable. If done prematurely, you incur this cost even when it’s unnecessary.
* Get it working correctly first, then make it fast, then make it pretty.

