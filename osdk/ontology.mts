import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSohPersona = defineObject({
  apiName: "SohPersona",
  displayName: "Sō Persona",
  pluralDisplayName: "Sō Personas",
  description: "Registered persona record for the avatar actor (ソウ, 衣装師 — costumer). Encapsulates the persona.edn contract, stylistic constraints, and containment boundaries that govern all downst",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaName: str(),
    personaRole: str(),
    stylisticConstraint: str(),
    registrationTimestamp: ts(),
    activeFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVrmAsset = defineObject({
  apiName: "VrmAsset",
  displayName: "VRM Asset",
  pluralDisplayName: "VRM Assets",
  description: "A versioned VRM-format avatar asset produced by the compositing pipeline. Tracks source provenance, mesh integrity, and governor admission state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetVersion: str(),
    meshTriangleCount: int(),
    blendShapeCount: int(),
    ingestionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCosciTournament = defineObject({
  apiName: "CosciTournament",
  displayName: "Co-scientist Tournament",
  pluralDisplayName: "Co-scientist Tournaments",
  description: "A tournament round where multiple sealed intelligence candidates compete to produce the optimal compositing decision. Tournaments are launched per persona and produce ranked candid",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tournamentRound: int(),
    candidateCount: int(),
    scoringThreshold: dbl(),
    launchTimestamp: ts(),
    sealedFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssetGovernorRecord = defineObject({
  apiName: "AssetGovernorRecord",
  displayName: "Asset Governor Record",
  pluralDisplayName: "Asset Governor Records",
  description: "An independent governor verdict record that adjudicates whether a VRM asset passes containment checks. Governors operate outside the sealed intelligence boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictCode: str(),
    containmentScore: dbl(),
    violationCount: int(),
    sealTimestamp: ts(),
    overrideFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoJob = defineObject({
  apiName: "MurakumoJob",
  displayName: "Murakumo Generation Job",
  pluralDisplayName: "Murakumo Generation Jobs",
  description: "An asynchronous, minutes-scale generation job managed by the durable outer loop (lease/tick/budget pattern). Murakumo jobs handle long-running compositing work that cannot be inter",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobStatus: str(),
    leaseExpiry: ts(),
    budgetConsumed: dbl(),
    retryCount: int(),
    submissionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only ledger entry recording a governed action within the containment pattern. Entries are immutable once written and provide the audit trail for sealed intelligence ⊣ gov",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    actionDigest: str(),
    actorIdentity: str(),
    commitTimestamp: ts(),
    immutableFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPersonaVrmAsset = defineLink({
  apiName: "personaVrmAsset",
  one: {
    object: objSohPersona,
    metadata: {
      apiName: "vrmAssets",
      displayName: "vrmAssets",
      pluralDisplayName: "vrmAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVrmAsset,
    metadata: {
      apiName: "personaRecord",
      displayName: "personaRecord",
      pluralDisplayName: "personaRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTournamentVrmAsset = defineLink({
  apiName: "tournamentVrmAsset",
  one: {
    object: objCosciTournament,
    metadata: {
      apiName: "candidateAssets",
      displayName: "candidateAssets",
      pluralDisplayName: "candidateAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVrmAsset,
    metadata: {
      apiName: "tournamentRecord",
      displayName: "tournamentRecord",
      pluralDisplayName: "tournamentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorVrmAsset = defineLink({
  apiName: "governorVrmAsset",
  one: {
    object: objAssetGovernorRecord,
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
      apiName: "governorRecord",
      displayName: "governorRecord",
      pluralDisplayName: "governorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoVrmAsset = defineLink({
  apiName: "murakumoVrmAsset",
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
      apiName: "generationJob",
      displayName: "generationJob",
      pluralDisplayName: "generationJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryGovernor = defineLink({
  apiName: "ledgerEntryGovernor",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetGovernorRecord,
    metadata: {
      apiName: "governorRecord",
      displayName: "governorRecord",
      pluralDisplayName: "governorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiAvatarCompositingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAvatarCompositingGovernedRecords",
      displayName: "itonamiAvatarCompositingGovernedRecords",
      pluralDisplayName: "itonamiAvatarCompositingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSohPersona,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiAvatarCompositingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAvatarCompositingDomainItems",
      displayName: "itonamiAvatarCompositingDomainItems",
      pluralDisplayName: "itonamiAvatarCompositingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSohPersona,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSohPersona = defineCreateObjectAction({
  objectType: objSohPersona,
  apiName: "register-soh-persona",
  displayName: "Register Sō Persona",
  description: "Registers a new persona record from persona.edn into the ontology, establishing the containment boundary for all downstream compositing actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    personaName: reqStr(),
    personaRole: reqStr(),
    stylisticConstraint: reqStr(),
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
  description: "Ingests a VRM-format avatar asset into the pipeline, computing its validation digest and setting initial egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetVersion: reqStr(),
    meshTriangleCount: reqInt(),
    blendShapeCount: reqInt(),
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
  displayName: "Launch Co-scientist Tournament",
  description: "Launches a new tournament round with sealed intelligence candidates competing for optimal compositing decisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tournamentRound: reqInt(),
    candidateCount: reqInt(),
    scoringThreshold: reqDbl(),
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
  description: "Seals an independent governor verdict, making the containment adjudication immutable and appending to the ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictCode: reqStr(),
    containmentScore: reqDbl(),
    violationCount: reqInt(),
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
  description: "Submits a long-running generation job to the durable outer loop for lease/tick/budget-managed execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobStatus: reqStr(),
    leaseExpiry: reqTs(),
    budgetConsumed: reqDbl(),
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
  description: "Appends an immutable entry to the append-only ledger, recording a governed action within the containment pattern.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    actionDigest: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
