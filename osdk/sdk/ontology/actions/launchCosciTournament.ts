import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace launchCosciTournament {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    candidateCount: {
      displayName: 'CandidateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    roundNumber: {
      displayName: 'RoundNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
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
    winnerEntityId: {
      displayName: 'WinnerEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a new tournament round to evaluate and rank VRM asset candidates for optimal outfit compositing.
   */
  export interface Params {
    readonly candidateCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly roundNumber: ActionParam.PrimitiveType<'integer'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly winnerEntityId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new tournament round to evaluate and rank VRM asset candidates for optimal outfit compositing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: launchCosciTournament.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<launchCosciTournament.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new tournament round to evaluate and rank VRM asset candidates for optimal outfit compositing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} candidateCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"integer">} roundNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} winnerEntityId
 */
export interface launchCosciTournament extends ActionDefinition<launchCosciTournament.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'launchCosciTournament';
    description: 'Initiates a new tournament round to evaluate and rank VRM asset candidates for optimal outfit compositing.';
    displayName: 'Launch Co-Scientist Tournament';
    modifiedEntities: {
      CosciTournament: {
        created: true;
        modified: false;
      };
    };
    parameters: launchCosciTournament.ParamsDefinition;
    rid: 'ri.action.launch-cosci-tournament';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'launch-cosci-tournament';

    signatures: launchCosciTournament.Signatures;
  };
  apiName: 'launchCosciTournament';
  type: 'action';
  unsanitizedApiName: 'launch-cosci-tournament';
  osdkMetadata: typeof $osdkMetadata;
}

export const launchCosciTournament: launchCosciTournament = {
  apiName: 'launchCosciTournament',
  type: 'action',
  unsanitizedApiName: 'launch-cosci-tournament',
  osdkMetadata: $osdkMetadata,
};
