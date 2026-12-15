import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-avatar under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSohPersona = defineObject({
  apiName: "SohPersona",
  displayName: "Sō Persona",
  pluralDisplayName: "Sō Personas",
  description: "The persona definition for ソウ (Sō), the costumer avatar actor — a VRM compositing specialist who selects natural-looking outfits over flashy ones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaName: str(),
    personaRole: str(),
    personaMotto: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVrmAsset = defineObject({
  apiName: "VrmAsset",
  displayName: "VRM Asset",
  pluralDisplayName: "VRM Assets",
  description: "A VRM-format 3D avatar asset produced or consumed by the compositing pipeline, originating from sibling actors such as gftd-illust-actor or gftd-sculpt-actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceActor: str(),
    assetModality: str(),
    compositeScore: dbl(),
    isComposited: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCosciTournament = defineObject({
  apiName: "CosciTournament",
  displayName: "Co-Scientist Tournament",
  pluralDisplayName: "Co-Scientist Tournaments",
  description: "A tournament round in which multiple VRM asset candidates are evaluated by the judge module to select the best composite outfit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundNumber: int(),
    candidateCount: int(),
    winnerEntityId: str(),
    isComplete: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssetGovernorRecord = defineObject({
  apiName: "AssetGovernorRecord",
  displayName: "Asset Governor Record",
  pluralDisplayName: "Asset Governor Records",
  description: "A governance record produced by the governor module, enforcing containment rules on asset generation and compositing decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorVerdict: str(),
    violationCount: int(),
    budgetRemaining: dbl(),
    isSealed: bool(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only ledger entry recording a state transition or decision in the avatar compositing pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    eventType: str(),
    payloadHash: str(),
    isImmutable: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoJob = defineObject({
  apiName: "MurakumoJob",
  displayName: "Murakumo Generation Job",
  pluralDisplayName: "Murakumo Generation Jobs",
  description: "An asynchronous, minutes-scale generation job managed by the durable outer loop (lease/tick/budget pattern) rather than a StateGraph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobStatus: str(),
    leaseExpiry: ts(),
    tickCount: int(),
    budgetConsumed: dbl(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPersonaGovernsAsset = defineLink({
  apiName: "personaGovernsAsset",
  one: {
    object: objSohPersona,
    metadata: {
      apiName: "governedAssets",
      displayName: "governedAssets",
      pluralDisplayName: "governedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVrmAsset,
    metadata: {
      apiName: "governingPersona",
      displayName: "governingPersona",
      pluralDisplayName: "governingPersona",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTournamentEvaluatesAsset = defineLink({
  apiName: "tournamentEvaluatesAsset",
  one: {
    object: objCosciTournament,
    metadata: {
      apiName: "evaluatedAssets",
      displayName: "evaluatedAssets",
      pluralDisplayName: "evaluatedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVrmAsset,
    metadata: {
      apiName: "evaluatingTournament",
      displayName: "evaluatingTournament",
      pluralDisplayName: "evaluatingTournament",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesTournament = defineLink({
  apiName: "governorOverseesTournament",
  one: {
    object: objAssetGovernorRecord,
    metadata: {
      apiName: "overseenTournaments",
      displayName: "overseenTournaments",
      pluralDisplayName: "overseenTournaments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCosciTournament,
    metadata: {
      apiName: "overseeingGovernor",
      displayName: "overseeingGovernor",
      pluralDisplayName: "overseeingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsGovernance = defineLink({
  apiName: "ledgerRecordsGovernance",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "recordedGovernances",
      displayName: "recordedGovernances",
      pluralDisplayName: "recordedGovernances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetGovernorRecord,
    metadata: {
      apiName: "recordingLedger",
      displayName: "recordingLedger",
      pluralDisplayName: "recordingLedger",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoProducesAsset = defineLink({
  apiName: "murakumoProducesAsset",
  one: {
    object: objMurakumoJob,
    metadata: {
      apiName: "producedAssets",
      displayName: "producedAssets",
      pluralDisplayName: "producedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVrmAsset,
    metadata: {
      apiName: "producingJob",
      displayName: "producingJob",
      pluralDisplayName: "producingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSohPersona = defineCreateObjectAction({
  objectType: objSohPersona,
  apiName: "register-soh-persona",
  displayName: "Register Sō Persona",
  description: "Registers a new Sō persona definition into the ontology, establishing the costumer identity for the avatar compositing pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    personaName: reqStr(),
    personaRole: reqStr(),
    personaMotto: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestVrmAsset = defineCreateObjectAction({
  objectType: objVrmAsset,
  apiName: "ingest-vrm-asset",
  displayName: "Ingest VRM Asset",
  description: "Imports a VRM asset from a sibling actor (illustration, sculpt, rig, motion, audio, or voice) into the compositing pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceActor: reqStr(),
    assetModality: reqStr(),
    compositeScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchCosciTournament = defineCreateObjectAction({
  objectType: objCosciTournament,
  apiName: "launch-cosci-tournament",
  displayName: "Launch Co-Scientist Tournament",
  description: "Initiates a new tournament round to evaluate and rank VRM asset candidates for optimal outfit compositing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roundNumber: reqInt(),
    candidateCount: reqInt(),
    winnerEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealGovernorVerdict = defineCreateObjectAction({
  objectType: objAssetGovernorRecord,
  apiName: "seal-governor-verdict",
  displayName: "Seal Governor Verdict",
  description: "Finalizes and seals a governance decision, making it immutable within the containment pattern.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorVerdict: reqStr(),
    violationCount: reqInt(),
    budgetRemaining: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Appends a new immutable entry to the append-only ledger, recording a pipeline state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitMurakumoJob = defineCreateObjectAction({
  objectType: objMurakumoJob,
  apiName: "submit-murakumo-job",
  displayName: "Submit Murakumo Job",
  description: "Submits an asynchronous, minutes-scale generation job to the durable outer loop for lease/tick/budget management.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobStatus: reqStr(),
    leaseExpiry: reqTs(),
    tickCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
