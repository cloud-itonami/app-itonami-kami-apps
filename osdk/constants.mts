export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kami-apps" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kami-apps-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamiappsontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKamiApps" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Engine Product Apps Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the kami-apps monorepo tracking WASM product app crates, their deployment surfaces, engine dependencies, rendering pipelines, and spatial terrain modules." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kamiAppsOntologyToRepositoryAnchor",
    "fromObject": "KamiAppCrate",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kamiAppsOntologyToCanonicalParent",
    "fromObject": "KamiAppCrate",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-apps-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KamiAppCrate": "entityId",
  "DeploymentSurface": "entityId",
  "EngineDependency": "entityId",
  "RenderingPipeline": "entityId",
  "SpatialTerrainModule": "entityId",
  "AnimekaTimelineSheet": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-app-crate": {
    "objectType": "KamiAppCrate",
    "primaryKey": "entityId"
  },
  "deprecate-deployment-surface": {
    "objectType": "DeploymentSurface",
    "primaryKey": "entityId"
  },
  "promote-rendering-pipeline-tier": {
    "objectType": "RenderingPipeline",
    "primaryKey": "entityId"
  },
  "enable-terrain-streaming": {
    "objectType": "SpatialTerrainModule",
    "primaryKey": "entityId"
  },
  "lock-animeka-timeline-sheet": {
    "objectType": "AnimekaTimelineSheet",
    "primaryKey": "entityId"
  },
  "update-engine-dependency-version": {
    "objectType": "EngineDependency",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
