import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateEngineDependencyVersion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dependencyName: {
      displayName: 'DependencyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isWorkspaceMirrored: {
      displayName: 'IsWorkspaceMirrored';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    versionConstraint: {
      displayName: 'VersionConstraint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Bumps the version constraint of an engine dependency to align with the kami-engine workspace.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dependencyName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWorkspaceMirrored: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionConstraint: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Bumps the version constraint of an engine dependency to align with the kami-engine workspace.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateEngineDependencyVersion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateEngineDependencyVersion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Bumps the version constraint of an engine dependency to align with the kami-engine workspace.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dependencyName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isWorkspaceMirrored
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} versionConstraint
 */
export interface updateEngineDependencyVersion extends ActionDefinition<updateEngineDependencyVersion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateEngineDependencyVersion';
    description: 'Bumps the version constraint of an engine dependency to align with the kami-engine workspace.';
    displayName: 'Update Engine Dependency Version';
    modifiedEntities: {
      EngineDependency: {
        created: true;
        modified: false;
      };
    };
    parameters: updateEngineDependencyVersion.ParamsDefinition;
    rid: 'ri.action.update-engine-dependency-version';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-engine-dependency-version';

    signatures: updateEngineDependencyVersion.Signatures;
  };
  apiName: 'updateEngineDependencyVersion';
  type: 'action';
  unsanitizedApiName: 'update-engine-dependency-version';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateEngineDependencyVersion: updateEngineDependencyVersion = {
  apiName: 'updateEngineDependencyVersion',
  type: 'action',
  unsanitizedApiName: 'update-engine-dependency-version',
  osdkMetadata: $osdkMetadata,
};
