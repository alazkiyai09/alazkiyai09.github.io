---
title: "Image quality and steganography"
kind: "archive"
status: "completed"
category: "Learning experiments"
tags: ["Learning experiments"]
technologies: ["Python", "OpenCV", "NumPy"]
summary: "Compare how embedding a message changes a source image."
repository: "https://github.com/alazkiyai09/pvd-lsb-modulo-steganography"
---

## What changed in the image?

In our [2021 proceedings chapter](https://doi.org/10.1007/978-3-030-80129-8_57), we studied pixel value difference, least significant bit substitution and modulo encoding. The question was how much a cover image changes when carrying a message.

## Why pair images?

Python and NumPy allow the original and modified arrays to be compared pixel by pixel. With the payload held constant, a reviewer can compare error measures and inspect the same region visually. A favorable image quality measure alone cannot settle what a person will notice.

[Publication details and coauthors](/publications/)
