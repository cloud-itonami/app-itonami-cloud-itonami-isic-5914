import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinatePrintDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carrierName: {
      displayName: 'CarrierName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryStatus: {
      displayName: 'DeliveryStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    expectedDeliveryDate: {
      displayName: 'ExpectedDeliveryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    printIdentifier: {
      displayName: 'PrintIdentifier';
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
   * Initiate or update a physical film print delivery coordination record.
   */
  export interface Params {
    readonly carrierName?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedDeliveryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly printIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate or update a physical film print delivery coordination record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinatePrintDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinatePrintDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate or update a physical film print delivery coordination record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [carrierName]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deliveryStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expectedDeliveryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} printIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinatePrintDelivery extends ActionDefinition<coordinatePrintDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinatePrintDelivery';
    description: 'Initiate or update a physical film print delivery coordination record.';
    displayName: 'Coordinate Print Delivery';
    modifiedEntities: {
      PrintDeliveryCoordination: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinatePrintDelivery.ParamsDefinition;
    rid: 'ri.action.coordinate-print-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-print-delivery';

    signatures: coordinatePrintDelivery.Signatures;
  };
  apiName: 'coordinatePrintDelivery';
  type: 'action';
  unsanitizedApiName: 'coordinate-print-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinatePrintDelivery: coordinatePrintDelivery = {
  apiName: 'coordinatePrintDelivery',
  type: 'action',
  unsanitizedApiName: 'coordinate-print-delivery',
  osdkMetadata: $osdkMetadata,
};
