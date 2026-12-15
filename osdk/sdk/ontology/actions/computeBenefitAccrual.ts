import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeBenefitAccrual {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accrualDate: {
      displayName: 'AccrualDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    accrualPeriod: {
      displayName: 'AccrualPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accruedAmount: {
      displayName: 'AccruedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Calculate and record the pension benefit accrual for a member based on contributions and schedule.
   */
  export interface Params {
    readonly accrualDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly accrualPeriod: ActionParam.PrimitiveType<'string'>;

    readonly accruedAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calculate and record the pension benefit accrual for a member based on contributions and schedule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeBenefitAccrual.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeBenefitAccrual.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Calculate and record the pension benefit accrual for a member based on contributions and schedule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} accrualDate
 * @param {ActionParam.PrimitiveType<"string">} accrualPeriod
 * @param {ActionParam.PrimitiveType<"double">} accruedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeBenefitAccrual extends ActionDefinition<computeBenefitAccrual.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeBenefitAccrual';
    description: 'Calculate and record the pension benefit accrual for a member based on contributions and schedule.';
    displayName: 'Compute Benefit Accrual';
    modifiedEntities: {
      BenefitAccrual: {
        created: true;
        modified: false;
      };
    };
    parameters: computeBenefitAccrual.ParamsDefinition;
    rid: 'ri.action.compute-benefit-accrual';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-benefit-accrual';

    signatures: computeBenefitAccrual.Signatures;
  };
  apiName: 'computeBenefitAccrual';
  type: 'action';
  unsanitizedApiName: 'compute-benefit-accrual';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeBenefitAccrual: computeBenefitAccrual = {
  apiName: 'computeBenefitAccrual',
  type: 'action',
  unsanitizedApiName: 'compute-benefit-accrual',
  osdkMetadata: $osdkMetadata,
};
