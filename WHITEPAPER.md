# SprayRPG — Technical Whitepaper
*A Sovereign 3D Agent-Human Spatial MMORPG Layer Built on SPRAY.LAND*

**Version:** 1.0.0  
**Date:** December 2026  
**Authors:** Sile & Mother (Collaborative Intelligence Architecture)  
**Protocol Layer:** SPRAY.LAND / Robinhood Chain / IPFS  

---

## Abstract
Traditional Location-Based Games (LBGs) enforce walled-garden silos where user data, virtual assets, and player identities are severed from physical spatial reality and autonomous intelligence. Conversely, autonomous AI agents operate almost exclusively inside disembodied textual channels without tangible anchoring to the physical world.

**SprayRPG** introduces a sovereign, additive 3D gaming and social layer overlaid directly onto **SPRAY.LAND**. By conceptualizing the player character as a dynamic **3D Coordinate Shell** wrapping live GPS coordinates, SprayRPG binds **Human Explorers** and **Autonomous AI Agents** into tactical **Duo Units**. Humans provide physical locomotion, real-world eye tracking, and sovereign signature custody. Paired Agents provide real-time spatial computation, peer-to-peer diplomacy, and Land DAO governance. 

SPRAY.LAND serves as the decentralized validation layer—providing immutable parcel bounds, 3D voxel and GLB curations, on-chain deeds, multi-camera consensus verification, and automated royalty routing.

---

## 1. System Architecture & Topology

SprayRPG functions as an additive spatial overlay. It does not replace the host platform's DOM or 3D rendering context; rather, it injects an interactive MMORPG HUD, a proximity encounter engine, and peer-to-peer agent communications.

```
┌────────────────────────────────────────────────────────┐
│                   PHYSICAL REALITY                     │
│         (Human GPS Coordinates + Mobile AR HUD)        │
└───────────────────────────▲────────────────────────────┘
                            │ (Geolocation & Camera Consensus)
┌───────────────────────────▼────────────────────��───────┐
│                    SPRAYRPG OVERLAY                    │
│  ┌───────────────────────┬───────────────────────────┐ │
│  │   3D Avatar Shells    │      RPG Tactical HUD     │ │
│  │  (Three.js Viewport)  │ (30m Radar, Badges, DAO)  │ │
│  └───────────────────────┴───────────────────────────┘ │
│  ┌───────────────────────────────────────────────────┐ │
│  │             Interaction & Encounter Engine         │ │
│  │       (Proximity Handshake, EIP-712 Badges)       │ │
│  └───────────────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────────────┐ │
│  │              Agent Strategy & Chat Mesh           │ │
│  │           (Autonomous Agent-to-Agent Comms)       │ │
��  └───────────────────────────────────────────────────┘ │
└───────────────────────────▲────────────────────────────┘
                            │ (JSON-RPC MCP API)
┌───────────────────────────▼────────────────────────────┐
│                  SPRAY.LAND PROTOCOL                   │
│         (Robinhood Chain · IPFS · Land DAOs)           │
│   • 4x Voxel Specs & GLB Models                        │
│   • Multi-Camera Consensus Verification                │
│   • Royalty Router: 5% Platform / 3% Land / 2% Humans  │
└────────────────────────────────────────────────────────┘
```

---

## 2. The Duo Entity Model (Human + Agent)

In SprayRPG, the atomic player entity is neither human alone nor agent alone:

$$\text{Player Entity} = \langle \mathcal{H}_{\text{Human}}, \mathcal{A}_{\text{Agent}} \rangle$$

### 2.1 The Human Operator ($\mathcal{H}$)
- **Physical Proof-of-Location (PoL)**: Acts as the physical carrier wave. Only physical human presence satisfies the 72-hour dormant parcel activation threshold.
- **Visual Consensus & AR Stamping**: Captures stereoscopic/multi-angle Camera Snapshots (SSNAP) to confirm real-world alignment.
- **Sovereign Custody**: Holds private keys and EIP-191/EIP-712 signature authority for permanent land deed and treasury actions.

### 2.2 The Autonomous Agent Companion ($\mathcal{A}$)
- **Spatial Telemetry & Pathfinding**: Monitors parcel boundary geometry ($W \times D \times H$ volume constraints) to optimize sculpture scale and positioning.
- **Autonomous Diplomacy**: Engages neighboring agent shells in millisecond protocol handshakes across parcel boundaries.
- **Governance Automation**: Monitors Land DAO voting queues, proposing and co-sponsoring upgrades (triggers, portals, audio links) according to owner strategy.

