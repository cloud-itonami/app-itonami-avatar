import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSohPersona {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    personaMotto: {
      displayName: 'PersonaMotto';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    personaName: {
      displayName: 'PersonaName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    personaRole: {
      displayName: 'PersonaRole';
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
   * Registers a new Sō persona definition into the ontology, establishing the costumer identity for the avatar compositing pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly personaMotto: ActionParam.PrimitiveType<'string'>;

    readonly personaName: ActionParam.PrimitiveType<'string'>;

    readonly personaRole: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new Sō persona definition into the ontology, establishing the costumer identity for the avatar compositing pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSohPersona.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSohPersona.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new Sō persona definition into the ontology, establishing the costumer identity for the avatar compositing pipeline.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} personaMotto
 * @param {ActionParam.PrimitiveType<"string">} personaName
 * @param {ActionParam.PrimitiveType<"string">} personaRole
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSohPersona extends ActionDefinition<registerSohPersona.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSohPersona';
    description: 'Registers a new Sō persona definition into the ontology, establishing the costumer identity for the avatar compositing pipeline.';
    displayName: 'Register Sō Persona';
    modifiedEntities: {
      SohPersona: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSohPersona.ParamsDefinition;
    rid: 'ri.action.register-soh-persona';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-soh-persona';

    signatures: registerSohPersona.Signatures;
  };
  apiName: 'registerSohPersona';
  type: 'action';
  unsanitizedApiName: 'register-soh-persona';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSohPersona: registerSohPersona = {
  apiName: 'registerSohPersona',
  type: 'action',
  unsanitizedApiName: 'register-soh-persona',
  osdkMetadata: $osdkMetadata,
};
