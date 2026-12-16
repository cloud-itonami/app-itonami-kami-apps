import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace lockAnimekaTimelineSheet {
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
    frameCount: {
      displayName: 'FrameCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lockedAt: {
      displayName: 'LockedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    onionSkinEnabled: {
      displayName: 'OnionSkinEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    sheetName: {
      displayName: 'SheetName';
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
  };

  /**
   * Locks an X-sheet timeline against further edits, preventing onion-skin modifications.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked: ActionParam.PrimitiveType<'boolean'>;

    readonly lockedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly onionSkinEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sheetName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Locks an X-sheet timeline against further edits, preventing onion-skin modifications.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: lockAnimekaTimelineSheet.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<lockAnimekaTimelineSheet.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Locks an X-sheet timeline against further edits, preventing onion-skin modifications.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} frameCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isLocked
 * @param {ActionParam.PrimitiveType<"timestamp">} [lockedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [onionSkinEnabled]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sheetName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface lockAnimekaTimelineSheet extends ActionDefinition<lockAnimekaTimelineSheet.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'lockAnimekaTimelineSheet';
    description: 'Locks an X-sheet timeline against further edits, preventing onion-skin modifications.';
    displayName: 'Lock Animeka Timeline Sheet';
    modifiedEntities: {
      AnimekaTimelineSheet: {
        created: true;
        modified: false;
      };
    };
    parameters: lockAnimekaTimelineSheet.ParamsDefinition;
    rid: 'ri.action.lock-animeka-timeline-sheet';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'lock-animeka-timeline-sheet';

    signatures: lockAnimekaTimelineSheet.Signatures;
  };
  apiName: 'lockAnimekaTimelineSheet';
  type: 'action';
  unsanitizedApiName: 'lock-animeka-timeline-sheet';
  osdkMetadata: typeof $osdkMetadata;
}

export const lockAnimekaTimelineSheet: lockAnimekaTimelineSheet = {
  apiName: 'lockAnimekaTimelineSheet',
  type: 'action',
  unsanitizedApiName: 'lock-animeka-timeline-sheet',
  osdkMetadata: $osdkMetadata,
};
