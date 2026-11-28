---
title: "Two AWS AI certifications, two different questions"
date: 2026-11-08
teaser: "I started looking into the AWS AI Practitioner cert and found a brand-new one next to it that skips the tech almost entirely."
tags: ["aws", "ai", "certifications"]
draft: false
---

I've been looking into the **AWS Certified AI Practitioner** exam, and while reading the exam guide I noticed a new one next to it: the **AWS Certified AI Business Strategist**, which is still in beta. Reading the two guides side by side was more interesting than either one alone.

## AI Practitioner: how does this stuff work?

The Practitioner exam is for people who _use_ AI but don't necessarily build it. It's broad rather than deep: the difference between AI, ML and generative AI, what foundation models are good at, when to reach for prompting versus retrieval (RAG) versus fine-tuning, and which AWS service fits which job.

What stood out to me was the weighting. The biggest chunk (28%) is applying foundation models to real problems, and responsible AI plus security and governance together make up another 28%. So it's less "memorize the services" and more "know which tool fits the problem, and what can go wrong."

## AI Business Strategist: is it worth doing at all?

The new one is aimed at product managers, consultants and business leads. It doesn't test hands-on AWS skills at all. It covers building a business case, measuring value with KPIs and ROI, setting up governance, and getting a project from pilot to production.

My favourite part of its exam guide is the out-of-scope list: coding models, building pipelines, tuning, debugging things in production. In other words, everything I usually think of as "doing AI."

## What I took from it

- **The two exams ask different questions.** One asks “how does this work?” The other asks “should we do this, and how will we know it worked?” Most AI projects I've seen struggle with the second one, not the first.
- **AWS making a whole certification for the business side says a lot.** The hard part has moved from "can we build it?" to "what should we build, and how do we get it out of the pilot stage?"
- **It's worth reading the strategy guide even as a builder.** The idea that stuck with me is setting a baseline _before_ you build, so you can actually show what changed afterwards. That's the same lesson I keep running into elsewhere: decide how you'll measure it before you trust the result.

Both exam guides are public on the AWS site, and they're a surprisingly good map of where AI work is heading even if you never take the exams.
