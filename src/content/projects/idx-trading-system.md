---
title: "IDX market research"
kind: "archive"
status: "completed"
category: "Learning experiments"
tags: ["Learning experiments"]
technologies: ["Python", "FastAPI", "Streamlit"]
summary: "Inspect the difference between a historical observation and a simulated market path."
repository: "https://github.com/alazkiyai09/idx-trading-system"
---

## Which series is being displayed?

The project combines an Indonesia Stock Exchange dashboard with historical data and market simulation work. A reader needs the source, observation date and assumptions before interpreting a curve.

## Why keep the simulator separate?

FastAPI supplies records to the Streamlit dashboard. A separate simulator lets a researcher change participant assumptions and inspect the resulting path while leaving historical observations intact. A static plot may be enough for a single comparison.

A simulated path cannot establish future performance. I’d ask the reviewer to verify the time boundary between training and evaluation before considering any forecast.
