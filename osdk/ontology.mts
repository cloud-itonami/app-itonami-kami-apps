import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKamiAppCrate = defineObject({
  apiName: "KamiAppCrate",
  displayName: "Kami App Crate",
  pluralDisplayName: "Kami App Crates",
  description: "A Rust WASM crate within the kami-apps workspace that serves as a product front-end consuming the Kami Engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crateName: str(),
    workspaceVersion: str(),
    edition: str(),
    license: str(),
    isActive: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentSurface = defineObject({
  apiName: "DeploymentSurface",
  displayName: "Deployment Surface",
  pluralDisplayName: "Deployment Surfaces",
  description: "A hosted service endpoint (historical *.etzhayyim.com identity) where a Kami App Crate is deployed and served.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceIdentity: str(),
    provisionedAt: ts(),
    isDecommissioned: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineDependency = defineObject({
  apiName: "EngineDependency",
  displayName: "Engine Dependency",
  pluralDisplayName: "Engine Dependencys",
  description: "An external or internal crate dependency consumed by a Kami App Crate, tracked for version alignment with the kami-engine workspace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dependencyName: str(),
    versionConstraint: str(),
    isWorkspaceMirrored: bool(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderingPipeline = defineObject({
  apiName: "RenderingPipeline",
  displayName: "Rendering Pipeline",
  pluralDisplayName: "Rendering Pipelines",
  description: "A tiered rendering pipeline configuration governing how a Kami App Crate renders its WASM front-end.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineTier: str(),
    isPromoted: bool(),
    frameBudgetMs: dbl(),
    promotedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpatialTerrainModule = defineObject({
  apiName: "SpatialTerrainModule",
  displayName: "Spatial Terrain Module",
  pluralDisplayName: "Spatial Terrain Modules",
  description: "A sub-module within kami-app-maps3d responsible for a specific spatial rendering concern (buildings, vegetation, gsplat, mesh tiles).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    streamingEnabled: bool(),
    tileResolution: int(),
    lastStreamingToggle: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaTimelineSheet = defineObject({
  apiName: "AnimekaTimelineSheet",
  displayName: "Animeka Timeline Sheet",
  pluralDisplayName: "Animeka Timeline Sheets",
  description: "An X-sheet and onion-skin timeline editing surface used by kami-app-animeka-timeline for animation keyframe authoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sheetName: str(),
    frameCount: int(),
    isLocked: bool(),
    onionSkinEnabled: bool(),
    lockedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeployedOnSurface = defineLink({
  apiName: "deployedOnSurface",
  one: {
    object: objKamiAppCrate,
    metadata: {
      apiName: "deployedSurfaces",
      displayName: "deployedSurfaces",
      pluralDisplayName: "deployedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentSurface,
    metadata: {
      apiName: "deployedCrates",
      displayName: "deployedCrates",
      pluralDisplayName: "deployedCrates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsumesDependency = defineLink({
  apiName: "consumesDependency",
  one: {
    object: objKamiAppCrate,
    metadata: {
      apiName: "consumedDependencies",
      displayName: "consumedDependencies",
      pluralDisplayName: "consumedDependencies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineDependency,
    metadata: {
      apiName: "consumingCrates",
      displayName: "consumingCrates",
      pluralDisplayName: "consumingCrates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnsRenderingPipeline = defineLink({
  apiName: "ownsRenderingPipeline",
  one: {
    object: objKamiAppCrate,
    metadata: {
      apiName: "renderingPipelines",
      displayName: "renderingPipelines",
      pluralDisplayName: "renderingPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderingPipeline,
    metadata: {
      apiName: "owningCrate",
      displayName: "owningCrate",
      pluralDisplayName: "owningCrate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsTerrainModule = defineLink({
  apiName: "containsTerrainModule",
  one: {
    object: objKamiAppCrate,
    metadata: {
      apiName: "terrainModules",
      displayName: "terrainModules",
      pluralDisplayName: "terrainModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpatialTerrainModule,
    metadata: {
      apiName: "containingCrate",
      displayName: "containingCrate",
      pluralDisplayName: "containingCrate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthoredOnSheet = defineLink({
  apiName: "authoredOnSheet",
  one: {
    object: objKamiAppCrate,
    metadata: {
      apiName: "timelineSheets",
      displayName: "timelineSheets",
      pluralDisplayName: "timelineSheets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaTimelineSheet,
    metadata: {
      apiName: "authoringCrate",
      displayName: "authoringCrate",
      pluralDisplayName: "authoringCrate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiAppsOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiAppsOntologyGovernedRecords",
      displayName: "kamiAppsOntologyGovernedRecords",
      pluralDisplayName: "kamiAppsOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiAppCrate,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kamiAppsOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiAppsOntologyDomainItems",
      displayName: "kamiAppsOntologyDomainItems",
      pluralDisplayName: "kamiAppsOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiAppCrate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterNewAppCrate = defineCreateObjectAction({
  objectType: objKamiAppCrate,
  apiName: "register-new-app-crate",
  displayName: "Register New App Crate",
  description: "Registers a new WASM product app crate into the kami-apps workspace ontology, validating edition and license fields.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crateName: reqStr(),
    workspaceVersion: reqStr(),
    edition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateDeploymentSurface = defineCreateObjectAction({
  objectType: objDeploymentSurface,
  apiName: "deprecate-deployment-surface",
  displayName: "Deprecate Deployment Surface",
  description: "Marks a deployment surface as decommissioned and revokes its egress permission per ADR-2608130100.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceIdentity: reqStr(),
    provisionedAt: reqTs(),
    isDecommissioned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteRenderingPipelineTier = defineCreateObjectAction({
  objectType: objRenderingPipeline,
  apiName: "promote-rendering-pipeline-tier",
  displayName: "Promote Rendering Pipeline Tier",
  description: "Advances a rendering pipeline to the next production tier, recording the promotion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineTier: reqStr(),
    isPromoted: reqBool(),
    frameBudgetMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableTerrainStreaming = defineCreateObjectAction({
  objectType: objSpatialTerrainModule,
  apiName: "enable-terrain-streaming",
  displayName: "Enable Terrain Streaming",
  description: "Activates terrain streaming for a spatial terrain module within kami-app-maps3d.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    streamingEnabled: reqBool(),
    tileResolution: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLockAnimekaTimelineSheet = defineCreateObjectAction({
  objectType: objAnimekaTimelineSheet,
  apiName: "lock-animeka-timeline-sheet",
  displayName: "Lock Animeka Timeline Sheet",
  description: "Locks an X-sheet timeline against further edits, preventing onion-skin modifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sheetName: reqStr(),
    frameCount: reqInt(),
    isLocked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateEngineDependencyVersion = defineCreateObjectAction({
  objectType: objEngineDependency,
  apiName: "update-engine-dependency-version",
  displayName: "Update Engine Dependency Version",
  description: "Bumps the version constraint of an engine dependency to align with the kami-engine workspace.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dependencyName: reqStr(),
    versionConstraint: reqStr(),
    isWorkspaceMirrored: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
