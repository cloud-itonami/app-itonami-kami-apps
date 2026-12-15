export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kami-apps" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kami-apps-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamiappsproduct" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKamiApps" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Apps Product Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Kami Engine reference product apps (BIM, CAD, Live, Maps3D, Animeka Timeline) and their deployment surfaces, engine dependencies, and rendering pipelines." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-apps-product-osdk/1" as const;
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
  "AnimekaTimelineSheet": "entityId",
  "SpatialTerrainModule": "entityId"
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
  "update-engine-dependency-version": {
    "objectType": "EngineDependency",
    "primaryKey": "entityId"
  },
  "promote-rendering-pipeline-tier": {
    "objectType": "RenderingPipeline",
    "primaryKey": "entityId"
  },
  "lock-animeka-timeline-sheet": {
    "objectType": "AnimekaTimelineSheet",
    "primaryKey": "entityId"
  },
  "enable-terrain-streaming": {
    "objectType": "SpatialTerrainModule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
