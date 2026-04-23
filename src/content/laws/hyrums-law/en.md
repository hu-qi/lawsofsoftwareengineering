---
id: hyrums-law
lang: en
title: "Hyrum's Law"
summary: "With a sufficient number of API users, all observable behaviors of your system will be depended on by somebody."
level: Senior
categories: [Architecture]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/hyrums-law/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
---

## Takeaways

* As the user count grows, everything your system does becomes a dependency point. Even unintended side effects or bugs can become ‘features’ that someone’s workflow depends on.
* Hyrum’s Law warns maintainers that any change can break something for someone. Consumers may have integrated your API in ways you didn’t expect, including relying on timing, error messages, formatting, etc.
* The actual contract of your software isn’t just the official API/spec; it’s the exact behavior as observed in the wild. The contract can even be something informal, such as the UI that your users are used to.

