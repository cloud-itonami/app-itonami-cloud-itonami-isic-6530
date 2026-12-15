import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueDisbursementPayment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    paymentAmount: {
      displayName: 'PaymentAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    paymentDate: {
      displayName: 'PaymentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    paymentMethod: {
      displayName: 'PaymentMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Initiate a pension benefit payment to a member, gated by proof-of-life verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly paymentAmount: ActionParam.PrimitiveType<'double'>;

    readonly paymentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly paymentMethod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a pension benefit payment to a member, gated by proof-of-life verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueDisbursementPayment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueDisbursementPayment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a pension benefit payment to a member, gated by proof-of-life verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"double">} paymentAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} paymentDate
 * @param {ActionParam.PrimitiveType<"string">} paymentMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueDisbursementPayment extends ActionDefinition<issueDisbursementPayment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueDisbursementPayment';
    description: 'Initiate a pension benefit payment to a member, gated by proof-of-life verification.';
    displayName: 'Issue Disbursement Payment';
    modifiedEntities: {
      DisbursementPayment: {
        created: true;
        modified: false;
      };
    };
    parameters: issueDisbursementPayment.ParamsDefinition;
    rid: 'ri.action.issue-disbursement-payment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-disbursement-payment';

    signatures: issueDisbursementPayment.Signatures;
  };
  apiName: 'issueDisbursementPayment';
  type: 'action';
  unsanitizedApiName: 'issue-disbursement-payment';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueDisbursementPayment: issueDisbursementPayment = {
  apiName: 'issueDisbursementPayment',
  type: 'action',
  unsanitizedApiName: 'issue-disbursement-payment',
  osdkMetadata: $osdkMetadata,
};
