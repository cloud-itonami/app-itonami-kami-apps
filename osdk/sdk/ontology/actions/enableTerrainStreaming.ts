import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enableTerrainStreaming {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isStreaming: {
      displayName: 'IsStreaming';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lodLevel: {
      displayName: 'LodLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    moduleName: {
      displayName: 'ModuleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tileResolution: {
      displayName: 'TileResolution';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
  };

  /**
   * Activates progressive streaming for a spatial terrain module to support large-scale map rendering.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStreaming?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lodLevel: ActionParam.PrimitiveType<'integer'>;

    readonly moduleName: ActionParam.PrimitiveType<'string'>;

    readonly tileResolution: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates progressive streaming for a spatial terrain module to support large-scale map rendering.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enableTerrainStreaming.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enableTerrainStreaming.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates progressive streaming for a spatial terrain module to support large-scale map rendering.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStreaming]
 * @param {ActionParam.PrimitiveType<"integer">} lodLevel
 * @param {ActionParam.PrimitiveType<"string">} moduleName
 * @param {ActionParam.PrimitiveType<"integer">} tileResolution
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enableTerrainStreaming extends ActionDefinition<enableTerrainStreaming.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enableTerrainStreaming';
    description: 'Activates progressive streaming for a spatial terrain module to support large-scale map rendering.';
    displayName: 'Enable Terrain Streaming';
    modifiedEntities: {
      SpatialTerrainModule: {
        created: true;
        modified: false;
      };
    };
    parameters: enableTerrainStreaming.ParamsDefinition;
    rid: 'ri.action.enable-terrain-streaming';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enable-terrain-streaming';

    signatures: enableTerrainStreaming.Signatures;
  };
  apiName: 'enableTerrainStreaming';
  type: 'action';
  unsanitizedApiName: 'enable-terrain-streaming';
  osdkMetadata: typeof $osdkMetadata;
}

export const enableTerrainStreaming: enableTerrainStreaming = {
  apiName: 'enableTerrainStreaming',
  type: 'action',
  unsanitizedApiName: 'enable-terrain-streaming',
  osdkMetadata: $osdkMetadata,
};
