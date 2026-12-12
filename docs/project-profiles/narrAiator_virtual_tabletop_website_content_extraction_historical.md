# NarrAIator — Virtual Tabletop & Campaign Orchestration Platform

## Historical recovery note

Source: `Virtual Tabletop Orchestration_6a279754-8b24-83e8-9b83-ec094f3a4fa3.md`, lines 21–677.

This is the completed website-oriented project extraction from the historical conversation. Original wording, conceptual architecture, current/experimental/not-yet-built distinctions, milestones, terminology, and exclusions are preserved. Status statements describe the historical extraction and should not be read as a current implementation audit.

---

# NarrAIator (Virtual Tabletop & Campaign Orchestration Platform)

*Based on the project initialization index and subsequent brainstorming discussions regarding AI Campaign Masters, hybrid physical/digital play, perception governance, information segregation, and multi-modal tabletop experiences.* fileciteturn0file0 fileciteturn0file1

---

# Purpose

NarrAIator exists to solve the limitations of both traditional tabletop roleplaying and current virtual tabletop platforms.

Current systems suffer from:

- Information leakage and metagaming
- Inconsistent rule enforcement
- Heavy cognitive load on Game Masters
- Fragmented remote vs in-person experiences
- Limited immersion
- Weak continuity across long campaigns
- Difficulty supporting solo play
- Lack of persistent world simulation

NarrAIator attempts to create a unified platform where:

- The world is state-driven
- Information is governed
- Rules can be enforced consistently
- AI can operate as a full Campaign Master
- Players can participate remotely, locally, or in hybrid sessions
- Narrative emerges from world-state rather than being manually maintained

---

# Mission

To create an AI-native campaign orchestration environment that enables immersive, persistent, governed tabletop experiences across solo, remote, hybrid, and in-person play.

The mission is not merely to automate tabletop gaming.

The mission is to create a simulation-driven campaign environment where:

- Players interact with a living world
- Information is controlled appropriately
- Campaign continuity persists indefinitely
- AI can meaningfully participate as Campaign Master and player
- Narrative emerges from governed simulation

---

# Problem Addressed

## Information Leakage

Traditional tabletop systems rely on players pretending not to know information.

NarrAIator seeks to enforce:

- Knowledge boundaries
- Visibility boundaries
- Perception boundaries

directly through the system.

---

## Campaign Management Complexity

Human Campaign Masters must simultaneously manage:

- Rules
- NPCs
- World continuity
- Combat
- Secrets
- Narrative pacing
- Player interaction

NarrAIator aims to reduce or replace this burden through AI campaign orchestration.

---

## Fragmented Play Modes

Current systems tend to support:

- Remote play
- OR in-person play
- OR solo play

NarrAIator seeks to support all three using the same underlying runtime.

---

## Limited Immersion

Most VTTs focus on maps and tokens.

NarrAIator expands immersion through:

- Voice
- Audio
- Dynamic perception
- Controlled information flow
- Persistent world-state
- Environmental simulation

---

# Why It Matters

The project proposes a shift from:

**Shared narrative with social enforcement**

to

**State-consistent simulation with governed information boundaries**

This changes:

- How players perceive the world
- How secrets function
- How campaigns evolve
- How immersion is created
- How AI participates in tabletop experiences

---

# Core Principles

## Transparency

System behavior should be understandable.

Rules, authority boundaries, and outcomes should be explainable.

---

## Governance

Every subsystem operates within defined constraints.

AI is not automatically authoritative.

Validation remains central.

---

## Consistency

Identical inputs should produce identical outcomes under identical conditions.

---

## Information Integrity

Participants should only receive information they are entitled to receive.

---

## Human Agency

Players remain active participants.

The system supports decision-making rather than replacing player creativity.

---

## Modularity

Subsystems should be separable.

Simulation, rendering, AI, audio, and governance remain distinct concerns.

---

## Immersion Through Reality

Immersion should emerge from:

- Consistent world behavior
- Correct information exposure
- Real consequences

rather than merely visual effects.

---

# Core Concepts

## AI Campaign Master

A full Campaign Master capable of:

- World management
- NPC orchestration
- Rules adjudication
- Narrative presentation
- Campaign continuity

Not merely a DM assistant. fileciteturn0file0

---

## State-Driven World

The world exists as authoritative state.

Narrative is derived from state transitions.

Not the reverse.

---

## Unified Runtime

The same runtime supports:

- Solo play
- Remote play
- In-person play
- Hybrid play

without changing the underlying system.

---

## Perception Governance

One of the strongest concepts emerging from brainstorming.

Instead of asking:

"What can the party see?"

The system asks:

"What can this actor perceive right now?"

This extends beyond vision into:

- Sight
- Hearing
- Magical senses
- Environmental awareness
- Conditions
- Status effects

---

## Knowledge Segregation

Players experience only the information their characters possess.

This supports:

- True scouting
- Hidden objectives
- Secret alliances
- Genuine uncertainty
- Reduced metagaming

---

## Mixed-Mode Participation

A single campaign may include:

- Physical players
- Remote players
- AI players
- AI Campaign Master

simultaneously.

---

## Adjudication Modes

Campaigns can operate under different enforcement models:

- Strict simulation
- Standard play
- Narrative-focused
- Cinematic

allowing groups to choose desired rigidity.

---

# Architecture Overview

