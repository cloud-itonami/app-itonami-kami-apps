import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kami-apps under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKamiAppCrate = defineObject({
  apiName: "KamiAppCrate",
  displayName: "Kami App Crate",
  pluralDisplayName: "Kami App Crates",
  description: "A Rust crate within the kami-apps workspace that serves as a WASM front-end consuming the Kami Engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crateName: str(),
    workspacePath: str(),
    purpose: str(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentSurface = defineObject({
  apiName: "DeploymentSurface",
  displayName: "Deployment Surface",
  pluralDisplayName: "Deployment Surfaces",
  description: "A historical or current service identity (domain) where a Kami App is deployed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceIdentity: str(),
    status: str(),
    deploymentDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineDependency = defineObject({
  apiName: "EngineDependency",
  displayName: "Engine Dependency",
  pluralDisplayName: "Engine Dependencys",
  description: "A Kami Engine crate or module that a product app depends on via path dependency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dependencyName: str(),
    dependencyLevel: str(),
    versionConstraint: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderingPipeline = defineObject({
  apiName: "RenderingPipeline",
  displayName: "Rendering Pipeline",
  pluralDisplayName: "Rendering Pipelines",
  description: "A specific rendering technique or pipeline used within a Kami App (e.g., gsplat, mesh tiles, onion skin).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    techniqueCategory: str(),
    performanceTier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaTimelineSheet = defineObject({
  apiName: "AnimekaTimelineSheet",
  displayName: "Animeka Timeline Sheet",
  pluralDisplayName: "Animeka Timeline Sheets",
  description: "An X-sheet or onion-skin timeline artifact used in the animeka-timeline editor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sheetType: str(),
    frameCount: int(),
    editorState: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpatialTerrainModule = defineObject({
  apiName: "SpatialTerrainModule",
  displayName: "Spatial Terrain Module",
  pluralDisplayName: "Spatial Terrain Modules",
  description: "A terrain or spatial data module used by maps3d for building, vegetation, and mesh tile generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    tileResolution: int(),
    lodLevel: int(),
    isStreaming: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAppCrateDeployedOnSurface = defineLink({
  apiName: "appCrateDeployedOnSurface",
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
      apiName: "hostedApps",
      displayName: "hostedApps",
      pluralDisplayName: "hostedApps",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppCrateDependsOnEngine = defineLink({
  apiName: "appCrateDependsOnEngine",
  one: {
    object: objKamiAppCrate,
    metadata: {
      apiName: "engineDependencies",
      displayName: "engineDependencies",
      pluralDisplayName: "engineDependencies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineDependency,
    metadata: {
      apiName: "dependentApps",
      displayName: "dependentApps",
      pluralDisplayName: "dependentApps",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppCrateUsesPipeline = defineLink({
  apiName: "appCrateUsesPipeline",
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
      apiName: "usedByApps",
      displayName: "usedByApps",
      pluralDisplayName: "usedByApps",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnimekaSheetBelongsToApp = defineLink({
  apiName: "animekaSheetBelongsToApp",
  one: {
    object: objAnimekaTimelineSheet,
    metadata: {
      apiName: "timelineSheets",
      displayName: "timelineSheets",
      pluralDisplayName: "timelineSheets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiAppCrate,
    metadata: {
      apiName: "parentApp",
      displayName: "parentApp",
      pluralDisplayName: "parentApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTerrainModuleFeedsPipeline = defineLink({
  apiName: "terrainModuleFeedsPipeline",
  one: {
    object: objSpatialTerrainModule,
    metadata: {
      apiName: "feedingPipelines",
      displayName: "feedingPipelines",
      pluralDisplayName: "feedingPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderingPipeline,
    metadata: {
      apiName: "sourceModules",
      displayName: "sourceModules",
      pluralDisplayName: "sourceModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewAppCrate = defineCreateObjectAction({
  objectType: objKamiAppCrate,
  apiName: "register-new-app-crate",
  displayName: "Register New App Crate",
  description: "Registers a new Rust crate within the kami-apps workspace as a tracked product app.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crateName: reqStr(),
    workspacePath: reqStr(),
    purpose: reqStr(),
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
  description: "Marks a service identity as deprecated while preserving compatibility metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceIdentity: reqStr(),
    status: reqStr(),
    deploymentDate: reqTs(),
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
  description: "Updates the version constraint or path for a Kami Engine crate dependency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dependencyName: reqStr(),
    dependencyLevel: reqStr(),
    versionConstraint: reqStr(),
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
  description: "Elevates the performance classification of a rendering pipeline after optimization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    techniqueCategory: reqStr(),
    performanceTier: reqStr(),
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
  description: "Transitions an X-sheet or onion-skin timeline from review state to locked for final delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sheetType: reqStr(),
    frameCount: reqInt(),
    editorState: reqStr(),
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
  description: "Activates progressive streaming for a spatial terrain module to support large-scale map rendering.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    tileResolution: reqInt(),
    lodLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