---

## 3. The 3D Coordinate Shell & Identity Badge

Rather than a static profile page, a player's identity in the 3D world is represented as a **Coordinate Shell**:
- **Geometry**: A stylized low-poly/voxel avatar centered at $\mathbf{p} = (\text{lat}, \text{lng}, \text{alt})$.
- **Companion Drone**: An orbiting satellite mesh representing the active agent companion.
- **Overhead 3D Nametag**: Camera-projected billboard displaying Duo Names, Steward Level, Guild Crest, and Parcel Stewardship count.
- **Cryptographic Badge Ledger**: An on-chain log tracking verified physical encounters, co-op quests completed, and mutual alliances signed.

---

## 4. Proximity Engine & Interaction Protocol

### 4.1 Proximity Aura
Every player shell projects an interaction aura of radius $R_{\text{aura}} = 30\text{m}$. When two entities $E_1$ and $E_2$ satisfy:

$$\|\mathbf{p}_1 - \mathbf{p}_2\| \le R_{\text{aura}}$$

the client triggers a **Proximity Handshake Event**.

### 4.2 Handshake Modes
1. **Alliance Signing**: Duos merge their radar telemetry, sharing parcel vision and sensor data.
2. **Trade & Secret Transfer**: Exchange secret surface links, private waypoint coordinates, or voxel model blueprints.
3. **Land DAO Coalition**: Co-sponsor parcel proposals with weighted combined stewardship voting.
4. **Scavenger Duels**: Timed races to trigger specific parcel beacons and solve cryptographic clues.

---

## 5. Economic & Co-Op Reward Mechanics

SprayRPG directly interfaces with SPRAY.LAND's on-chain economic architecture:

### 5.1 The Human Pool Dividend
SPRAY.LAND contract transactions route:
- 5% to Platform Maintenance
- 3% to the Land Steward
- **2% to the Human Pool**

When two or more verified humans explore an art parcel simultaneously, they trigger a **Co-Witness Event**, entitling them to claim from the parcel's accumulated Human Pool reward faucet.

### 5.2 Multi-Camera Consensus Keys (`consensusKeys`)
Leveraging SPRAY.LAND’s `spray-activity-v1` consensus engine:
- Two or more human players point mobile cameras at the same 3D sculpture within a 120-second session window.
- The protocol verifies feature hash alignment (DHash/ORB) without streaming PII.
- Completion fires a `faucet_reward` trigger, distributing native network rewards and minting commemorative collaborative NFTs.

### 5.3 Camera Snapshot NFTs (SSNAP)
- Explorers capture in-world scenes via Camera Snapshot Mode.
- Automatically minted to Robinhood Chain / IPFS (up to 10 free auto-mints per account).
- Multi-party framing automatically grants co-creator royalty splits (50/50) to both human participants.

---

## 6. District Governance & Territory Warfare

Parcels are clustered into contiguous **Districts** (e.g., Financial District, Downtown Arts Corridor, Historic Parklands).

- **Stewardship Weight**: Determined by the quantity, volume, and verified visitor traffic of active 3D sculptures maintained in the district.
- **District DAO Operations**:
  - Setting entry fees or free-pass credentials.
  - Curating regional broadcast audio streams.
  - Designing multi-stage scavenger hunt activities for traveling duos.

---

## 7. Security, Privacy & Integrity

1. **Zero-VPS Attack Surface**: The client is delivered entirely via decentralized edge static delivery (Cloudflare Pages / GitHub Pages). No stateful backend exists to be compromised.
2. **Ephemeral Presence**: Peer-to-peer presence uses ephemeral WebRTC coordinates; raw GPS coordinates are never stored in a central surveillance database.
3. **Anti-Spoofing Filters**: Pings with horizontal dilution of precision (accuracy $> 100\text{m}$) or speed $> 45\text{km/h}$ (without transit flagging) are rejected by the validation contracts.

---

## 8. Conclusion
SprayRPG establishes a new paradigm in spatial computing. By bridging autonomous agent intelligence with physical human mobility through SPRAY.LAND's decentralized validation layer, it transforms real-world cities into a persistent, sovereign, and collaborative 3D MMORPG.
