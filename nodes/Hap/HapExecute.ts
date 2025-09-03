import {
	IExecuteFunctions,
	IHttpRequestMethods,
	IHttpRequestOptions,
	INodeExecutionData,
} from 'n8n-workflow';

export class HapExecute {
	private static async getBaseUrl(this: IExecuteFunctions): Promise<string> {
		const credentials = await this.getCredentials('hapApi');
		if (!credentials.domain) {
			throw new Error('Domain is required in HAP API credentials');
		}
		if (typeof credentials.domain !== 'string' || !credentials.domain.startsWith('http')) {
			throw new Error(
				`Invalid domain format: ${credentials.domain}. Must start with http:// or https://`,
			);
		}
		return (credentials.domain as string).replace(/\/$/, ''); // Remove trailing slash
	}

	static async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;

				let responseData: any;

				if (resource === 'application') {
					responseData = await HapExecute.executeApplication.call(this, operation, i);
				} else if (resource === 'record') {
					responseData = await HapExecute.executeRecord.call(this, operation, i);
				} else if (resource === 'worksheet') {
					responseData = await HapExecute.executeWorksheet.call(this, operation, i);
				} else if (resource === 'workflow') {
					responseData = await HapExecute.executeWorkflow.call(this, operation, i);
				} else if (resource === 'optionSet') {
					responseData = await HapExecute.executeOptionSet.call(this, operation, i);
				} else if (resource === 'role') {
					responseData = await HapExecute.executeRole.call(this, operation, i);
				} else if (resource === 'publicQuery') {
					responseData = await HapExecute.executePublicQuery.call(this, operation, i);
				} else {
					throw new Error(`Unknown resource: ${resource}`);
				}

