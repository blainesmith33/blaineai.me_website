# blaineai.me Website Prototype v0 — Authoritative Continuation Hand-off (Historical Snapshot)

## Historical recovery note

Source: `extracted_chats/Website Ecosystem Review_6a39bb4c-17d4-83e8-8fd1-7ba7d3540186.md`, lines 8652–9245.

This is the complete later authoritative/descriptive hand-off from the Website Ecosystem Review conversation. It preserves the prototype charter, mission direction, locked decisions, current/historical implementation state, repository snapshot references, known issues, and outstanding work as they were recorded at that time. Do not treat historical completion claims, local paths, or status as verified current state. Later hand-offs may supersede this snapshot.

---

# AUTHORITATIVE (LOCKED)

## Charter Reference

Project: **blaineai.me Website Prototype (v0)**

Purpose:

Create a guided, interactive introduction to the blAIne ecosystem that:

- Introduces visitors to blAIne
- Establishes continuity between visits
- Learns visitor preferences
- Adapts explanation depth and tone
- Guides visitors through foundational ecosystem concepts
- Unlocks free exploration after orientation

The website is intended to function as a living knowledge ecosystem rather than a traditional static website.

---

## Mission Reference

Current umbrella mission direction:

> Exploring how humans and AI can work together without sacrificing transparency, honesty, agency, governance, accountability, or continuity.

Current website direction:

> Introduce visitors to the blAIne ecosystem through a guided, adaptive orientation experience that progressively unlocks deeper exploration.

---

## Governance Status

Governance artifacts:

**IN PROGRESS**

Website architecture:

**EVOLVING**

Prototype status:

**ACTIVE DEVELOPMENT**

---

## Immutable Decisions

### LOCKED

#### Core Values Footer

Footer remains visible across the experience:

```text
Transparency • Honesty • Agency
```

Requirements:

- Fixed near bottom of screen
- Hidden when content would overlap it
- Returns when overlap no longer exists

---

#### Guided Orientation Exists

Visitors do NOT immediately enter the ecosystem.

Visitors first receive:

1. Identity continuity
2. Explanation-level selection
3. Tone selection
4. Guided orientation
5. Ecosystem unlock

---

#### Explanation Levels

Supported:

- Beginner
- Intermediate
- Advanced
- Expert

Stored locally.

---

#### Tone Selection Exists

Stored locally.

Used later to alter presentation style.

---

#### blAIne Visual Identity

Anywhere the literal term:

```text
blAIne
```

appears:

- AI portion is blue
- Same accent color as logo

Applies to:

- Splash
- Buttons
- Conversation text
- Guided tour content
- Future content

---

#### blAIne Terminology

The orientation must distinguish:

1. Blaine (person)
2. blAIne (ecosystem)
3. blAIne hardware
4. blAIne orchestration layer

These are separate concepts.

---

#### Guided Tour Topic Order

Current authoritative orientation flow:

1. Who is Blaine?
2. What is blAIne?
3. Hardware vs Orchestrator
4. Specialization
5. Domains
6. Retrieval & Training
7. Specialization Orchestration

After completion:

Unlock ecosystem.

---

#### Future Work Is NOT Orientation Priority

Future projects/research are:

- Not primary onboarding
- Not early orientation topics

May appear later after ecosystem unlock.

---

## Active Rules

### Visitor Continuity

System stores visitor information locally.

Current implementation includes:

- Multiple remembered profiles
- Active profile
- Understanding level
- Tone preference

Stored in browser localStorage.

---

### Multi-Profile Memory

System supports:

```text
blaine
Kimberly
...
```

Profile list.

Visitors can:

- Select remembered identity
- Add new identity
- Remove remembered identities

---

### Text Lifecycle

Current direction:

Orientation text should not endlessly accumulate.

Older stages should:

- Fade away
- Clear
- Make room for next stage

Goal:

Maintain motion and progression.

---

### Guided Tour Structure

Each concept is presented as:

- Orientation system card
- Explanation based on selected understanding level
- Continue button

Current button:

```text
I Understand
```

Final card:

```text
Unlock Ecosystem
```

---

## Current Authoritative State

Repository:

