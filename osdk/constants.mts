export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9200" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-920-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wageringoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9200" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gambling & Betting Wager Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9200 gambling and betting activities covering wager intake, jurisdiction licensing, patron compliance, acceptance, and payout settlement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/wagering-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WagerIntake": "entityId",
  "GamingLicense": "entityId",
  "PatronComplianceScreening": "entityId",
  "PayoutSettlement": "entityId",
  "WageringPhase": "entityId",
  "ResponsibleGamblingGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "accept-wager": {
    "objectType": "WagerIntake",
    "primaryKey": "entityId"
  },
  "settle-payout": {
    "objectType": "PayoutSettlement",
    "primaryKey": "entityId"
  },
  "screen-patron": {
    "objectType": "PatronComplianceScreening",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "ResponsibleGamblingGovernor",
    "primaryKey": "entityId"
  },
  "advance-wagering-phase": {
    "objectType": "WageringPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
