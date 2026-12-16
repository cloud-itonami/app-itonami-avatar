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
    launchTimestamp: {
      displayName: 'LaunchTimestamp';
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
    scoringThreshold: {
      displayName: 'ScoringThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sealedFlag: {
      displayName: 'SealedFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    tournamentRound: {
      displayName: 'TournamentRound';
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
   * Launches a new tournament round with sealed intelligence candidates competing for optimal compositing decisions.
   */
  export interface Params {
    readonly candidateCount: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly launchTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scoringThreshold: ActionParam.PrimitiveType<'double'>;

    readonly sealedFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly tournamentRound: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Launches a new tournament round with sealed intelligence candidates competing for optimal compositing decisions.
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
 * Launches a new tournament round with sealed intelligence candidates competing for optimal compositing decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} candidateCount
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [launchTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} scoringThreshold
 * @param {ActionParam.PrimitiveType<"boolean">} [sealedFlag]
 * @param {ActionParam.PrimitiveType<"integer">} tournamentRound
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface launchCosciTournament extends ActionDefinition<launchCosciTournament.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'launchCosciTournament';
    description: 'Launches a new tournament round with sealed intelligence candidates competing for optimal compositing decisions.';
    displayName: 'Launch Co-scientist Tournament';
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
