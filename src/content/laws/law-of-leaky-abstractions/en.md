---
id: law-of-leaky-abstractions
lang: en
title: "The Law of Leaky Abstractions"
summary: "All non-trivial abstractions, to some degree, are leaky."
level: Mid
categories: [Architecture]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/law-of-leaky-abstractions/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
---

## Takeaways

* No matter how well-designed, abstractions (libraries, frameworks, etc.) have edge cases that depend on internal details.
* Developers should understand that using a high-level tool doesn’t absolve them from knowing what’s happening underneath, at least at a basic level.
* “Leaky” means you might encounter performance issues, bugs, or behavior that force you to consider the underlying system (e.g., networking, OS) on which the abstraction sits.
* When creating abstractions, strive to minimize leakage and document the cases in which it might break.