## Foundational Runtime

Locked conceptual model:

Actor → Intent → Capability → Validation → Resolution → Event → Commit → Snapshot

Every action flows through this pipeline. fileciteturn0file1

---

## Campaign State Engine

Maintains authoritative world-state.

Acts as the source of truth.

---

## Validation & Adjudication Layer

Determines:

- Legality
- Feasibility
- Consequences
- Outcome resolution

---

## Event & Snapshot System

Records:

- State transitions
- Campaign history
- Replay data
- Branching scenarios

---

## Campaign Master Engine

Responsible for:

- World orchestration
- NPC behavior
- Narrative delivery
- Dynamic content management

---

## AI Player Runtime

Supports AI participants operating under the same knowledge constraints as human players.

---

## Virtual Tabletop Runtime

Responsible for:

- Maps
- Tokens
- Visibility
- Spatial representation

---

## Audio & Voice Layer

Provides:

- Narration
- NPC voices
- Environmental audio
- Immersive soundscapes

---

## Replay & Director Mode

Supports:

- Session replay
- Multi-perspective review
- Branching simulation
- What-if analysis

---

# Relationship To Ecosystem

NarrAIator fits naturally into the broader blAIne ecosystem because it explores many of the same foundational themes:

- Governance
- AI orchestration
- Knowledge boundaries
- Human oversight
- State management
- Multi-agent systems
- Persistent continuity

Unlike other projects, however, NarrAIator applies these concepts to:

- Interactive simulation
- Entertainment
- Collaborative storytelling
- Human-AI roleplay environments

It serves as a practical experimentation environment for many governance and orchestration concepts appearing elsewhere in the ecosystem.

---

# Current Status

## Complete

Conceptual architecture is highly developed.

Major areas explored include:

- Runtime model
- AI Campaign Master concept
- Mixed-mode participation
- Information governance
- Perception governance
- Audio immersion
- Replayability
- World-state philosophy

fileciteturn0file1

---

## Experimental

Still evolving:

- Physical tabletop integration
- Hybrid token systems
- BYOD participation
- Multi-sensory perception systems
- Adjudication strictness models

fileciteturn0file0

---

## Not Yet Built

No implementation currently exists.

Not implemented:

- Runtime engine
- AI integration
- VTT
- Audio system
- RAG ingestion
- Generation systems
- Test harnesses

fileciteturn0file1

---

# Key Milestones

## Initial Architecture Defined

Core runtime pipeline established.

---

## Governance Framework Established

Knowledge boundaries and AI authority constraints defined.

---

## AI Campaign Master Concept Expanded

Transitioned from assistant model toward full Campaign Master authority.

---

## Hybrid Physical-Digital Tabletop Vision

Introduction of:

- Recessed TV tabletop
- BYOD devices
- Shared/public displays
- Private information channels
- Surround-sound narrative environments

fileciteturn0file0

---

## Perception Governance Discovery

One of the most significant conceptual developments.

Expanded from:

- Dynamic lighting

to

- Multi-sensory actor-specific perception

fileciteturn0file0

---

# Future Direction

Likely future areas include:

- Full Campaign Master autonomy
- Advanced perception systems
- Physical tabletop deployments
- AI-generated maps and encounters
- Multi-modal RAG
- Dynamic audio orchestration
- Long-term persistent worlds
- Multi-campaign continuity
- Advanced replay systems
- Branching campaign analysis

---

# Website-Worthy Concepts

These are particularly strong public-facing concepts:

### AI Campaign Master

A governed AI capable of running full campaigns.

### Perception Governance

Every participant experiences only what they should perceive.

### Unified Tabletop Runtime

One system for solo, remote, hybrid, and in-person play.

### AI-Native Tabletop Environment

Built around AI from the beginning rather than adding AI later.

### State-Driven Narrative

Narrative emerges from simulation.

### Room-Scale Campaign Experience

Maps, audio, voices, and AI become part of the physical environment.

### Knowledge Segregation

True information boundaries rather than honor-system roleplay.

### Replayable Campaign History

Deterministic session reconstruction and branching exploration.

---

# Suggested Public Terminology

Instead of:

- Virtual Tabletop

consider:

- AI-Native Tabletop Platform
- Campaign Orchestration Platform
- Persistent Narrative Simulation Environment
- Hybrid Physical-Digital Tabletop System

Instead of:

- Dynamic Lighting

consider:

- Perception Governance
- Actor-Based Visibility
- Sensory Reality Projection

Instead of:

- AI Dungeon Master

consider:

- AI Campaign Master
- Campaign Orchestration Engine

---

# Information To Exclude

The website should generally avoid:

## Detailed Runtime Pipelines

Keep conceptual.

Avoid exposing internal processing chains.

---

## Schema Discussions

Not useful for most visitors.

---

## Repository Structure

Implementation detail.

---

## Validation Internals

Discuss governance philosophy rather than mechanics.

---

## Determinism Envelope Mechanics

Mention replayability and consistency, not low-level implementation.

---

## Early Phase Build Plans

Visitors care about capability and vision, not development task sequencing.

---

## Deep Governance Terminology

Use plain language unless targeting technical audiences.

---

## Implementation Churn

Avoid documenting evolving architecture debates and intermediate versions.

Focus on:

- Vision
- Purpose
- Principles
- Experience
- Major architectural ideas

rather than development history.
