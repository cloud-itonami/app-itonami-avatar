import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitMurakumoJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetConsumed: {
      displayName: 'BudgetConsumed';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    jobStatus: {
      displayName: 'JobStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leaseExpiry: {
      displayName: 'LeaseExpiry';
      multiplicity: false;
      nullable: false;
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
    retryCount: {
      displayName: 'RetryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Submits a long-running generation job to the durable outer loop for lease/tick/budget-managed execution.
   */
  export interface Params {
    readonly budgetConsumed: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobStatus: ActionParam.PrimitiveType<'string'>;

    readonly leaseExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly retryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly submissionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a long-running generation job to the durable outer loop for lease/tick/budget-managed execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitMurakumoJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitMurakumoJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a long-running generation job to the durable outer loop for lease/tick/budget-managed execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} budgetConsumed
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jobStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} leaseExpiry
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [retryCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitMurakumoJob extends ActionDefinition<submitMurakumoJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitMurakumoJob';
    description: 'Submits a long-running generation job to the durable outer loop for lease/tick/budget-managed execution.';
    displayName: 'Submit Murakumo Job';
    modifiedEntities: {
      MurakumoJob: {
        created: true;
        modified: false;
      };
    };
    parameters: submitMurakumoJob.ParamsDefinition;
    rid: 'ri.action.submit-murakumo-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-murakumo-job';

    signatures: submitMurakumoJob.Signatures;
  };
  apiName: 'submitMurakumoJob';
  type: 'action';
  unsanitizedApiName: 'submit-murakumo-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitMurakumoJob: submitMurakumoJob = {
  apiName: 'submitMurakumoJob',
  type: 'action',
  unsanitizedApiName: 'submit-murakumo-job',
  osdkMetadata: $osdkMetadata,
};
