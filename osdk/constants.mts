export const REPO_FULL_NAME = "cloud-itonami/app-itonami-avatar" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-avatar-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gftdavataractor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAvatar" as const;
export const ONTOLOGY_DISPLAY_NAME = "VRM Avatar Compositing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the gftd-avatar-actor VRM compositing pipeline, modeling persona governance, asset generation, tournament judging, and append-only ledger tracking across the network-isekai multi-actor sy" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gftd-avatar-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SohPersona": "entityId",
  "VrmAsset": "entityId",
  "CosciTournament": "entityId",
  "AssetGovernorRecord": "entityId",
  "LedgerEntry": "entityId",
  "MurakumoJob": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-soh-persona": {
    "objectType": "SohPersona",
    "primaryKey": "entityId"
  },
  "ingest-vrm-asset": {
    "objectType": "VrmAsset",
    "primaryKey": "entityId"
  },
  "launch-cosci-tournament": {
    "objectType": "CosciTournament",
    "primaryKey": "entityId"
  },
  "seal-governor-verdict": {
    "objectType": "AssetGovernorRecord",
    "primaryKey": "entityId"
  },
  "append-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  },
  "submit-murakumo-job": {
    "objectType": "MurakumoJob",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
