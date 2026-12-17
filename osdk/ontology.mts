import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objWagerIntake = defineObject({
  apiName: "WagerIntake",
  displayName: "Wager Intake Record",
  pluralDisplayName: "Wager Intake Records",
  description: "A single wager submission from a patron, capturing stake, event, and timing before acceptance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patronId: str(),
    stakeAmount: dbl(),
    eventCode: str(),
    submittedAt: ts(),
    isAccepted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGamingLicense = defineObject({
  apiName: "GamingLicense",
  displayName: "Jurisdiction Gaming License",
  pluralDisplayName: "Jurisdiction Gaming Licenses",
  description: "A regulatory license issued by a jurisdiction permitting gambling operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    licenseNumber: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatronComplianceScreening = defineObject({
  apiName: "PatronComplianceScreening",
  displayName: "Patron Compliance Screening",
  pluralDisplayName: "Patron Compliance Screenings",
  description: "A compliance check performed on a patron before allowing wager participation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patronId: str(),
    screeningResult: str(),
    riskScore: dbl(),
    screenedAt: ts(),
    isSelfExcluded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPayoutSettlement = defineObject({
  apiName: "PayoutSettlement",
  displayName: "Payout Settlement",
  pluralDisplayName: "Payout Settlements",
  description: "A financial settlement record for a resolved wager outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wagerIntakeId: str(),
    payoutAmount: dbl(),
    settledAt: ts(),
    isReversed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWageringPhase = defineObject({
  apiName: "WageringPhase",
  displayName: "Wagering Phase",
  pluralDisplayName: "Wagering Phases",
  description: "A named phase in the wager lifecycle (intake, screening, acceptance, settlement).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isActive: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResponsibleGamblingGovernor = defineObject({
  apiName: "ResponsibleGamblingGovernor",
  displayName: "Responsible Gambling Governor",
  pluralDisplayName: "Responsible Gambling Governors",
  description: "A governance policy entity enforcing responsible gambling rules across the wager lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    maxStakeLimit: dbl(),
    coolDownPeriodDays: int(),
    enforcedAt: ts(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWagerIntakeToPatronScreening = defineLink({
  apiName: "wagerIntakeToPatronScreening",
  one: {
    object: objWagerIntake,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatronComplianceScreening,
    metadata: {
      apiName: "wagerIntake",
      displayName: "wagerIntake",
      pluralDisplayName: "wagerIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWagerIntakeToPayoutSettlement = defineLink({
  apiName: "wagerIntakeToPayoutSettlement",
  one: {
    object: objWagerIntake,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPayoutSettlement,
    metadata: {
      apiName: "wagerIntake",
      displayName: "wagerIntake",
      pluralDisplayName: "wagerIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGamingLicenseToWagerIntake = defineLink({
  apiName: "gamingLicenseToWagerIntake",
  one: {
    object: objGamingLicense,
    metadata: {
      apiName: "wagerIntakes",
      displayName: "wagerIntakes",
      pluralDisplayName: "wagerIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWagerIntake,
    metadata: {
      apiName: "gamingLicense",
      displayName: "gamingLicense",
      pluralDisplayName: "gamingLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWageringPhaseToWagerIntake = defineLink({
  apiName: "wageringPhaseToWagerIntake",
  one: {
    object: objWageringPhase,
    metadata: {
      apiName: "wagerIntakes",
      displayName: "wagerIntakes",
      pluralDisplayName: "wagerIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWagerIntake,
    metadata: {
      apiName: "wageringPhase",
      displayName: "wageringPhase",
      pluralDisplayName: "wageringPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorToWageringPhase = defineLink({
  apiName: "governorToWageringPhase",
  one: {
    object: objResponsibleGamblingGovernor,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWageringPhase,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAcceptWager = defineCreateObjectAction({
  objectType: objWagerIntake,
  apiName: "accept-wager",
  displayName: "Accept Wager",
  description: "Marks a wager intake as accepted after compliance screening passes and license is valid.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patronId: reqStr(),
    stakeAmount: reqDbl(),
    eventCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettlePayout = defineCreateObjectAction({
  objectType: objPayoutSettlement,
  apiName: "settle-payout",
  displayName: "Settle Payout",
  description: "Creates or finalizes a payout settlement record for a resolved wager.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wagerIntakeId: reqStr(),
    payoutAmount: reqDbl(),
    settledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenPatron = defineCreateObjectAction({
  objectType: objPatronComplianceScreening,
  apiName: "screen-patron",
  displayName: "Screen Patron",
  description: "Initiates or completes a compliance screening check for a patron.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patronId: reqStr(),
    screeningResult: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objResponsibleGamblingGovernor,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables or updates a responsible gambling governor policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    maxStakeLimit: reqDbl(),
    coolDownPeriodDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceWageringPhase = defineCreateObjectAction({
  objectType: objWageringPhase,
  apiName: "advance-wagering-phase",
  displayName: "Advance Wagering Phase",
  description: "Transitions the wager lifecycle to the next defined phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
