export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6530" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-653-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pensionfundingisic6530" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6530" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pension Funding Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for pension fund member enrollment, benefit accrual tracking, disbursement payment, and proof-of-life-gated payout continuation under ISIC Rev.5 6530." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pension-funding-isic-6530-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PensionMember": "entityId",
  "BenefitAccrual": "entityId",
  "DisbursementPayment": "entityId",
  "ProofOfLifeRecord": "entityId",
  "PensionFund": "entityId",
  "ContributionSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "enroll-pension-member": {
    "objectType": "PensionMember",
    "primaryKey": "entityId"
  },
  "compute-benefit-accrual": {
    "objectType": "BenefitAccrual",
    "primaryKey": "entityId"
  },
  "issue-disbursement-payment": {
    "objectType": "DisbursementPayment",
    "primaryKey": "entityId"
  },
  "verify-proof-of-life": {
    "objectType": "ProofOfLifeRecord",
    "primaryKey": "entityId"
  },
  "suspend-member-contribution": {
    "objectType": "PensionMember",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
