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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5914 under ADR-2608130100 and ADR-0093.",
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

export const objScreeningRecord = defineObject({
  apiName: "ScreeningRecord",
  displayName: "Screening Record",
  pluralDisplayName: "Screening Records",
  description: "A registered and verified motion picture screening event within the theater venue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filmTitle: str(),
    screeningRoom: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    isVerified: bool(),
    ageRating: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProjectionOperation = defineObject({
  apiName: "ProjectionOperation",
  displayName: "Projection Operation",
  pluralDisplayName: "Projection Operations",
  description: "A proposed or scheduled projection/booth operation tied to a screening record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    effect: str(),
    submittedAt: ts(),
    operatorId: str(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatronSafetyConcern = defineObject({
  apiName: "PatronSafetyConcern",
  displayName: "Patron Safety Concern",
  pluralDisplayName: "Patron Safety Concerns",
  description: "A flagged safety concern related to patrons, evacuation, or life-safety systems.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: str(),
    reportedAt: ts(),
    isResolved: bool(),
    affectedScreeningRoom: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A structured oversight decision made by the cinema-ops governor on a proposed operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    governorId: str(),
    rationale: str(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrintDeliveryCoordination = defineObject({
  apiName: "PrintDeliveryCoordination",
  displayName: "Print Delivery Coordination",
  pluralDisplayName: "Print Delivery Coordinations",
  description: "A coordination record for physical film print delivery logistics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    printIdentifier: str(),
    deliveryStatus: str(),
    expectedDeliveryDate: ts(),
    carrierName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorAssessment = defineObject({
  apiName: "AdvisorAssessment",
  displayName: "Advisor Assessment",
  pluralDisplayName: "Advisor Assessments",
  description: "An advisory assessment produced by the cinema-ops advisor for a proposed operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentText: str(),
    riskLevel: str(),
    assessedAt: ts(),
    recommendation: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScreeningHasProjectionOperation = defineLink({
  apiName: "screeningHasProjectionOperation",
  one: {
    object: objScreeningRecord,
    metadata: {
      apiName: "projectionOperations",
      displayName: "projectionOperations",
      pluralDisplayName: "projectionOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectionOperation,
    metadata: {
      apiName: "screeningRecord",
      displayName: "screeningRecord",
      pluralDisplayName: "screeningRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectionOperationReceivedGovernorDecision = defineLink({
  apiName: "projectionOperationReceivedGovernorDecision",
  one: {
    object: objProjectionOperation,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "projectionOperation",
      displayName: "projectionOperation",
      pluralDisplayName: "projectionOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectionOperationHasAdvisorAssessment = defineLink({
  apiName: "projectionOperationHasAdvisorAssessment",
  one: {
    object: objProjectionOperation,
    metadata: {
      apiName: "advisorAssessments",
      displayName: "advisorAssessments",
      pluralDisplayName: "advisorAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisorAssessment,
    metadata: {
      apiName: "projectionOperation",
      displayName: "projectionOperation",
      pluralDisplayName: "projectionOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningRoomHasPatronSafetyConcern = defineLink({
  apiName: "screeningRoomHasPatronSafetyConcern",
  one: {
    object: objScreeningRecord,
    metadata: {
      apiName: "patronSafetyConcerns",
      displayName: "patronSafetyConcerns",
      pluralDisplayName: "patronSafetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatronSafetyConcern,
    metadata: {
      apiName: "screeningRecord",
      displayName: "screeningRecord",
      pluralDisplayName: "screeningRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectionOperationCoordinatesPrintDelivery = defineLink({
  apiName: "projectionOperationCoordinatesPrintDelivery",
  one: {
    object: objProjectionOperation,
    metadata: {
      apiName: "printDeliveryCoordinations",
      displayName: "printDeliveryCoordinations",
      pluralDisplayName: "printDeliveryCoordinations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintDeliveryCoordination,
    metadata: {
      apiName: "projectionOperation",
      displayName: "projectionOperation",
      pluralDisplayName: "projectionOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogScreeningRecord = defineCreateObjectAction({
  objectType: objScreeningRecord,
  apiName: "log-screening-record",
  displayName: "Log Screening Record",
  description: "Create or update a screening record in the store with verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filmTitle: reqStr(),
    screeningRoom: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleScreeningOperation = defineCreateObjectAction({
  objectType: objProjectionOperation,
  apiName: "schedule-screening-operation",
  displayName: "Schedule Screening Operation",
  description: "Submit a new projection operation proposal linked to a screening record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    effect: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinatePrintDelivery = defineCreateObjectAction({
  objectType: objPrintDeliveryCoordination,
  apiName: "coordinate-print-delivery",
  displayName: "Coordinate Print Delivery",
  description: "Initiate or update a physical film print delivery coordination record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    printIdentifier: reqStr(),
    deliveryStatus: reqStr(),
    expectedDeliveryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagPatronSafetyConcern = defineCreateObjectAction({
  objectType: objPatronSafetyConcern,
  apiName: "flag-patron-safety-concern",
  displayName: "Flag Patron Safety Concern",
  description: "Raise a patron safety concern for governor review and escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Produce a governor decision (commit, hold, or escalate) on a proposed operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    decidedAt: reqTs(),
    governorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProduceAdvisorAssessment = defineCreateObjectAction({
  objectType: objAdvisorAssessment,
  apiName: "produce-advisor-assessment",
  displayName: "Produce Advisor Assessment",
  description: "Generate an advisory assessment with risk level and recommendation for an operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentText: reqStr(),
    riskLevel: reqStr(),
    assessedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
