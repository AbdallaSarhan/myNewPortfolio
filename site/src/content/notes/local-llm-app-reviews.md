---
title: "What I learned letting a local LLM read 3,670 app reviews"
date: 2026-11-15
teaser: "Can a model running on my laptop tell me what app reviewers actually complain about, and how far should I trust it?"
tags: ["llms", "ollama", "data"]
draft: false
---

I've been curious how far you can get with an LLM that runs entirely on a laptop. So I gave one a real job: read 3,670 Google Play reviews of three habit apps and sort each one by what it's about: a bug, pricing, a feature request, usability, praise, or something else.

## Why not just use sentiment analysis?

That was the first thing I tried. Classic tools like VADER and TextBlob score text as positive or negative based on the words in it. Measured against the reviewers' own star ratings, they flagged fewer than half of the 1–2★ reviews as negative.

The problem is that a lot of complaints don't _sound_ angry. "You can't use it at all for free" has no negative words in it, but it's definitely a complaint. A local model (`qwen3:14b` through Ollama) flagged 93% of them.

## The bug that was my fault

My first version removed stopwords before scoring, which is a standard cleanup step. It turns out "not", "no" and "nor" are stopwords. So _"No free version, no trial period"_ became _"free version trial period"_, which scores as positive. That one cleanup step cost VADER 10 points.

Lesson: a standard step isn't automatically right for your data.

## How far to trust it

I didn't want to trust a number I couldn't check, so I labelled 200 reviews by hand, without seeing the star rating or the model's answer, and compared. The model agreed with me 80% of the time.

That sounds middling until you look at a second annotator (another AI model, so take this with a grain of salt) labelling the same reviews from the same guide: 84%. And where the model struggled, on _usability_, the second annotator struggled too. That points at my fuzzy definition more than the model.

## What I'm taking away

- A 14B model on a laptop is good enough for this kind of sorting job. The whole run took about 50 minutes and cost nothing.
- Check any model against labels you made yourself before you trust its numbers.
- Sometimes the thing to fix is the definition, not the model.

Next I want to try a smaller model and see how much accuracy I give up for speed.

The full write-up and code are [on GitHub](https://github.com/AbdallaSarhan/app-review-insights).
