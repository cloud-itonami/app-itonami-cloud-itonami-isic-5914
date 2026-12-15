export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5914" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-591-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cinemaprojectionops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5914" as const;
export const ONTOLOGY_DISPLAY_NAME = "Motion Picture Projection Activities Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for cinema/theater exhibition operations covering screening records, projection operations, patron safety, and governor oversight decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cinema-projection-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScreeningRecord": "entityId",
  "ProjectionOperation": "entityId",
  "PatronSafetyConcern": "entityId",
  "GovernorDecision": "entityId",
  "PrintDeliveryCoordination": "entityId",
  "AdvisorAssessment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-screening-record": {
    "objectType": "ScreeningRecord",
    "primaryKey": "entityId"
  },
  "schedule-screening-operation": {
    "objectType": "ProjectionOperation",
    "primaryKey": "entityId"
  },
  "coordinate-print-delivery": {
    "objectType": "PrintDeliveryCoordination",
    "primaryKey": "entityId"
  },
  "flag-patron-safety-concern": {
    "objectType": "PatronSafetyConcern",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "produce-advisor-assessment": {
    "objectType": "AdvisorAssessment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