				if (Array.isArray(responseData)) {
					returnData.push(...responseData.map((item) => ({ json: item })));
				} else {
					returnData.push({ json: responseData });
				}
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {},
						error: error.message,
					});
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}

	private static async executeApplication(
		this: IExecuteFunctions,
		operation: string,
		itemIndex: number,
	) {
		if (operation === 'get') {
			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		throw new Error(`Unknown application operation: ${operation}`);
	}

	private static async executeRecord(
		this: IExecuteFunctions,
		operation: string,
		itemIndex: number,
	) {
		const worksheetId = this.getNodeParameter('worksheetId', itemIndex) as string;

		if (operation === 'create') {
			const fields = this.getNodeParameter('fields', itemIndex) as string;
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;

			let parsedFields;
			try {
				parsedFields = typeof fields === 'string' ? JSON.parse(fields) : fields;
			} catch (error) {
				throw new Error('Invalid JSON in fields parameter');
			}

			const body: any = {
				triggerWorkflow,
				fields: parsedFields,
			};

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'get') {
			const recordId = this.getNodeParameter('recordId', itemIndex) as string;
			const includeSystemFields = this.getNodeParameter(
				'includeSystemFields',
				itemIndex,
				false,
			) as boolean;

			const qs: any = {};
			if (includeSystemFields) {
				qs.includeSystemFields = true;
			}

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/${recordId}`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'update') {
			const recordId = this.getNodeParameter('recordId', itemIndex) as string;
			const fields = this.getNodeParameter('fields', itemIndex) as string;
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;

			let parsedFields;
			try {
				parsedFields = typeof fields === 'string' ? JSON.parse(fields) : fields;
			} catch (error) {
				throw new Error('Invalid JSON in fields parameter');
			}

			const body: any = {
				fields: parsedFields,
				triggerWorkflow,
			};

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'PATCH' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/${recordId}`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'delete') {
			const recordId = this.getNodeParameter('recordId', itemIndex) as string;
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;
			const permanent = this.getNodeParameter('permanent', itemIndex, false) as boolean;

			const body: any = {
				triggerWorkflow,
				permanent,
			};

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'DELETE' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/${recordId}`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'createBatch') {
			const rows = this.getNodeParameter('rows', itemIndex) as string;
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;

			let parsedRows;
			try {
				parsedRows = typeof rows === 'string' ? JSON.parse(rows) : rows;
			} catch (error) {
				throw new Error('Invalid JSON in rows parameter');
			}

			const body: any = {
				rows: parsedRows,
				triggerWorkflow,
			};

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/batch`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'batchUpdate') {
			const rowIds = this.getNodeParameter('rowIds', itemIndex) as string;
			const fields = this.getNodeParameter('fields', itemIndex) as string;
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;

			let parsedRowIds, parsedFields;
			try {
				parsedRowIds = typeof rowIds === 'string' ? JSON.parse(rowIds) : rowIds;
				parsedFields = typeof fields === 'string' ? JSON.parse(fields) : fields;
			} catch (error) {
				throw new Error('Invalid JSON in rowIds or fields parameter');
			}

			const body: any = {
				rowIds: parsedRowIds,
				fields: parsedFields,
				triggerWorkflow,
			};

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'PATCH' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/batch`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'batchDelete') {
			const rowIds = this.getNodeParameter('rowIds', itemIndex, []) as string;
			const permanent = this.getNodeParameter('permanent', itemIndex, false) as boolean;
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;

			const parsedRowIds = typeof rowIds === 'string' ? JSON.parse(rowIds) : rowIds;

			const body: any = {
				rowIds: parsedRowIds,
				permanent,
				triggerWorkflow,
			};

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'DELETE' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/batch`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'getPivot') {
			const columns = this.getNodeParameter('columns', itemIndex) as string;
			const rows = this.getNodeParameter('rows', itemIndex) as string;
			const values = this.getNodeParameter('values', itemIndex) as string;
			const filter = this.getNodeParameter('filter', itemIndex) as string;
			const sorts = this.getNodeParameter('sorts', itemIndex) as string;
			const pageSize = this.getNodeParameter('pageSize', itemIndex, 100) as number;
			const pageIndex = this.getNodeParameter('pageIndex', itemIndex, 1) as number;
			const viewId = this.getNodeParameter('viewId', itemIndex, '') as string;
			const includeSummary = this.getNodeParameter('includeSummary', itemIndex, false) as boolean;

			let parsedColumns, parsedRows, parsedValues, parsedFilter, parsedSorts;
			try {
				parsedColumns = typeof columns === 'string' ? JSON.parse(columns) : columns;
				parsedRows = typeof rows === 'string' ? JSON.parse(rows) : rows;
				parsedValues = typeof values === 'string' ? JSON.parse(values) : values;
				parsedFilter = typeof filter === 'string' ? JSON.parse(filter) : filter;
				parsedSorts = typeof sorts === 'string' ? JSON.parse(sorts) : sorts;
			} catch (error) {
				throw new Error('Invalid JSON in columns, rows, values, filter, sorts parameter');
			}

			const body: any = {
				columns: parsedColumns,
				rows: parsedRows,
				values: parsedValues,
				pageSize,
				pageIndex,
			};

			if (viewId) body.viewId = viewId;
			if (parsedFilter) body.filter = parsedFilter;
			if (parsedSorts) body.sorts = parsedSorts;
			if (includeSummary) body.includeSummary = includeSummary;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/pivot`,
				body,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'hapApi',
				options,
			);
			return response.data || response;
		}

		if (operation === 'getRelated') {
			const recordId = this.getNodeParameter('recordId', itemIndex) as string;
			const field = this.getNodeParameter('field', itemIndex) as string;
			const pageSize = this.getNodeParameter('pageSize', itemIndex, 50) as number;
			const pageIndex = this.getNodeParameter('pageIndex', itemIndex, 1) as number;
			const isReturnSystemFields = this.getNodeParameter(
				'isReturnSystemFields',
				itemIndex,
				false,
			) as boolean;

			const qs: any = {};
			if (pageSize) qs.pageSize = pageSize;
			if (pageIndex) qs.pageIndex = pageIndex;
			if (isReturnSystemFields) qs.isReturnSystemFields = true;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/${recordId}/relations/${field}`,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'hapApi',
				options,
			);
			return response.data || response;
		}

		if (operation === 'getAll') {
			const pageIndex = this.getNodeParameter('pageIndex', itemIndex, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', itemIndex, 100) as number;
			const viewId = this.getNodeParameter('viewId', itemIndex, '') as string;
			const fields = this.getNodeParameter('fields', itemIndex, []) as string;
			const filter = this.getNodeParameter('filter', itemIndex, '') as string;
			const sorts = this.getNodeParameter('sorts', itemIndex, []) as string;
			const search = this.getNodeParameter('search', itemIndex, '') as string;
			const tableView = this.getNodeParameter('tableView', itemIndex, false) as boolean;
			const useFieldIdAsKey = this.getNodeParameter('useFieldIdAsKey', itemIndex, false) as boolean;
			const includeTotalCount = this.getNodeParameter(
				'includeTotalCount',
				itemIndex,
				false,
			) as boolean;
			const includeSystemFields = this.getNodeParameter(
				'includeSystemFields',
				itemIndex,
				false,
			) as boolean;

			let parsedFields, parseFilter, parsedSorts;
			try {
				parsedFields = fields && typeof fields === 'string' ? JSON.parse(fields) : fields;
				parseFilter = filter && typeof filter === 'string' ? JSON.parse(filter) : filter;
				parsedSorts = sorts && typeof sorts === 'string' ? JSON.parse(sorts) : sorts;
			} catch (error) {
				throw new Error('Invalid JSON in fields, filter or sorts parameter');
			}

			const body: any = {
				pageIndex,
				pageSize,
				includeSystemFields,
			};

			if (viewId) body.viewId = viewId;
			if (fields && parsedFields) body.fields = parsedFields;
			if (filter && parseFilter) body.filter = parseFilter;
			if (sorts && parsedSorts) body.sorts = parsedSorts;
			if (search) body.search = search;
			if (tableView) body.tableView = tableView;
			if (useFieldIdAsKey) body.useFieldIdAsKey = useFieldIdAsKey;
			if (includeTotalCount) body.includeTotalCount = includeTotalCount;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/list`,
				body,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'hapApi',
				options,
			);
			return response.data || response;
		}

		if (operation === 'getShareLink') {
			const recordId = this.getNodeParameter('recordId', itemIndex) as string;
			const expiredIn = this.getNodeParameter('expiredIn', itemIndex, 0) as number;
			const visibleFields = this.getNodeParameter('visibleFields', itemIndex, []) as string[];
			const password = this.getNodeParameter('password', itemIndex, '') as string;

			const body: any = {
				expiredIn,
				visibleFields,
			};

			if (password) body.password = password;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/${recordId}/share-link`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'getLogs') {
			const recordId = this.getNodeParameter('recordId', itemIndex) as string;
			const pageSize = this.getNodeParameter('pageSize', itemIndex, 50) as number;
			const pageIndex = this.getNodeParameter('pageIndex', itemIndex, 1) as number;
			const logType = this.getNodeParameter('logType', itemIndex, '') as string;
			const startDate = this.getNodeParameter('startDate', itemIndex, '') as string;
			const endDate = this.getNodeParameter('endDate', itemIndex, '') as string;
			const operatorIds = this.getNodeParameter('operatorIds', itemIndex, '[]') as string;
			const field = this.getNodeParameter('field', itemIndex, '') as string;

			const qs: any = {
				pageSize,
				pageIndex,
			};

			if (logType) qs.logType = parseInt(logType);
			if (startDate) qs.startDate = startDate;
			if (endDate) qs.endDate = endDate;
			if (operatorIds && operatorIds !== '[]') {
				try {
					const parsedOperatorIds =
						typeof operatorIds === 'string' ? JSON.parse(operatorIds) : operatorIds;
					if (parsedOperatorIds.length > 0) qs.operatorIds = parsedOperatorIds;
				} catch (error) {
					throw new Error('Invalid JSON in operatorIds parameter');
				}
			}
			if (field) qs.field = field;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/${recordId}/logs`,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'hapApi',
				options,
			);
			return response.data || response;
		}

		if (operation === 'getDiscussions') {
			const recordId = this.getNodeParameter('recordId', itemIndex) as string;
			const pageSize = this.getNodeParameter('pageSize', itemIndex, 20) as number;
			const pageIndex = this.getNodeParameter('pageIndex', itemIndex, 1) as number;
			const sortType = this.getNodeParameter('sortType', itemIndex, 1) as number;
			const discussionType = this.getNodeParameter('discussionType', itemIndex, 0) as number;
			const search = this.getNodeParameter('search', itemIndex, '') as string;
			const onlyWithAttachments = this.getNodeParameter(
				'onlyWithAttachments',
				itemIndex,
				false,
			) as boolean;

			const qs: any = {
				pageSize,
				pageIndex,
				sortType,
				discussionType,
			};

			if (search) qs.search = search;
			if (onlyWithAttachments) qs.onlyWithAttachments = onlyWithAttachments;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/${recordId}/discussions`,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(
				this,
				'hapApi',
				options,
			);
			return response.data || response;
		}

		throw new Error(`Unknown record operation: ${operation}`);
	}

	private static async executeWorksheet(
		this: IExecuteFunctions,
		operation: string,
		itemIndex: number,
	) {
		if (operation === 'create') {
			const name = this.getNodeParameter('name', itemIndex) as string;
			const alias = this.getNodeParameter('alias', itemIndex, '') as string;
			const sectionId = this.getNodeParameter('sectionId', itemIndex, '') as string;
			const fields = this.getNodeParameter('fields', itemIndex) as string;

			let parsedFields;
			try {
				parsedFields = typeof fields === 'string' ? JSON.parse(fields) : fields;
			} catch (error) {
				throw new Error('Invalid JSON in fields parameter');
			}

			const body: any = {
				name,
				fields: parsedFields,
			};

			if (alias) body.alias = alias;
			if (sectionId) body.sectionId = sectionId;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'get') {
			const worksheetId = this.getNodeParameter('worksheetId', itemIndex) as string;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'update') {
			const worksheetId = this.getNodeParameter('worksheetId', itemIndex) as string;
			const name = this.getNodeParameter('name', itemIndex, '') as string;
			const alias = this.getNodeParameter('alias', itemIndex, '') as string;
			const sectionId = this.getNodeParameter('sectionId', itemIndex, '') as string;
			const addFields = this.getNodeParameter('addFields', itemIndex, '[]') as string;
			const editFields = this.getNodeParameter('editFields', itemIndex, '[]') as string;
			const removeFields = this.getNodeParameter('removeFields', itemIndex, '[]') as string;

			const body: any = {};

			if (name) body.name = name;
			if (alias) body.alias = alias;
			if (sectionId) body.sectionId = sectionId;

			// Parse addFields if provided
			if (addFields && addFields !== '[]') {
				try {
					body.addFields = typeof addFields === 'string' ? JSON.parse(addFields) : addFields;
				} catch (error) {
					throw new Error('Invalid JSON in addFields parameter');
				}
			}

			// Parse editFields if provided
			if (editFields && editFields !== '[]') {
				try {
					body.editFields = typeof editFields === 'string' ? JSON.parse(editFields) : editFields;
				} catch (error) {
					throw new Error('Invalid JSON in editFields parameter');
				}
			}

			// Parse removeFields if provided
			if (removeFields && removeFields !== '[]') {
				try {
					body.removeFields =
						typeof removeFields === 'string' ? JSON.parse(removeFields) : removeFields;
				} catch (error) {
					throw new Error('Invalid JSON in removeFields parameter');
				}
			}

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'delete') {
			const worksheetId = this.getNodeParameter('worksheetId', itemIndex) as string;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'DELETE' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		throw new Error(`Unknown worksheet operation: ${operation}`);
	}

	private static async executeWorkflow(
		this: IExecuteFunctions,
		operation: string,
		itemIndex: number,
	) {
		if (operation === 'getAll') {
			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/workflow/processes`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'get') {
			const processId = this.getNodeParameter('processId', itemIndex) as string;
			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/workflow/processes/${processId}`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'trigger') {
			const processId = this.getNodeParameter('processId', itemIndex) as string;
			const inputParameters = this.getNodeParameter('inputParameters', itemIndex, '{}') as string;

			let parsedData;
			try {
				parsedData =
					typeof inputParameters === 'string' ? JSON.parse(inputParameters) : inputParameters;
			} catch (error) {
				throw new Error('Invalid JSON in inputParameters parameter');
			}

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/workflow/hooks/${processId}`,
				body: parsedData,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		throw new Error(`Unknown workflow operation: ${operation}`);
	}

	private static async executeOptionSet(
		this: IExecuteFunctions,
		operation: string,
		itemIndex: number,
	) {
		if (operation === 'getAll') {
			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/optionsets`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'create') {
			const name = this.getNodeParameter('name', itemIndex) as string;
			const options = this.getNodeParameter('options', itemIndex);
			const enableColor = this.getNodeParameter('enableColor', itemIndex, false) as boolean;
			const enableScore = this.getNodeParameter('enableScore', itemIndex, false) as boolean;

			let parsedOptions;
			try {
				parsedOptions = typeof options === 'string' ? JSON.parse(options) : options;
			} catch (error) {
				throw new Error('Invalid JSON in options parameter');
			}

			const body: any = {
				name,
				options: parsedOptions,
				enableColor,
				enableScore,
			};

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const requestOptions: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/optionsets`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', requestOptions);
		}

		if (operation === 'update') {
			const optionSetId = this.getNodeParameter('optionSetId', itemIndex) as string;
			const name = this.getNodeParameter('name', itemIndex) as string;
			const options = this.getNodeParameter('options', itemIndex);
			const enableColor = this.getNodeParameter('enableColor', itemIndex) as boolean;
			const enableScore = this.getNodeParameter('enableScore', itemIndex) as boolean;

			let parsedOptions;
			try {
				parsedOptions = typeof options === 'string' ? JSON.parse(options) : options;
			} catch (error) {
				throw new Error('Invalid JSON in options parameter');
			}

			const body: any = {
				name,
				options: parsedOptions,
				enableColor,
				enableScore,
			};

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const requestOptions: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/optionsets/${optionSetId}`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', requestOptions);
		}

		if (operation === 'delete') {
			const optionSetId = this.getNodeParameter('optionSetId', itemIndex) as string;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'DELETE' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/optionsets/${optionSetId}`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		throw new Error(`Unknown option set operation: ${operation}`);
	}

	private static async executeRole(this: IExecuteFunctions, operation: string, itemIndex: number) {
		if (operation === 'getAll') {
			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/roles`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'create') {
			const name = this.getNodeParameter('name', itemIndex) as string;
			const description = this.getNodeParameter('description', itemIndex, '') as string;

			const body: any = {
				name,
			};

			if (description) body.description = description;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/roles`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'delete') {
			const roleId = this.getNodeParameter('roleId', itemIndex) as string;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'DELETE' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/roles/${roleId}`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'addMember') {
			const roleId = this.getNodeParameter('roleId', itemIndex) as string;
			const userIds = this.getNodeParameter('userIds', itemIndex, '[]') as string;
			const departmentIds = this.getNodeParameter('departmentIds', itemIndex, '[]') as string;
			const departmentTreeIds = this.getNodeParameter(
				'departmentTreeIds',
				itemIndex,
				'[]',
			) as string;
			const jobIds = this.getNodeParameter('jobIds', itemIndex, '[]') as string;
			const orgRoleIds = this.getNodeParameter('orgRoleIds', itemIndex, '[]') as string;

			let parsedUserIds,
				parsedDepartmentIds,
				parsedDepartmentTreeIds,
				parsedJobIds,
				parsedOrgRoleIds;
			try {
				parsedUserIds = typeof userIds === 'string' ? JSON.parse(userIds) : userIds;
				parsedDepartmentIds =
					typeof departmentIds === 'string' ? JSON.parse(departmentIds) : departmentIds;
				parsedDepartmentTreeIds =
					typeof departmentTreeIds === 'string' ? JSON.parse(departmentTreeIds) : departmentTreeIds;
				parsedJobIds = typeof jobIds === 'string' ? JSON.parse(jobIds) : jobIds;
				parsedOrgRoleIds = typeof orgRoleIds === 'string' ? JSON.parse(orgRoleIds) : orgRoleIds;
			} catch (error) {
				throw new Error('Invalid JSON in role member parameters');
			}

			const body: any = {
				userIds: parsedUserIds,
				departmentIds: parsedDepartmentIds,
				departmentTreeIds: parsedDepartmentTreeIds,
				jobIds: parsedJobIds,
				orgRoleIds: parsedOrgRoleIds,
			};

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/roles/${roleId}/members`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'removeMember') {
			const roleId = this.getNodeParameter('roleId', itemIndex) as string;
			const userIds = this.getNodeParameter('userIds', itemIndex, '[]') as string;
			const departmentIds = this.getNodeParameter('departmentIds', itemIndex, '[]') as string;
			const departmentTreeIds = this.getNodeParameter(
				'departmentTreeIds',
				itemIndex,
				'[]',
			) as string;
			const jobIds = this.getNodeParameter('jobIds', itemIndex, '[]') as string;
			const orgRoleIds = this.getNodeParameter('orgRoleIds', itemIndex, '[]') as string;

			let parsedUserIds,
				parsedDepartmentIds,
				parsedDepartmentTreeIds,
				parsedJobIds,
				parsedOrgRoleIds;
			try {
				parsedUserIds = typeof userIds === 'string' ? JSON.parse(userIds) : userIds;
				parsedDepartmentIds =
					typeof departmentIds === 'string' ? JSON.parse(departmentIds) : departmentIds;
				parsedDepartmentTreeIds =
					typeof departmentTreeIds === 'string' ? JSON.parse(departmentTreeIds) : departmentTreeIds;
				parsedJobIds = typeof jobIds === 'string' ? JSON.parse(jobIds) : jobIds;
				parsedOrgRoleIds = typeof orgRoleIds === 'string' ? JSON.parse(orgRoleIds) : orgRoleIds;
			} catch (error) {
				throw new Error('Invalid JSON in role member parameters');
			}

			const body: any = {
				userIds: parsedUserIds,
				departmentIds: parsedDepartmentIds,
				departmentTreeIds: parsedDepartmentTreeIds,
				jobIds: parsedJobIds,
				orgRoleIds: parsedOrgRoleIds,
			};

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'DELETE' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/roles/${roleId}/members`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		throw new Error(`Unknown role operation: ${operation}`);
	}

	private static async executePublicQuery(
		this: IExecuteFunctions,
		operation: string,
		itemIndex: number,
	) {
		if (operation === 'searchMember') {
			const name = this.getNodeParameter('name', itemIndex, '') as string;

			const qs: any = {};
			if (name) qs.name = name;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/users/lookup`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'searchDepartment') {
			const name = this.getNodeParameter('name', itemIndex, '') as string;

			const qs: any = {};
			if (name) qs.name = name;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/departments/lookup`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'getRegion') {
			const id = this.getNodeParameter('id', itemIndex, '') as string;
			const search = this.getNodeParameter('search', itemIndex, '') as string;

			const qs: any = {};
			if (id) qs.id = id;
			if (search) qs.search = search;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/regions`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		throw new Error(`Unknown public query operation: ${operation}`);
	}
}
