---
id: law-of-demeter
lang: en
title: "Law of Demeter"
summary: "An object should only interact with its immediate friends, not strangers."
level: Mid
categories: [Design]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/law-of-demeter/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
---

## Takeaways

* An object should only call methods of: itself, its direct components, its function parameters, or objects it creates. It should not navigate through one object to reach another (“don’t talk to strangers”).
* If object A only calls B (its immediate friend) and doesn’t reach into B’s internals (like C), then changes to C or removal of C don’t affect A. Each class knows as little as possible about others, reducing the impact of changes
* It often leads to adding wrapper methods or delegations. While that might increase the number of methods, it results in cleaner interactions.

