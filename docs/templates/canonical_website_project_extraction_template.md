# Canonical Website Project Extraction Template

## Purpose

Analyze a project conversation for website-relevant information.

**Objective:** Identify information that helps an external visitor understand the project, its purpose, its architecture, its principles, its relationship to the broader ecosystem, and its current state.

The goal is not to summarize the chat. The goal is to extract the material that belongs in the public-facing website while preserving the distinction between public understanding and internal implementation detail.

## Extraction Focus

Focus on:

- Purpose
- Mission
- Problem Addressed
- Why It Matters
- Core Principles
- Architecture Overview
- Relationship To Ecosystem
- Current Status
- Key Milestones
- Future Direction
- Website-Worthy Concepts
- Professional Public Terminology

## Exclusion Criteria

Ignore unless they contribute to understanding:

- Code
- File structures
- Detailed implementation
- Debugging
- Temporary decisions
- Development churn
- Internal discussions that do not affect the public understanding of the project

The extraction should identify not only what belongs on the website, but also what should remain internal.

## Public-Facing Language

Assume the reader knows nothing about the ecosystem.

Prefer understandable professional terminology over internal shorthand and development terminology.

Keep internal project names distinct from public descriptions. For example:

**Internal Name:** Aletheia Forensis

**Public Description:** Evidence and Media Analysis Platform

Do not silently rename projects or treat suggested public terminology as an approved name.

## Historical Fidelity

Extract rather than rewrite history.

Identify the project's mission, purpose, capabilities, architecture, milestones, roadmap, and key insights as supported by the source conversation.

Do not turn temporary decisions, proposals, or future intentions into completed facts. Preserve uncertainty and distinguish current status from future direction.

## Finding-Level Output

For each major finding, include:

1. The extracted information.
2. Why it is website-relevant.
3. Suggested public-facing wording if different from the original.

## Final Canonical Website Record

When the full project chat has been analyzed, produce a final canonical website record using this structure:

# PROJECT NAME

## Purpose

## Mission

## Problem Addressed

## Why It Matters

## Core Principles

## Architecture Overview

## Relationship To Ecosystem

## Current Status

## Key Milestones

## Future Direction

## Website-Worthy Concepts

## Suggested Public Terminology

## Information To Exclude

## Source and Confidence Notes

Record the source conversations used and distinguish directly supported information from interpretation, unresolved questions, and proposed language.

## Website Placement

Identify which broader website areas the extracted material can support:

- Home
- Vision
- Ecosystem
- Infrastructure
- Research
- About
- Support

Not every project belongs in every section. Identify concepts that belong in shared Vision, Research, or Infrastructure content separately from project-specific information.

## Processing Discipline

Process one project at a time.

Treat the extraction as an interview with the project: establish what it is, why it exists, how it works at a conceptual level, where it fits in the ecosystem, and what its actual status is.

The intended result is a collection of canonical records that can directly populate the website without requiring the project conversations to be reread.
