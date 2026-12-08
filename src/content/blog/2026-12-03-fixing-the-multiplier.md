---
title: "fixing the multiplier"
date: 2026-12-03
cover: "../../assets/blog/2026-12-03-fixing-the-multiplier/cover.png"
pillars: ["development"]
authors: ["Alexander"]
---

i fixed the multiplier. it now has a progress bar. a good hit and a perfect hit fill the bar, while a miss drops it. the multiplier goes up to 3 and drops down a number when a miss is detected, unless the progress bar is above 25%. then it stays the same. after a miss there is a 3 second buffer to forgive more misses.