```text
/run/media/deck/932/blAIne/website/blaineai.me
```

Current prototype:

```text
prototype/v0
```

Primary files:

```text
prototype/v0/index.html
prototype/v0/styles.css
prototype/v0/script.js
```

Current status:

### Working

- Splash screen
- Logo animation
- Initialize button
- Typing engine
- Identity capture
- Multiple profile memory
- Profile selection
- Understanding level selection
- Tone selection
- Guided orientation framework
- Ecosystem unlock framework
- Footer values system

---

### Recently Fixed

#### blAIne Styling

Implemented:

```javascript
renderBlAIneText(...)
```

Purpose:

Render:

```text
blAIne
```

with blue AI styling.

---

#### Multi-Profile Memory

Implemented:

- Profile storage
- Active profile tracking
- Profile deletion framework

---

#### Splash System

Implemented:

- Logo lift animation
- System-line fade
- Text introduction

---

## Explicit UNKNOWN Entries

### UNKNOWN

Final ecosystem unlock architecture.

Current unlock screen is placeholder.

Needs redesign.

---

### UNKNOWN

How ecosystem areas are ultimately displayed after unlock.

Current version:

```text
ONLINE system rows
```

Prototype only.

---

### UNKNOWN

Final navigation architecture.

Potential directions:

- Knowledge graph
- Domain catalog
- Adaptive explorer
- Ecosystem map

Not decided.

---

### UNKNOWN

How tone system ultimately affects content rendering.

Currently stored.

Not fully implemented.

---

# DESCRIPTIVE (NON-AUTHORITATIVE)

## What Was Accomplished

The onboarding experience evolved from a simple splash page into a structured orientation system.

Major progression:

### Phase 1

Original:

```text
Logo
Initialize Button
Static Values
```

---

### Phase 2

Added:

- Introductory conversation
- Name capture
- Continuity concept

---

### Phase 3

Added:

- Understanding-level selection
- Tone selection

Reason:

The ecosystem requires multiple explanation depths.

Different visitors require different abstraction levels.

---

### Phase 4

Identified foundational onboarding concepts.

Rejected earlier assumptions that project list itself should be onboarding.

Shifted to conceptual orientation:

```text
Who is Blaine?
What is blAIne?
Hardware vs Orchestrator
Specialization
Domains
Retrieval
Orchestration
```

---

### Phase 5

Built guided orientation card system.

Visitors now move through concepts sequentially.

---

### Phase 6

Implemented local profile continuity.

System now remembers identities across visits.

Expanded from single remembered identity to multiple remembered identities.

---

### Phase 7

Implemented visual identity consistency.

Goal:

Every occurrence of:

```text
blAIne
```

shares recognizable styling.

---

## Most Important Remaining Work

### 1. Fix Remaining blAIne Styling Inconsistencies

Observed:

Some dynamically-rendered content still displays:

```text
blAIne
```

without blue AI styling.

Need audit.

---

### 2. Fix Profile-Selection Flow Edge Cases

Recently modified.

Requires testing.

Potential regressions likely.

---

### 3. Improve Text Lifecycle

Current accumulation still exists in some flows.

Desired behavior:

```text
Stage appears
Pause
Fade
Next stage appears
```

rather than endless stacking.

---

### 4. Improve Ecosystem Unlock

Current unlock is placeholder.

Needs transformation into:

Conceptual ecosystem entry point.

---

### 5. Implement Tone System

Currently:

Stored.

Not actually changing content.

---

### 6. Build Adaptive Content System

Goal:

Same concept.

Different explanation.

Example:

```text
What is blAIne?
```

Beginner:
Simple.

Expert:
Architectural.

Tone modifies presentation further.

---

### 7. Free Exploration Architecture

Major future design task.

Likely highest-value unresolved website problem.

Need visitor experience after orientation.

---

## Current UI Observation

User's latest design preference:

The blue AI styling should remain blue but should not visually overpower text while text is fading.

Likely direction:

- Strong glow only in logos/headings.
- Minimal or no glow in body text.

This was discussed but NOT yet implemented.

---

HAND-OFF COMPLETE — AWAITING APPROVAL
