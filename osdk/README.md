<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kami-apps — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kami-apps-v1`
- **Display Name**: Kami Engine Product Apps Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiAppsOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiAppsOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KamiAppCrate` (PK: `entityId`) — A Rust WASM crate within the kami-apps workspace that serves as a product front-end consuming the Kami Engine.
- `DeploymentSurface` (PK: `entityId`) — A hosted service endpoint (historical *.etzhayyim.com identity) where a Kami App Crate is deployed and served.
- `EngineDependency` (PK: `entityId`) — An external or internal crate dependency consumed by a Kami App Crate, tracked for version alignment with the kami-engine workspace.
- `RenderingPipeline` (PK: `entityId`) — A tiered rendering pipeline configuration governing how a Kami App Crate renders its WASM front-end.
- `SpatialTerrainModule` (PK: `entityId`) — A sub-module within kami-app-maps3d responsible for a specific spatial rendering concern (buildings, vegetation, gsplat, mesh tiles).
- `AnimekaTimelineSheet` (PK: `entityId`) — An X-sheet and onion-skin timeline editing surface used by kami-app-animeka-timeline for animation keyframe authoring.
