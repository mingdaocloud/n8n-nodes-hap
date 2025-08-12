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
	description: 'The row ID of the record',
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
		displayName: 'Fields',
		name: 'fields',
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
		displayName: 'Fields',
		name: 'fields',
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
		displayName: 'Records',
		name: 'records',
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
		displayName: 'Fields',
		name: 'fields',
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
		required: true,
		default: '[]',
		description: 'Array of row record IDs to delete',
		placeholder: '["row_id_1", "row_id_2"]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['batchDelete'],
			},
		},
	},
	{
		displayName: 'Permanent',
		name: 'permanent',
		type: 'boolean',
		default: false,
		description: 'Whether to permanently delete (true: permanent, false: soft delete). Permanent deletion cannot be recovered!.',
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
		required: true,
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
		required: true,
		default: 100,
		description: 'Number of records per page (max 1000)',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'View ID',
		name: 'viewId',
		type: 'string',
		default: '',
		description: 'View ID to filter records',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Fields',
		name: 'fields',
		type: 'json',
		default: '[]',
		description: 'Array of field IDs to return (empty for all)',
		placeholder: '["field1", "field2"]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Filter',
		name: 'filter',
		type: 'json',
		default: '',
		description: 'Filter conditions object. Structure: {"type": "group|condition", "logic": "AND|OR", "children": [...]} for groups, or {"type": "condition", "field": "field_id", "operator": "eq|ne|gt|ge|lt|le|in|notin|contains|notcontains|concurrent|belongsto|notbelongsto|startswith|notstartswith|endswith|notendswith|between|notbetween|isempty|isnotempty", "value": "..."} for conditions. Maximum 2 nesting levels. Children must be same type (all group or all condition). Examples: Simple condition: {"type": "condition", "field": "price", "operator": "gt", "value": 100}. Group with AND logic: {"type": "group", "logic": "AND", "children": [{"type": "condition", "field": "name", "operator": "startswith", "value": "Zhang"}, {"type": "condition", "field": "date", "operator": "between", "value": ["2025-01-01", "2025-01-31"]}]}. Nested groups: {"type": "group", "logic": "AND", "children": [{"type": "group", "logic": "AND", "children": [{"type": "condition", "field": "name", "operator": "startswith", "value": "Zhang"}]}, {"type": "group", "logic": "OR", "children": [{"type": "condition", "field": "department", "operator": "contains", "value": ["Sales", "Marketing"]}]}]}.',
		placeholder: '{"type": "group", "logic": "AND", "children": [{"type": "condition", "field": "name", "operator": "startswith", "value": "张"}, {"type": "condition", "field": "date", "operator": "between", "value": ["2025-01-01", "2025-01-31"]}]}',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Sorts',
		name: 'sorts',
		type: 'json',
		default: '[]',
		description: 'Array of sort configurations',
		placeholder: '[{"field": "field_id", "isAsc": false}]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Search',
		name: 'search',
		type: 'string',
		default: '',
		description: 'Keyword for fuzzy search',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Table View',
		name: 'tableView',
		type: 'boolean',
		default: false,
		description: 'Whether to return data in table view format',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Use Field ID as Key',
		name: 'useFieldIdAsKey',
		type: 'boolean',
		default: false,
		description: 'Whether to use field ID instead of alias as key',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Include Total Count',
		name: 'includeTotalCount',
		type: 'boolean',
		default: false,
		description: 'Whether to include total record count in response',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getAll'],
			},
		},
	},
	{
		displayName: 'Include System Fields',
		name: 'includeSystemFields',
		type: 'boolean',
		default: false,
		description: 'Whether to include system fields in response',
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
		displayName: 'Columns',
		name: 'columns',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of column field configurations',
		placeholder: '[{"field": "field_id"}]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Rows',
		name: 'rows',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of row field configurations',
		placeholder: '[{"field": "field_id"}]',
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
		placeholder: '[{"field": "field_id", "aggregation": "SUM"}]',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Filter',
		name: 'filter',
		type: 'json',
		default: '',
		description: 'Filter conditions object. Structure: {"type": "group|condition", "logic": "AND|OR", "children": [...]} for groups, or {"type": "condition", "field": "field_id", "operator": "eq|ne|gt|ge|lt|le|in|notin|contains|notcontains|concurrent|belongsto|notbelongsto|startswith|notstartswith|endswith|notendswith|between|notbetween|isempty|isnotempty", "value": "..."} for conditions. Maximum 2 nesting levels. Children must be same type (all group or all condition). Examples: Simple condition: {"type": "condition", "field": "price", "operator": "gt", "value": 100}. Group with AND logic: {"type": "group", "logic": "AND", "children": [{"type": "condition", "field": "name", "operator": "startswith", "value": "Zhang"}, {"type": "condition", "field": "date", "operator": "between", "value": ["2025-01-01", "2025-01-31"]}]}. Nested groups: {"type": "group", "logic": "AND", "children": [{"type": "group", "logic": "AND", "children": [{"type": "condition", "field": "name", "operator": "startswith", "value": "Zhang"}]}, {"type": "group", "logic": "OR", "children": [{"type": "condition", "field": "department", "operator": "contains", "value": ["Sales", "Marketing"]}]}]}.',
		placeholder: '{"type": "group", "logic": "AND", "children": [{"type": "condition", "field": "department_name", "operator": "contains", "value": ["销售部", "市场部"]}, {"type": "condition", "field": "department_id", "operator": "belongsto", "value": ["华北大区ID"]}]}',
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
	{
		displayName: 'View ID',
		name: 'viewId',
		type: 'string',
		default: '',
		description: 'View ID to apply view filters',
		displayOptions: {
			show: {
				resource: ['record'],
				operation: ['getPivot'],
			},
		},
	},
	{
		displayName: 'Include Summary',
		name: 'includeSummary',
		type: 'boolean',
		default: false,
		description: 'Whether to include summary row in response',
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
		displayName: 'Section ID',
		name: 'sectionId',
		type: 'string',
		default: '',
		description: 'Group/section ID for the worksheet',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Fields',
		name: 'fields',
		type: 'json',
		required: true,
		default: '[]',
		description: 'Array of field objects to create in the worksheet',
		placeholder: '[{"name": "Field Name", "type": 2, "required": true, "isTitle": true}]',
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
		displayName: 'Section ID',
		name: 'sectionId',
		type: 'string',
		default: '',
		description: 'Updated group/section ID for the worksheet',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Add Fields',
		name: 'addFields',
		type: 'json',
		default: '[]',
		description: 'Array of new fields to add to the worksheet',
		placeholder: '[{"name": "New Field", "type": 2, "required": true}]',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Edit Fields',
		name: 'editFields',
		type: 'json',
		default: '[]',
		description: 'Array of existing fields to edit (must include field ID)',
		placeholder: '[{"ID": "field_id", "name": "Updated Field Name"}]',
		displayOptions: {
			show: {
				resource: ['worksheet'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Remove Fields',
		name: 'removeFields',
		type: 'json',
		default: '[]',
		description: 'Array of field IDs to remove from the worksheet',
		placeholder: '["field_id_1", "field_id_2"]',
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
				operation: ['get', 'delete', 'addMember', 'removeMember'],
			},
		},
	},
	{
		displayName: 'User ID',
		name: 'userId',
		type: 'string',
		required: true,
		default: '',
		description: 'The ID of the user to remove from all roles',
		displayOptions: {
			show: {
				resource: ['role'],
				operation: ['leaveAll'],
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
