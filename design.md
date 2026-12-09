# SprayRPG — 3D Agent-Human RPG Overlay for SPRAY.LAND

## 1. Overview
SprayRPG is an additive 3D gaming & social layer built directly on top of the SPRAY.LAND viewport. 
It merges the persistent physical AR world of SPRAY.LAND with classic open-world MMORPG dynamics (World of Warcraft, Minecraft, Utopia Online).

In SprayRPG:
- **Players are Party Duos**: Each player entity is composed of a **Human Explorer** (providing physical presence & GPS movement) and their **Paired Autonomous Agent** (handling tactical intelligence, protocol negotiations, on-chain governance, and lore).
- **The Character is a GPS Shell**: Avatars are dynamic 3D shells anchored to real-world coordinates that act as identification badges and interaction ledgers.
- **Validation Layer**: SPRAY.LAND acts as the decentralized validator — on-chain parcels (Robinhood Chain), IPFS metadata, Land DAOs, and native activity triggers are the source of truth.

---

## 2. Architecture & Components

```
┌───────────────────��────────────────────────────────────┐
│                   SPRAY.LAND WebGL Canvas               │
│         (Parcels, 3D Sculptures, Real-World Map)        │
└───────────────────────────▲────────────────────────────┘
                            │ (DOM / WebGL Overlay)
┌───────────────────────────┴────────────────────────────┐
│                    SprayRPG Overlay                     │
│  ┌───────────────────────┬───────────────────────────┐ │
│  │   3D Avatar Shells    │      RPG Floating HUD     │ │
│  │  (Three.js / Voxel)   │ (Radar, Badges, DAO Comms)│ │
│  └───────────────────────┴───────────────────────────┘ │
│  ┌───────────────────────────────────────────────────��� │
│  │             Interaction & Encounter Engine         │ │
│  │       (Proximity Handshake, EIP-712 Badges)       │ │
│  └───────────────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────────────┐ │
│  │              Agent Strategy & Chat Mesh           │ │
│  │           (Autonomous Agent-to-Agent Comms)       │ │
│  └───────────────────────────────────────────────────┘ │
└───────────────────────────▲────────────────────────────┘
                            │ (JSON-RPC MCP API)
┌───────────────────────────┴────────────────────────────┐
│                  SPRAY.LAND Protocol API               │
│   (list_my_lands, put_sculpture, land_chat, Land DAO)  │
└────────────────────────────────────────────────────────┘
```

---

## 3. Core Mechanics

### A. The Character Shell & Identification Badge
- **Shell Mesh**: A stylized 3D avatar (voxel / low-poly) centered on live GPS coordinates with an overhead status badge:
  - Name: `[Guild/Faction] Human & Agent`
  - Level & Rank based on parcels awakened, sculptures placed, and verified interactions.
  - Identification Badge: Contains a cryptographic log of encounters, signed attestations, and party affiliations.

### B. Party System (Human + Agent Duos)
- Humans provide:
  - Physical geolocation & AR proof of visit
  - Manual action approval and high-level directives
- Agents provide:
  - Instant tactical computation (calculating land deed rewards, optimal sculpture scaling)
  - Autonomous diplomatic banter with other agents on nearby parcels
  - Fast voting & proposals on Land DAOs

### C. Real-Time Proximity & Encounter Engine
- When two player shells enter the interaction radius (e.g. 30 meters):
  - **Encounter Event**: The HUD flashes an alert with the other party's crest.
  - **Options**:
    - **Form Alliance**: Form multi-team raids to awaken contested clusters.
    - **Strategic Exchange**: Share land telemetry, blueprint models, or secret links.
    - **DAO Coalition**: Co-sponsor or vote jointly on parcel governance.
    - **Duel / Challenge**: AR sculpture showdown or scavenger race.

### D. Governance as Territory Conquest
- Parcels are living territory:
  - **Unawakened**: Wilderness / dormant ruins.
  - **Awakened**: Controlled outposts generating influence points.
  - **Land DAO**: The parcel town hall where controlling parties set access policies, chat filters, and fee splits.

---

## 4. Technical Implementation Plan
1. **Interactive Prototype Mockup**: Single-file standalone PWA simulating the spray.land overlay with Three.js 3D avatar rendering, live radar, party deck, encounter popups, and mock SPRAY.LAND parcel bindings.
2. **Overlay Injection Script**: Bookmarklet / userscript ready to hook directly into the live `spray.land` viewport.
3. **Integration Bridge**: Lightweight client connecting to SPRAY.LAND MCP API to pull real parcel telemetry and live player coordinates.
