import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealGovernorVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetRemaining: {
      displayName: 'BudgetRemaining';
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Finalizes and seals a governance decision, making it immutable within the containment pattern.
   */
  export interface Params {
    readonly budgetRemaining: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and seals a governance decision, making it immutable within the containment pattern.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealGovernorVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealGovernorVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and seals a governance decision, making it immutable within the containment pattern.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} budgetRemaining
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorVerdict
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} violationCount
 */
export interface sealGovernorVerdict extends ActionDefinition<sealGovernorVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealGovernorVerdict';
    description: 'Finalizes and seals a governance decision, making it immutable within the containment pattern.';
    displayName: 'Seal Governor Verdict';
    modifiedEntities: {
      AssetGovernorRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: sealGovernorVerdict.ParamsDefinition;
    rid: 'ri.action.seal-governor-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-governor-verdict';

    signatures: sealGovernorVerdict.Signatures;
  };
  apiName: 'sealGovernorVerdict';
  type: 'action';
  unsanitizedApiName: 'seal-governor-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealGovernorVerdict: sealGovernorVerdict = {
  apiName: 'sealGovernorVerdict',
  type: 'action',
  unsanitizedApiName: 'seal-governor-verdict',
  osdkMetadata: $osdkMetadata,
};
