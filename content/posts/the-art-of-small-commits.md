---
title: "The Art of Small Commits"
excerpt: "Large diffs hide risk. Small, well-named commits are a love letter to your future self and your reviewers."
date: "2026-05-12"
author: "Maya Chen"
tags: ["Engineering", "Git"]
---

A pull request with four thousand changed lines is not impressive. It is a story told in one breath — hard to follow, easy to misread, painful to revert.

Small commits are a narrative device. Each one should answer: *What changed, and why is that change coherent on its own?*

## What "small" really means

Small does not mean trivial. It means **scoped**:

- One logical change per commit
- Tests included when behavior changes
- Messages that explain intent, not implementation noise

Bad: `fix stuff`

Good: `Validate email before persisting user profile`

The second message helps someone bisecting a regression at 2 a.m. understand whether they are in the right neighborhood.

## Stacking work without stacking risk

Feature flags, incremental refactors, and adapter layers let you land value continuously. The trunk stays green. Reviewers see human-sized diffs. Rollbacks have a clear boundary.

## Reviewers are readers

Treat every commit message as the opening paragraph of a chapter. Your teammates are not archaeologists. Don't make them excavate.

Small commits compound: clearer history, faster reviews, safer deploys. That is not pedantry. It is kindness.
