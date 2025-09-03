import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	NodeConnectionType,
} from 'n8n-workflow';
import { hapOperationFields } from './HapOperations';
import { HapExecute } from './HapExecute';

export class Hap implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'HAP',
		name: 'hap',
		icon: { light: 'file:hap.svg', dark: 'file:hap.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
		description: 'Interact with HAP (Hyper Application Platform) API',
		defaults: {
			name: 'HAP',
		},
		inputs: [NodeConnectionType.Main],
		outputs: [NodeConnectionType.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'hapApi',
				required: true,
			},
		],
		requestDefaults: {
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Application',
						value: 'application',
					},
					{
						name: 'Option Set',
						value: 'optionSet',
					},
					{
						name: 'Public Query',
						value: 'publicQuery',
					},
					{
						name: 'Record',
						value: 'record',
					},
					{
						name: 'Role',
						value: 'role',
					},
					{
						name: 'Workflow',
						value: 'workflow',
					},
					{
						name: 'Worksheet',
						value: 'worksheet',
					},
				],
				default: 'record',
			},

			// Application Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['application'],
					},
				},
				options: [
					{
						name: 'Get',
						value: 'get',
						description: 'Get application information',
						action: 'Get application information',
					},
				],
				default: 'get',
			},

			// Worksheet Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['worksheet'],
					},
				},
				options: [
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new worksheet',
						action: 'Create a worksheet',
					},
					{
						name: 'Get Structure',
						value: 'get',
						description: 'Get worksheet structure',
						action: 'Get worksheet structure',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update worksheet configuration',
						action: 'Update a worksheet',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a worksheet',
						action: 'Delete a worksheet',
					},
				],
				default: 'get',
			},

			// Record Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['record'],
					},
				},
				options: [
					{
						name: 'Batch Delete',
						value: 'batchDelete',
						description: 'Delete multiple records',
						action: 'Delete multiple records',
					},
					{
						name: 'Batch Update',
						value: 'batchUpdate',
						description: 'Update multiple records',
						action: 'Update multiple records',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new record',
						action: 'Create a record',
					},
					{
						name: 'Create Batch',
						value: 'createBatch',
						description: 'Create multiple records',
						action: 'Create multiple records',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete record',
						action: 'Delete a record',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get record details',
						action: 'Get a record',
					},
					{
						name: 'Get Discussions',
						value: 'getDiscussions',
						description: 'Get record discussions/comments',
						action: 'Get record discussions',
					},
					{
						name: 'Get Logs',
						value: 'getLogs',
						description: 'Get record operation logs',
						action: 'Get record logs',
					},
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Get multiple records with filtering',
						action: 'Get record list',
					},
					{
						name: 'Get Pivot',
						value: 'getPivot',
						description: 'Get pivot table data',
						action: 'Get pivot data',
					},
					{
						name: 'Get Related',
						value: 'getRelated',
						description: 'Get related records',
						action: 'Get related records',
					},
					{
						name: 'Get Share Link',
						value: 'getShareLink',
						description: 'Get record share link',
						action: 'Get share link',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update record',
						action: 'Update a record',
					},
				],
				default: 'getAll',
			},

			// Workflow Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['workflow'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						action: 'Get workflow list',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get workflow details',
						action: 'Get a workflow',
					},
					{
						name: 'Trigger',
						value: 'trigger',
						description: 'Trigger workflow execution',
						action: 'Trigger a workflow',
					},
				],
				default: 'getAll',
			},

			// Option Set Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['optionSet'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Get option set list',
						action: 'Get option set list',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create option set',
						action: 'Create an option set',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update option set',
						action: 'Update an option set',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete option set',
						action: 'Delete an option set',
					},
				],
				default: 'getAll',
			},

			// Role Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['role'],
					},
				},
				options: [
					{
						name: 'Add Member',
						value: 'addMember',
						description: 'Add member to role',
						action: 'Add member to role',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create role',
						action: 'Create a role',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete role',
						action: 'Delete a role',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get role details',
						action: 'Get role details',
					},
					{
						name: 'Get Many',
						value: 'getAll',
						action: 'Get role list',
					},
					{
						name: 'Leave All',
						value: 'leaveAll',
						description: 'Remove member from all roles',
						action: 'Remove a member from all roles',
					},
					{
						name: 'Remove Member',
						value: 'removeMember',
						description: 'Remove member from a role',
						action: 'Remove member from a role',
					},
				],
				default: 'getAll',
			},

			// Public Query Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['publicQuery'],
					},
				},
				options: [
					{
						name: 'Find Member',
						value: 'searchMember',
						description: 'Search for member',
						action: 'Find member',
					},
					{
						name: 'Find Department',
						value: 'searchDepartment',
						description: 'Search for department',
						action: 'Find department',
					},
					{
						name: 'Get Region',
						value: 'getRegion',
						description: 'Get region information',
						action: 'Get region information',
					},
				],
				default: 'searchMember',
			},

			// Add operation fields
			...hapOperationFields,
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		return HapExecute.execute.call(this);
	}
}
