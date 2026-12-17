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

export const objPensionMember = defineObject({
  apiName: "PensionMember",
  displayName: "Pension Member",
  pluralDisplayName: "Pension Members",
  description: "An enrolled member of the pension fund with active or lapsed contribution status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    enrollmentDate: ts(),
    contributionStatus: str(),
    totalContributions: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenefitAccrual = defineObject({
  apiName: "BenefitAccrual",
  displayName: "Benefit Accrual",
  pluralDisplayName: "Benefit Accruals",
  description: "A calculated accrual entry tracking earned pension benefits for a member over a period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accrualPeriod: str(),
    accruedAmount: dbl(),
    accrualDate: ts(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisbursementPayment = defineObject({
  apiName: "DisbursementPayment",
  displayName: "Disbursement Payment",
  pluralDisplayName: "Disbursement Payments",
  description: "A payment record for a pension benefit disbursement to a member.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    paymentAmount: dbl(),
    paymentDate: ts(),
    paymentMethod: str(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProofOfLifeRecord = defineObject({
  apiName: "ProofOfLifeRecord",
  displayName: "Proof of Life Record",
  pluralDisplayName: "Proof of Life Records",
  description: "A verification record confirming a member is alive, required for continued payout eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationDate: ts(),
    verificationMethod: str(),
    isVerified: bool(),
    expiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPensionFund = defineObject({
  apiName: "PensionFund",
  displayName: "Pension Fund",
  pluralDisplayName: "Pension Funds",
  description: "The pension fund entity that governs enrollment, accrual, and disbursement operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fundName: str(),
    licenseNumber: str(),
    totalReserve: dbl(),
    isActive: bool(),
    foundedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContributionSchedule = defineObject({
  apiName: "ContributionSchedule",
  displayName: "Contribution Schedule",
  pluralDisplayName: "Contribution Schedules",
  description: "A defined schedule specifying contribution amounts and frequencies for a member.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contributionAmount: dbl(),
    frequency: str(),
    startDate: ts(),
    endDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberEnrolledInFund = defineLink({
  apiName: "memberEnrolledInFund",
  one: {
    object: objPensionMember,
    metadata: {
      apiName: "fundedMembers",
      displayName: "fundedMembers",
      pluralDisplayName: "fundedMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPensionFund,
    metadata: {
      apiName: "fundMembership",
      displayName: "fundMembership",
      pluralDisplayName: "fundMembership",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAccrualForMember = defineLink({
  apiName: "accrualForMember",
  one: {
    object: objBenefitAccrual,
    metadata: {
      apiName: "accrualRecords",
      displayName: "accrualRecords",
      pluralDisplayName: "accrualRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPensionMember,
    metadata: {
      apiName: "accrualSubject",
      displayName: "accrualSubject",
      pluralDisplayName: "accrualSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPaymentForAccrual = defineLink({
  apiName: "paymentForAccrual",
  one: {
    object: objDisbursementPayment,
    metadata: {
      apiName: "disbursements",
      displayName: "disbursements",
      pluralDisplayName: "disbursements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenefitAccrual,
    metadata: {
      apiName: "disbursedAccrual",
      displayName: "disbursedAccrual",
      pluralDisplayName: "disbursedAccrual",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProofOfLifeForMember = defineLink({
  apiName: "proofOfLifeForMember",
  one: {
    object: objProofOfLifeRecord,
    metadata: {
      apiName: "verificationRecords",
      displayName: "verificationRecords",
      pluralDisplayName: "verificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPensionMember,
    metadata: {
      apiName: "verifiedMember",
      displayName: "verifiedMember",
      pluralDisplayName: "verifiedMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleForMember = defineLink({
  apiName: "scheduleForMember",
  one: {
    object: objContributionSchedule,
    metadata: {
      apiName: "contributionSchedules",
      displayName: "contributionSchedules",
      pluralDisplayName: "contributionSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPensionMember,
    metadata: {
      apiName: "scheduledMember",
      displayName: "scheduledMember",
      pluralDisplayName: "scheduledMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEnrollPensionMember = defineCreateObjectAction({
  objectType: objPensionMember,
  apiName: "enroll-pension-member",
  displayName: "Enroll Pension Member",
  description: "Enroll a new member into the pension fund with initial contribution status and identity verification flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    enrollmentDate: reqTs(),
    contributionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeBenefitAccrual = defineCreateObjectAction({
  objectType: objBenefitAccrual,
  apiName: "compute-benefit-accrual",
  displayName: "Compute Benefit Accrual",
  description: "Calculate and record the pension benefit accrual for a member based on contributions and schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accrualPeriod: reqStr(),
    accruedAmount: reqDbl(),
    accrualDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueDisbursementPayment = defineCreateObjectAction({
  objectType: objDisbursementPayment,
  apiName: "issue-disbursement-payment",
  displayName: "Issue Disbursement Payment",
  description: "Initiate a pension benefit payment to a member, gated by proof-of-life verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    paymentAmount: reqDbl(),
    paymentDate: reqTs(),
    paymentMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyProofOfLife = defineCreateObjectAction({
  objectType: objProofOfLifeRecord,
  apiName: "verify-proof-of-life",
  displayName: "Verify Proof of Life",
  description: "Record a proof-of-life verification for a member to maintain payout eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationDate: reqTs(),
    verificationMethod: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendMemberContribution = defineCreateObjectAction({
  objectType: objPensionMember,
  apiName: "suspend-member-contribution",
  displayName: "Suspend Member Contribution",
  description: "Suspend active contribution status for a member pending investigation or administrative action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    enrollmentDate: reqTs(),
    contributionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
