---
id: cap-theorem
lang: en
title: "CAP Theorem"
summary: "A distributed system can guarantee only two of: consistency, availability, and partition tolerance."
level: Senior
categories: [Architecture]
sourceUrl: "https://lawsofsoftwareengineering.com/laws/cap-theorem/"
license: "CC BY-NC-ND 4.0"
sourceUpdatedAt: 2026-04-15
---

## Takeaways

* A distributed system can only guarantee two out of three things at once: Consistency, Availability, and Partition Tolerance. When the network is healthy you can have all three, but the moment a partition happens, you have to give one up.
* When a network split occurs, you face a choice: stay consistent (every node agrees, but some requests may fail) or stay available (every request gets an answer, but the data might be slightly out of date). You can’t fully have both.
* Real databases pick a side. MongoDB leans toward consistency, blocking writes during a partition so all replicas stay in sync. Cassandra leans toward availability, keeping the lights on and serving queries even if replicas briefly disagree.

