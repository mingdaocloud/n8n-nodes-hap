import { INodeProperties } from 'n8n-workflow';

// Common field definitions
const worksheetIdField: INodeProperties = {
	displayName: 'Worksheet ID',
	name: 'worksheetId',
	type: 'string',
	required: true,
	default: '',
	description: 'The ID of the worksheet',
};

const recordIdField: INodeProperties = {
	displayName: 'Record ID',
	name: 'recordId',
	type: 'string',
	required: true,
	default: '',
	description: 'The ID of the record',
};


const triggerWorkflowField: INodeProperties = {
	displayName: 'Trigger Workflow',
	name: 'triggerWorkflow',
	type: 'boolean',
	default: true,
	description: 'Whether to trigger workflow after operation',
};

export const hapOperationFields: INodeProperties[] = [

	// Record operations - Create
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Record Data',
		name: 'recordData',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of field objects with ID and value properties',
		placeholder: '[{"ID": "field_id", "value": "field_value"}]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['create'],
			},
		},
	},
	{
		...triggerWorkflowField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['create'],
			},
		},
	},

	// Record operations - Get
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['get'],
			},
		},
	},
	{
		...recordIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['get'],
			},
		},
	},
	{
		displayName: 'Include System Fields',
		name: 'includeSystemFields',
		type: 'boolean',
		default: false,
		description: 'Whether to include system fields in the response',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['get'],
			},
		},
	},

	// Record operations - Update
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['update'],
			},
		},
	},
	{
		...recordIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Update Data',
		name: 'updateData',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of field objects with ID and value properties',
		placeholder: '[{"ID": "field_id_or_alias", "value": "new_value"}]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['update'],
			},
		},
	},
	{
		...triggerWorkflowField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['update'],
			},
		},
	},

	// Record operations - Delete
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['delete'],
			},
		},
	},
	{
		...recordIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['delete'],
			},
		},
	},
	{
		displayName: 'Permanent Delete',
		name: 'permanent',
		type: 'boolean',
		default: false,
		description: 'Whether to permanently delete the record',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['delete'],
			},
		},
	},
	{
		...triggerWorkflowField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['delete'],
			},
		},
	},


	// Record operations - Get Related
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getRelated'],
			},
		},
	},
	{
		...recordIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getRelated'],
			},
		},
	},
	{
		displayName: 'Field',
		name: 'field',
		type: 'string',
		required: true,
		default: '',
		description: 'The related field identifier',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getRelated'],
			},
		},
	},
	{
		displayName: 'Page Size',
		name: 'pageSize',
		type: 'number',
		default: 50,
		description: 'Number of records per page',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getRelated'],
			},
		},
	},
	{
		displayName: 'Page Index',
		name: 'pageIndex',
		type: 'number',
		default: 1,
		description: 'Page number (starts from 1)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getRelated'],
			},
		},
	},
	{
		displayName: 'Return System Fields',
		name: 'isReturnSystemFields',
		type: 'boolean',
		default: false,
		description: 'Whether to return system fields',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getRelated'],
			},
		},
	},

	// Record operations - Batch Create (new records)
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['createBatch'],
			},
		},
	},
	{
		displayName: 'Records Data',
		name: 'recordsData',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of record objects to create',
		placeholder: '[{"fields": [{"ID": "field_id", "value": "field_value"}]}]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['createBatch'],
			},
		},
	},
	{
		...triggerWorkflowField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['createBatch'],
			},
		},
	},

	// Record operations - Batch Update
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchUpdate'],
			},
		},
	},
	{
		displayName: 'Row IDs',
		name: 'rowIds',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of row IDs to update',
		placeholder: '["row_id_1", "row_id_2"]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchUpdate'],
			},
		},
	},
	{
		displayName: 'Update Data',
		name: 'updateData',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of field objects to update',
		placeholder: '[{"ID": "field_id", "value": "new_value"}]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchUpdate'],
			},
		},
	},
	{
		...triggerWorkflowField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchUpdate'],
			},
		},
	},

	// Record operations - Batch Delete
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchDelete'],
			},
		},
	},
	{
		displayName: 'Row IDs',
		name: 'rowIds',
		type: 'json',
		default: '[]',
		description: 'Array of specific row IDs to delete (required if not deleting all)',
		placeholder: '["row_id_1", "row_id_2"]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchDelete'],
				isAll: [false],
			},
		},
	},
	{
		displayName: 'Delete All',
		name: 'isAll',
		type: 'boolean',
		default: false,
		description: 'Whether to delete all records (with optional filters)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchDelete'],
			},
		},
	},
	{
		displayName: 'Exclude Row IDs',
		name: 'excludeRowIds',
		type: 'json',
		default: '[]',
		description: 'Array of row IDs to exclude when deleting all',
		placeholder: '["row_id_1", "row_id_2"]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchDelete'],
				isAll: [true],
			},
		},
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'json',
		default: '[]',
		description: 'Filter conditions for deletion',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchDelete'],
			},
		},
	},
	{
		displayName: 'Delete Type',
		name: 'deleteType',
		type: 'options',
		options: [
			{
				name: 'Soft Delete',
				value: 'soft',
			},
			{
				name: 'Hard Delete',
				value: 'hard',
			},
		],
		default: 'soft',
		description: 'Type of deletion to perform',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchDelete'],
			},
		},
	},
	{
		...triggerWorkflowField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchDelete'],
			},
		},
	},

	// Record operations - Get All (List)
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Page Index',
		name: 'pageIndex',
		type: 'number',
		default: 1,
		description: 'Page number (starts from 1)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Page Size',
		name: 'pageSize',
		type: 'number',
		default: 50,
		description: 'Number of records per page',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Sort Field',
		name: 'sortField',
		type: 'string',
		default: '',
		description: 'Field to sort by',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Sort Order',
		name: 'sortOrder',
		type: 'options',
		options: [
			{
				name: 'Ascending',
				value: 'asc',
			},
			{
				name: 'Descending',
				value: 'desc',
			},
		],
		default: 'asc',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'json',
		default: '[]',
		description: 'Filter conditions',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Return System Fields',
		name: 'isReturnSystemFields',
		type: 'boolean',
		default: false,
		description: 'Whether to return system fields',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},

	// Record operations - Get Pivot
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Report ID',
		name: 'reportId',
		type: 'string',
		default: '',
		description: 'Report ID for saved pivot configuration',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Columns',
		name: 'columns',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of column field configurations',
		placeholder: '[{"controlId": "field_id"}]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Lines',
		name: 'lines',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of line field configurations',
		placeholder: '[{"controlId": "field_id"}]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Values',
		name: 'values',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of value field configurations',
		placeholder: '[{"controlId": "field_id", "summaryType": 1}]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'json',
		default: '[]',
		description: 'Filter conditions for pivot data',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Sorts',
		name: 'sorts',
		type: 'json',
		default: '[]',
		description: 'Sort conditions for pivot data',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Page Size',
		name: 'pageSize',
		type: 'number',
		default: 100,
		description: 'Number of records per page',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Page Index',
		name: 'pageIndex',
		type: 'number',
		default: 1,
		description: 'Page number (starts from 1)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},

	// Record operations - Get Share Link
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getShareLink'],
			},
		},
	},
	{
		...recordIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getShareLink'],
			},
		},
	},
	{
		displayName: 'Expired In (Seconds)',
		name: 'expiredIn',
		type: 'number',
		default: 0,
		description: 'Link validity period in seconds (0 for permanent)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getShareLink'],
			},
		},
	},
	{
		displayName: 'Visible Fields',
		name: 'visibleFields',
		type: 'json',
		default: '[]',
		description: 'Array of visible field IDs',
		placeholder: '["field1", "field2"]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getShareLink'],
			},
		},
	},
	{
		displayName: 'Password',
		name: 'password',
		type: 'string',
		typeOptions: { password: true },
		default: '',
		description: 'Access password (leave empty for no password)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getShareLink'],
			},
		},
	},

	// Record operations - Get Logs
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getLogs'],
			},
		},
	},
	{
		...recordIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getLogs'],
			},
		},
	},
	{
		displayName: 'Page Size',
		name: 'pageSize',
		type: 'number',
		default: 50,
		description: 'Number of logs per page (max 500)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getLogs'],
			},
		},
	},
	{
		displayName: 'Page Index',
		name: 'pageIndex',
		type: 'number',
		default: 1,
		description: 'Page number (starts from 1)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getLogs'],
			},
		},
	},
	{
		displayName: 'Log Type',
		name: 'logType',
		type: 'options',
		options: [
			{
				name: 'All Types',
				value: '',
			},
			{
				name: 'Create Record',
				value: '1',
			},
			{
				name: 'Delete Record',
				value: '3',
			},
			{
				name: 'Restore Record',
				value: '4',
			},
			{
				name: 'Update Record',
				value: '2',
			},
			{
				name: 'Workflow Operation',
				value: '5',
			},
		],
		default: '',
		description: 'Filter by log type',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getLogs'],
			},
		},
	},
	{
		displayName: 'Start Date',
		name: 'startDate',
		type: 'string',
		default: '',
		description: 'Start date filter (YYYY-MM-DD)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getLogs'],
			},
		},
	},
	{
		displayName: 'End Date',
		name: 'endDate',
		type: 'string',
		default: '',
		description: 'End date filter (YYYY-MM-DD)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getLogs'],
			},
		},
	},
	{
		displayName: 'Operator ID',
		name: 'operatorId',
		type: 'string',
		default: '',
		description: 'Filter by operator user ID',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getLogs'],
			},
		},
	},

	// Record operations - Get Discussions
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getDiscussions'],
			},
		},
	},
	{
		...recordIdField,
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getDiscussions'],
			},
		},
	},
	{
		displayName: 'Page Size',
		name: 'pageSize',
		type: 'number',
		default: 20,
		description: 'Number of discussions per page',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getDiscussions'],
			},
		},
	},
	{
		displayName: 'Page Index',
		name: 'pageIndex',
		type: 'number',
		default: 1,
		description: 'Page number (starts from 1)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getDiscussions'],
			},
		},
	},
	{
		displayName: 'Sort Type',
		name: 'sortType',
		type: 'options',
		options: [
			{
				name: 'Latest First',
				value: 1,
			},
			{
				name: 'Oldest First',
				value: 2,
			},
		],
		default: 1,
		description: 'Sort order for discussions',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getDiscussions'],
			},
		},
	},
	{
		displayName: 'Discussion Type',
		name: 'discussionType',
		type: 'options',
		options: [
			{
				name: 'All',
				value: 0,
			},
			{
				name: 'Comments',
				value: 1,
			},
			{
				name: 'System Messages',
				value: 2,
			},
		],
		default: 0,
		description: 'Type of discussions to retrieve',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getDiscussions'],
			},
		},
	},
	{
		displayName: 'Keywords',
		name: 'keywords',
		type: 'string',
		default: '',
		description: 'Search keywords in discussions',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getDiscussions'],
			},
		},
	},

	// Worksheet operations - Create
	{
		displayName: 'Worksheet Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		description: 'Name of the worksheet',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Alias',
		name: 'alias',
		type: 'string',
		default: '',
		description: 'Worksheet alias/identifier',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Description',
		name: 'desc',
		type: 'string',
		default: '',
		description: 'Worksheet description',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Icon URL',
		name: 'iconUrl',
		type: 'string',
		default: '',
		description: 'URL for worksheet icon',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Icon Color',
		name: 'iconColor',
		type: 'color',
		default: '',
		description: 'Hex color code for icon (e.g., #FF0000)',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Allow Add Records',
		name: 'allowAdd',
		type: 'boolean',
		default: true,
		description: 'Whether to allow adding records',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Allow Edit Records',
		name: 'allowEdit',
		type: 'boolean',
		default: true,
		description: 'Whether to allow editing records',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Allow Delete Records',
		name: 'allowDelete',
		type: 'boolean',
		default: true,
		description: 'Whether to allow deleting records',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Template',
		name: 'template',
		type: 'json',
		default: '',
		description: 'Worksheet template configuration with controls',
		placeholder: '{"controls": [{"type": 2, "controlName": "Field Name"}]}',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['create'],
			},
		},
	},

	// Worksheet operations - Get Structure
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['get'],
			},
		},
	},
	{
		displayName: 'Get Rules',
		name: 'getRules',
		type: 'boolean',
		default: false,
		description: 'Whether to include field rules in response',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['get'],
			},
		},
	},
	{
		displayName: 'Get Template',
		name: 'getTemplate',
		type: 'boolean',
		default: false,
		description: 'Whether to include template information',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['get'],
			},
		},
	},
	{
		displayName: 'Get Views',
		name: 'getViews',
		type: 'boolean',
		default: false,
		description: 'Whether to include view information',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['get'],
			},
		},
	},

	// Worksheet operations - Update
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Worksheet Name',
		name: 'name',
		type: 'string',
		default: '',
		description: 'Updated name of the worksheet',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Alias',
		name: 'alias',
		type: 'string',
		default: '',
		description: 'Updated worksheet alias/identifier',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Description',
		name: 'desc',
		type: 'string',
		default: '',
		description: 'Updated worksheet description',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Icon URL',
		name: 'iconUrl',
		type: 'string',
		default: '',
		description: 'Updated URL for worksheet icon',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Icon Color',
		name: 'iconColor',
		type: 'color',
		default: '',
		description: 'Updated hex color code for icon',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Allow Add Records',
		name: 'allowAdd',
		type: 'boolean',
		default: false,
		description: 'Whether to allow adding records',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Allow Edit Records',
		name: 'allowEdit',
		type: 'boolean',
		default: false,
		description: 'Whether to allow editing records',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Allow Delete Records',
		name: 'allowDelete',
		type: 'boolean',
		default: false,
		description: 'Whether to allow deleting records',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Advanced Settings',
		name: 'advancedSetting',
		type: 'json',
		default: '',
		description: 'Advanced worksheet settings',
		placeholder: '{"enableWorkflow": true, "enableDiscuss": true}',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},

	// Worksheet operations - Delete
	{
		...worksheetIdField,
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['delete'],
			},
		},
	},
	{
		displayName: 'Delete Type',
		name: 'deleteType',
		type: 'options',
		options: [
			{
				name: 'Soft Delete',
				value: 'soft',
			},
			{
				name: 'Hard Delete',
				value: 'hard',
			},
		],
		default: 'soft',
		description: 'Type of deletion (soft can be recovered, hard is permanent)',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['delete'],
			},
		},
	},

	// Workflow operations fields
	{
		displayName: 'Process ID',
		name: 'processId',
		type: 'string',
		required: true,
		default: '',
		description: 'The ID of the workflow process',
		displayOptions: {
			show: {
				resource: ['workflow'],
				operation: ['get', 'trigger'],
			},
		},
	},
	{
		displayName: 'Input Parameters',
		name: 'inputParameters',
		type: 'json',
		default: '{}',
		description: 'Input parameters for workflow trigger',
		placeholder: '{"field1": "value1", "field2": "value2"}',
		displayOptions: {
			show: {
				resource: ['workflow'],
				operation: ['trigger'],
			},
		},
	},

	// OptionSet operations fields
	{
		displayName: 'OptionSet ID',
		name: 'optionSetId',
		type: 'string',
		required: true,
		default: '',
		description: 'The ID of the option set',
		displayOptions: {
			show: {
				resource: ['optionSet'],
				operation: ['update', 'delete'],
			},
		},
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		description: 'Name of the option set',
		displayOptions: {
			show: {
				resource: ['optionSet'],
				operation: ['create', 'update'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of option objects',
		placeholder: '[{"value": "Option 1", "index": 1, "color": "#C3F2F2", "score": "1"}]',
		displayOptions: {
			show: {
				resource: ['optionSet'],
				operation: ['create', 'update'],
			},
		},
	},
	{
		displayName: 'Enable Color',
		name: 'enableColor',
		type: 'boolean',
		default: false,
		description: 'Whether to enable colors for options',
		displayOptions: {
			show: {
				resource: ['optionSet'],
				operation: ['create', 'update'],
			},
		},
	},
	{
		displayName: 'Enable Score',
		name: 'enableScore',
		type: 'boolean',
		default: false,
		description: 'Whether to enable scores for options',
		displayOptions: {
			show: {
				resource: ['optionSet'],
				operation: ['create', 'update'],
			},
		},
	},

	// Role operations fields
	{
		displayName: 'Role ID',
		name: 'roleId',
		type: 'string',
		required: true,
		default: '',
		description: 'The ID of the role',
		displayOptions: {
			show: {
				resource: ['role'],
				operation: ['delete', 'addMember', 'removeMember'],
			},
		},
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		description: 'Name of the role',
		displayOptions: {
			show: {
				resource: ['role'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Description',
		name: 'description',
		type: 'string',
		default: '',
		description: 'Description of the role',
		displayOptions: {
			show: {
				resource: ['role'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'User IDs',
		name: 'userIds',
		type: 'json',
		default: '[]',
		description: 'Array of user IDs to add/remove',
		placeholder: '["user1", "user2"]',
		displayOptions: {
			show: {
				resource: ['role'],
				operation: ['addMember', 'removeMember'],
			},
		},
	},
	{
		displayName: 'Department IDs',
		name: 'departmentIds',
		type: 'json',
		default: '[]',
		description: 'Array of department IDs to add/remove',
		placeholder: '["dept1", "dept2"]',
		displayOptions: {
			show: {
				resource: ['role'],
				operation: ['addMember', 'removeMember'],
			},
		},
	},
	{
		displayName: 'Department Tree IDs',
		name: 'departmentTreeIds',
		type: 'json',
		default: '[]',
		description: 'Array of department tree IDs to add/remove',
		placeholder: '["tree1", "tree2"]',
		displayOptions: {
			show: {
				resource: ['role'],
				operation: ['addMember', 'removeMember'],
			},
		},
	},
	{
		displayName: 'Job IDs',
		name: 'jobIds',
		type: 'json',
		default: '[]',
		description: 'Array of job IDs to add/remove',
		placeholder: '["job1", "job2"]',
		displayOptions: {
			show: {
				resource: ['role'],
				operation: ['addMember', 'removeMember'],
			},
		},
	},
	{
		displayName: 'Organization Role IDs',
		name: 'orgRoleIds',
		type: 'json',
		default: '[]',
		description: 'Array of organization role IDs to add/remove',
		placeholder: '["orgRole1", "orgRole2"]',
		displayOptions: {
			show: {
				resource: ['role'],
				operation: ['addMember', 'removeMember'],
			},
		},
	},

	// PublicQuery operations fields
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		default: '',
		description: 'Name to search for (exact match)',
		displayOptions: {
			show: {
				resource: ['publicQuery'],
				operation: ['searchMember', 'searchDepartment'],
			},
		},
	},
	{
		displayName: 'Region ID',
		name: 'id',
		type: 'string',
		default: '',
		description: 'Region ID to get sub-regions',
		displayOptions: {
			show: {
				resource: ['publicQuery'],
				operation: ['getRegion'],
			},
		},
	},
	{
		displayName: 'Search',
		name: 'search',
		type: 'string',
		default: '',
		description: 'Search term for region names',
		displayOptions: {
			show: {
				resource: ['publicQuery'],
				operation: ['getRegion'],
			},
		},
	},
];