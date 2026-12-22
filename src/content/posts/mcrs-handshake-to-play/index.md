---
title: "mc.rs: from handshake to play at 20 TPS"
date: 2025-12-14
authors: [andrey-pfau]
description: "The first milestone of our Rust engine: login, chunk tickets, KeepAlive and movement on a steady 20 ticks per second."
tags: [mc.rs, Rust, ECS]
status: published
---
In December 2025 mc.rs reached its first visible milestone: a vanilla client can connect, log in and play.

## What works

- Handshake, login and the play state
- Chunk tickets that decide which chunks stay loaded
- KeepAlive and player movement
- A steady 20 TPS loop

> This is a milestone, not a load benchmark. When we publish numbers, they come with the scenario, hardware, version and method.

## Why ECS

mc.rs is built on Bevy ECS. Data-oriented design lets us keep game systems small and run them in parallel where the data allows it.
