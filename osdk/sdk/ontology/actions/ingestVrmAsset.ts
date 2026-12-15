import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestVrmAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetModality: {
      displayName: 'AssetModality';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compositeScore: {
      displayName: 'CompositeScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isComposited: {
      displayName: 'IsComposited';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceActor: {
      displayName: 'SourceActor';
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
   * Imports a VRM asset from a sibling actor (illustration, sculpt, rig, motion, audio, or voice) into the compositing pipeline.
   */
  export interface Params {
    readonly assetModality: ActionParam.PrimitiveType<'string'>;

    readonly compositeScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComposited?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceActor: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Imports a VRM asset from a sibling actor (illustration, sculpt, rig, motion, audio, or voice) into the compositing pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestVrmAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestVrmAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Imports a VRM asset from a sibling actor (illustration, sculpt, rig, motion, audio, or voice) into the compositing pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetModality
 * @param {ActionParam.PrimitiveType<"double">} compositeScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComposited]
 * @param {ActionParam.PrimitiveType<"string">} sourceActor
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestVrmAsset extends ActionDefinition<ingestVrmAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestVrmAsset';
    description: 'Imports a VRM asset from a sibling actor (illustration, sculpt, rig, motion, audio, or voice) into the compositing pipeline.';
    displayName: 'Ingest VRM Asset';
    modifiedEntities: {
      VrmAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestVrmAsset.ParamsDefinition;
    rid: 'ri.action.ingest-vrm-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-vrm-asset';

    signatures: ingestVrmAsset.Signatures;
  };
  apiName: 'ingestVrmAsset';
  type: 'action';
  unsanitizedApiName: 'ingest-vrm-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestVrmAsset: ingestVrmAsset = {
  apiName: 'ingestVrmAsset',
  type: 'action',
  unsanitizedApiName: 'ingest-vrm-asset',
  osdkMetadata: $osdkMetadata,
};
