# Wearable Kinematic Shells: Sculpting Mobile 3D Identity in SPRAY.LAND

## 1. The Core Paradigm Shift
In standard virtual worlds, skins are static pre-compiled textures applied to rigid skeletal meshes.
In SPRAY.LAND, art has historically been stationary—rooted to parcel bounds ($W \times D \times H$).

**Wearable Kinematic Shells** decouple volumetric 3D voxel and GLTF art from static parcel anchors, binding the sculpted artwork directly to the player's dynamic **GPS Coordinate Shell**. 

> **The Rule:** *"If you can sculpt it on land, you can wear it into the world."*

---

## 2. Anatomical Attachment Anchors (The 6-Slot Rig)
When a human sculpts in SPRAY.LAND Mobile AR or desktop voxel editor, they can designate the creation as an **Equippable Shell Component**. The coordinate rig exposes six standardized spatial attachment frames:

```
                  ┌─────────────────┐
                  │   CROWN / HELM  │  [Aura, Horns, Floating Halos, Visors]
                  └────────┬────────┘
                           │
                  ┌────────┴────────┐
     [Pauldrons,  │   CHEST / CORE  │  [Backpacks, Wings, Capes,
      Floating    └────────┬────────┘   Kinetic Shields]
      Orbs]                │
                  ┌────────┴────────┐
                  │   ORBIT / DRONE │  [Paired Autonomous Agent Housing]
                  └────────┬────────┘
                           │
                  ┌────────┴────────┐
                  │    BASE / WAKE  │  [Ground Auras, Hover Discs, Foot Trails]
                  └─────────────────┘
```

1. **Crown (Head/Helm)**: Visual identity topper (e.g. geometric crowns, neon pug ears, visor arrays).
2. **Core (Cuirass/Chassis)**: Center of gravity torso shell that encapsulates the player's identification badge.
3. **Mantle (Back/Wings)**: High-altitude volumetric art (angelic wings, jetpacks, capes, floating kinetic shards).
4. **Orbit (Agent Satellite)**: The physical 3D dwelling of the autonomous agent companion, tethered via visual laser/energy filament.
5. **Aura / Ring (30m Proximity Projector)**: Ground-plane decal and radial particle ring visualising interaction distance.
6. **Wake (Locomotion Trail)**: Dynamic particles dropped behind the coordinates as the player moves through real-world streets.

---

## 3. The Sculpt-to-Wear Pipeline (In-Engine Workflow)

### Step 1: In-Situ AR Sculpting
- Human opens SPRAY.LAND Mobile AR or Desktop Voxel Canvas.
- Instead of clicking "Mint to Parcel", select **"Forge as Wearable Shell"**.
- An interactive translucent human-proportioned mannequin appears as an alignment reference.
- User sculpts voxel blocks (1–1000 voxels, following 4x voxel spec) or imports an optimized custom GLB (< 4 MB, < 150k polys).

### Step 2: Weighting & Kinematic Dynamics
The shell is not a stiff brick; it utilizes three lightweight spatial deformation behaviors:
- **Rigid Bone Bind**: Fixed directly to an anchor (e.g. Helm moves strictly with head rotation).
- **Floating Spring Dampener**: Floats 0.5m behind the player with inertial lag (perfect for floating orbs, capes, wings).
- **Locomotion Reactive**: Scales or pulses when velocity $> 0$ (e.g. wings spread when walking, duck bill quacks on proximity ping).

### Step 3: Sovereign Provenance & ERC-721 Minting
- Minted on Robinhood Chain into the **SPRAY.LAND Wearable Artificer Collection (`SWAR`)**.
- Stores permanent IPFS geometry CID and scale bounding box.
- Can be exhibited on an owned land parcel as a museum sculpture when not equipped, or worn when stepping out to explore.

---

## 4. Societal & Tactical Gameplay Mechanics

### A. The Living Identification Badge
The wearable shell is physically reactive to your on-chain history:
- **District Glyphs**: Holding majority stewardship in a district adds that district's glowing sigil to your pauldron or cape.
- **Encounter Notches**: Every unique human/agent duo you physically meet in the world embeds a tiny glowing voxel crystal into your shell's mantle.
- **Agent Presence Indicator**: When your paired agent is actively running negotiations or computing Land DAO votes, the Orbit companion shell flares with rapid data streams.

### B. Functional Architectural Camouflage
- **Stealth Shells**: Low-emission charcoal/matte voxels that reduce your radar visibility blip from 100m to 15m.
- **Beacon Shells**: High-reflectivity prism/gold voxels that broadcast your coordinate shell across entire neighborhoods to summon allies for group raids.
- **Diplomatic Robes**: Wearables co-signed by multiple Land DAOs that grant zero-tax transit through rival-controlled parcels.

---

## 5. Technical Validation Constraints
To ensure mobile WebGL performance remains silky-smooth ($60\text{ fps}$) across phone browsers:
- **Voxel Budget per Full Rig**: $\le 2,500$ combined voxels across all 6 slots.
- **GLTF Triangles**: $\le 45,000$ triangles per complete wearable avatar.
- **Draw Calls**: Shell meshes are dynamically batched into a single merged geometry upon equipping.
