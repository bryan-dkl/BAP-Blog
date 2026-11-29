---
title: "Finished Ending screen(s)"
date: 2026-11-29
description: "Adding extra UI Elements and such"
cover: "../../assets/blog/2026-11-29-finished-ending-screen-s/cover.webp"
coverAlt: "Figma design + Unity workspace"
pillars: ["development"]
types: ["experiment","milestone","reflection"]
authors: ["Bryan"]
---

## Features and Changes

So what has been done right now is that the figma design has been translated to our unity workspace in a new dedicated branch for it. I just put out the basics (the UI) in there first and then i worked on the logic (scripts). 

_Because there is no definitive ending yet, i didn't make the logic for the win scenario, i only did it for the defeat because there is a livesHandler present and lifes system. But both UI's are present._

![Win UI](../../assets/blog/2026-11-29-finished-ending-screen-s/endingscreenblog2.webp)

Since there is already a livesHandler, i just needed to find a way to link that to my endingscreenHandler. By deactivating the win and defeatscreen at first, the game field is clear at all times until you lose or win. The script expects the Livehandler object (object containing the liveshandler script) and also the different screen. Once the lives are empty, the livesHandler script sends out a "message" to the EndingscreenHandler saying that he can activate that screen again (And it scales in once it receives the call).
