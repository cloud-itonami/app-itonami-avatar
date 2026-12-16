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
    assetVersion: {
      displayName: 'AssetVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blendShapeCount: {
      displayName: 'BlendShapeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestionTimestamp: {
      displayName: 'IngestionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    meshTriangleCount: {
      displayName: 'MeshTriangleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
  };

  /**
   * Ingests a VRM-format avatar asset into the pipeline, computing its validation digest and setting initial egress posture.
   */
  export interface Params {
    readonly assetVersion: ActionParam.PrimitiveType<'string'>;

    readonly blendShapeCount: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly meshTriangleCount: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a VRM-format avatar asset into the pipeline, computing its validation digest and setting initial egress posture.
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
 * Ingests a VRM-format avatar asset into the pipeline, computing its validation digest and setting initial egress posture.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetVersion
 * @param {ActionParam.PrimitiveType<"integer">} blendShapeCount
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestionTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} meshTriangleCount
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestVrmAsset extends ActionDefinition<ingestVrmAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestVrmAsset';
    description: 'Ingests a VRM-format avatar asset into the pipeline, computing its validation digest and setting initial egress posture.';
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
