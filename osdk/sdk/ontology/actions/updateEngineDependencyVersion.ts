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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dependencyLevel: {
      displayName: 'DependencyLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Updates the version constraint or path for a Kami Engine crate dependency.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dependencyLevel: ActionParam.PrimitiveType<'string'>;

    readonly dependencyName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionConstraint: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the version constraint or path for a Kami Engine crate dependency.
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
 * Updates the version constraint or path for a Kami Engine crate dependency.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dependencyLevel
 * @param {ActionParam.PrimitiveType<"string">} dependencyName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} versionConstraint
 */
export interface updateEngineDependencyVersion extends ActionDefinition<updateEngineDependencyVersion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateEngineDependencyVersion';
    description: 'Updates the version constraint or path for a Kami Engine crate dependency.';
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
