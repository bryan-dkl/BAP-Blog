---
title: "Building destruction"
date: 2026-12-03
description: "Added building destruction"
cover: "../../assets/blog/2026-12-03-building-destruction/cover.webp"
coverAlt: "a building that is being destructed."
pillars: ["development"]
authors: ["Alexander"]
---

I implemented building destruction. 
how it works is you generate a broken version of the building prefab via tools. this then slices the prefab into chunks. then you select a building in the scene and add the destructible building component to it. you then match the building with its broken version prefab.
this script makes sure to swap the intact prefab with the broken one when the buildings box collider is hit. then the physics take over. 

this system works in tandem with Johannes' collision points and his navigation system this has been revamped to also contain scripted animation points.
