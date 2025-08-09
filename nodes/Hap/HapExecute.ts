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
			throw new Error(`Invalid domain format: ${credentials.domain}. Must start with http:// or https://`);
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
					returnData.push(...responseData.map(item => ({ json: item })));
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

	private static async executeApplication(this: IExecuteFunctions, operation: string, itemIndex: number) {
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

	private static async executeRecord(this: IExecuteFunctions, operation: string, itemIndex: number) {
		const worksheetId = this.getNodeParameter('worksheetId', itemIndex) as string;

		if (operation === 'create') {
			const recordData = this.getNodeParameter('recordData', itemIndex) as string;
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;
			
			let parsedFields;
			try {
				parsedFields = typeof recordData === 'string' ? JSON.parse(recordData) : recordData;
			} catch (error) {
				throw new Error('Invalid JSON in recordData parameter');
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
			const includeSystemFields = this.getNodeParameter('includeSystemFields', itemIndex, false) as boolean;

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
			const updateData = this.getNodeParameter('updateData', itemIndex) as string;
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;
			
			let parsedFields;
			try {
				parsedFields = typeof updateData === 'string' ? JSON.parse(updateData) : updateData;
			} catch (error) {
				throw new Error('Invalid JSON in updateData parameter');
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
			const recordsData = this.getNodeParameter('recordsData', itemIndex) as string;
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;
			
			let parsedRows;
			try {
				parsedRows = typeof recordsData === 'string' ? JSON.parse(recordsData) : recordsData;
			} catch (error) {
				throw new Error('Invalid JSON in recordsData parameter');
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
			const updateData = this.getNodeParameter('updateData', itemIndex) as string;
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;
			
			let parsedRowIds, parsedFields;
			try {
				parsedRowIds = typeof rowIds === 'string' ? JSON.parse(rowIds) : rowIds;
				parsedFields = typeof updateData === 'string' ? JSON.parse(updateData) : updateData;
			} catch (error) {
				throw new Error('Invalid JSON in rowIds or updateData parameter');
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
			const isAll = this.getNodeParameter('isAll', itemIndex, false) as boolean;
			const excludeRowIds = this.getNodeParameter('excludeRowIds', itemIndex, []) as string;
			const filters = this.getNodeParameter('filters', itemIndex, []) as any[];
			const triggerWorkflow = this.getNodeParameter('triggerWorkflow', itemIndex, true) as boolean;
			const deleteType = this.getNodeParameter('deleteType', itemIndex, 'soft') as string;

			const body: any = {
				triggerWorkflow,
				deleteType,
			};

			if (isAll) {
				body.isAll = true;
				if (excludeRowIds) {
					const parsedExcludeIds = typeof excludeRowIds === 'string' ? JSON.parse(excludeRowIds) : excludeRowIds;
					body.excludeRowIds = parsedExcludeIds;
				}
				if (filters && filters.length > 0) {
					body.filters = filters;
				}
			} else {
				const parsedRowIds = typeof rowIds === 'string' ? JSON.parse(rowIds) : rowIds;
				body.rowIds = parsedRowIds;
			}


			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'DELETE' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/batch`,
				body,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'getPivot') {
			const reportId = this.getNodeParameter('reportId', itemIndex, '') as string;
			const columns = this.getNodeParameter('columns', itemIndex) as string;
			const lines = this.getNodeParameter('lines', itemIndex) as string;
			const values = this.getNodeParameter('values', itemIndex) as string;
			const filters = this.getNodeParameter('filters', itemIndex, []) as any[];
			const sorts = this.getNodeParameter('sorts', itemIndex, []) as any[];
			const pageSize = this.getNodeParameter('pageSize', itemIndex, 100) as number;
			const pageIndex = this.getNodeParameter('pageIndex', itemIndex, 1) as number;

			let parsedColumns, parsedLines, parsedValues;
			try {
				parsedColumns = typeof columns === 'string' ? JSON.parse(columns) : columns;
				parsedLines = typeof lines === 'string' ? JSON.parse(lines) : lines;
				parsedValues = typeof values === 'string' ? JSON.parse(values) : values;
			} catch (error) {
				throw new Error('Invalid JSON in columns, lines, or values parameter');
			}

			const body: any = {
				columns: parsedColumns,
				lines: parsedLines,
				values: parsedValues,
				pageSize,
				pageIndex,
			};

			if (reportId) body.reportId = reportId;
			if (filters && filters.length > 0) body.filters = filters;
			if (sorts && sorts.length > 0) body.sorts = sorts;


			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/report/v3/app/worksheets/${worksheetId}/rows/pivot`,
				body,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
			return response.data || response;
		}

		if (operation === 'getRelated') {
			const recordId = this.getNodeParameter('recordId', itemIndex) as string;
			const field = this.getNodeParameter('field', itemIndex) as string;
			const pageSize = this.getNodeParameter('pageSize', itemIndex, 50) as number;
			const pageIndex = this.getNodeParameter('pageIndex', itemIndex, 1) as number;
			const isReturnSystemFields = this.getNodeParameter('isReturnSystemFields', itemIndex, false) as boolean;

			const qs: any = {};
			if (pageSize) qs.pageSize = pageSize;
			if (pageIndex) qs.pageIndex = pageIndex;
			if (isReturnSystemFields) qs.isReturnSystemFields = true;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/${recordId}/relations/${field}`,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
			return response.data || response;
		}

		if (operation === 'getAll') {
			const pageIndex = this.getNodeParameter('pageIndex', itemIndex, 1) as number;
			const pageSize = this.getNodeParameter('pageSize', itemIndex, 50) as number;
			const sortField = this.getNodeParameter('sortField', itemIndex, '') as string;
			const sortOrder = this.getNodeParameter('sortOrder', itemIndex, 'asc') as string;
			const filters = this.getNodeParameter('filters', itemIndex, []) as any[];
			const isReturnSystemFields = this.getNodeParameter('isReturnSystemFields', itemIndex, false) as boolean;

			const body: any = {
				pageIndex,
				pageSize,
				isReturnSystemFields,
			};

			if (sortField) {
				body.sortField = sortField;
				body.sortOrder = sortOrder;
			}

			if (filters && filters.length > 0) {
				body.filters = filters;
			}


			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/list`,
				body,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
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
			const operatorId = this.getNodeParameter('operatorId', itemIndex, '') as string;

			const qs: any = {
				pageSize,
				pageIndex,
			};

			if (logType) qs.logType = parseInt(logType);
			if (startDate) qs.startDate = startDate;
			if (endDate) qs.endDate = endDate;
			if (operatorId) qs.operatorId = operatorId;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/${recordId}/logs`,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
			return response.data || response;
		}

		if (operation === 'getDiscussions') {
			const recordId = this.getNodeParameter('recordId', itemIndex) as string;
			const pageSize = this.getNodeParameter('pageSize', itemIndex, 20) as number;
			const pageIndex = this.getNodeParameter('pageIndex', itemIndex, 1) as number;
			const sortType = this.getNodeParameter('sortType', itemIndex, 1) as number;
			const discussionType = this.getNodeParameter('discussionType', itemIndex, 0) as number;
			const keywords = this.getNodeParameter('keywords', itemIndex, '') as string;

			const qs: any = {
				pageSize,
				pageIndex,
				sortType,
				discussionType,
			};

			if (keywords) qs.keywords = keywords;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}/rows/${recordId}/discussions`,
			};

			const response = await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
			return response.data || response;
		}

		throw new Error(`Unknown record operation: ${operation}`);
	}

	private static async executeWorksheet(this: IExecuteFunctions, operation: string, itemIndex: number) {
		if (operation === 'create') {
			const name = this.getNodeParameter('name', itemIndex) as string;
			const alias = this.getNodeParameter('alias', itemIndex, '') as string;
			const desc = this.getNodeParameter('desc', itemIndex, '') as string;
			const iconUrl = this.getNodeParameter('iconUrl', itemIndex, '') as string;
			const iconColor = this.getNodeParameter('iconColor', itemIndex, '') as string;
			const allowAdd = this.getNodeParameter('allowAdd', itemIndex, true) as boolean;
			const allowEdit = this.getNodeParameter('allowEdit', itemIndex, true) as boolean;
			const allowDelete = this.getNodeParameter('allowDelete', itemIndex, true) as boolean;
			const template = this.getNodeParameter('template', itemIndex, '') as string;

			const body: any = {
				name,
				allowAdd,
				allowEdit,
				allowDelete,
			};

			if (alias) body.alias = alias;
			if (desc) body.desc = desc;
			if (iconUrl) body.iconUrl = iconUrl;
			if (iconColor) body.iconColor = iconColor;
			
			if (template) {
				try {
					body.template = typeof template === 'string' ? JSON.parse(template) : template;
				} catch (error) {
					throw new Error('Invalid JSON in template parameter');
				}
			}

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
			const getRules = this.getNodeParameter('getRules', itemIndex, false) as boolean;
			const getTemplate = this.getNodeParameter('getTemplate', itemIndex, false) as boolean;
			const getViews = this.getNodeParameter('getViews', itemIndex, false) as boolean;

			const qs: any = {};
			if (getRules) qs.getRules = true;
			if (getTemplate) qs.getTemplate = true;
			if (getViews) qs.getViews = true;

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
			const desc = this.getNodeParameter('desc', itemIndex, '') as string;
			const iconUrl = this.getNodeParameter('iconUrl', itemIndex, '') as string;
			const iconColor = this.getNodeParameter('iconColor', itemIndex, '') as string;
			const allowAdd = this.getNodeParameter('allowAdd', itemIndex, null) as boolean;
			const allowEdit = this.getNodeParameter('allowEdit', itemIndex, null) as boolean;
			const allowDelete = this.getNodeParameter('allowDelete', itemIndex, null) as boolean;
			const advancedSetting = this.getNodeParameter('advancedSetting', itemIndex, '') as string;

			const body: any = {};

			if (name) body.name = name;
			if (alias) body.alias = alias;
			if (desc) body.desc = desc;
			if (iconUrl) body.iconUrl = iconUrl;
			if (iconColor) body.iconColor = iconColor;
			if (allowAdd !== null) body.allowAdd = allowAdd;
			if (allowEdit !== null) body.allowEdit = allowEdit;
			if (allowDelete !== null) body.allowDelete = allowDelete;

			if (advancedSetting) {
				try {
					body.advancedSetting = typeof advancedSetting === 'string' ? JSON.parse(advancedSetting) : advancedSetting;
				} catch (error) {
					throw new Error('Invalid JSON in advancedSetting parameter');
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
			const deleteType = this.getNodeParameter('deleteType', itemIndex, 'soft') as string;

			const qs: any = {};
			if (deleteType) qs.deleteType = deleteType;

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'DELETE' as IHttpRequestMethods,
				url: `${baseUrl}/v3/app/worksheets/${worksheetId}`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		throw new Error(`Unknown worksheet operation: ${operation}`);
	}

	private static async executeWorkflow(this: IExecuteFunctions, operation: string, itemIndex: number) {
		if (operation === 'getAll') {
			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/workflow/v3/processes`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'get') {
			const processId = this.getNodeParameter('processId', itemIndex) as string;
			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'GET' as IHttpRequestMethods,
				url: `${baseUrl}/workflow/v3/processes/${processId}`,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		if (operation === 'trigger') {
			const processId = this.getNodeParameter('processId', itemIndex) as string;
			const inputParameters = this.getNodeParameter('inputParameters', itemIndex, '{}') as string;
			
			let parsedData;
			try {
				parsedData = typeof inputParameters === 'string' ? JSON.parse(inputParameters) : inputParameters;
			} catch (error) {
				throw new Error('Invalid JSON in inputParameters parameter');
			}

			const baseUrl = await HapExecute.getBaseUrl.call(this);
			const options: IHttpRequestOptions = {
				method: 'POST' as IHttpRequestMethods,
				url: `${baseUrl}/workflow/v3/hooks/${processId}`,
				body: parsedData,
			};

			return await this.helpers.httpRequestWithAuthentication.call(this, 'hapApi', options);
		}

		throw new Error(`Unknown workflow operation: ${operation}`);
	}

	private static async executeOptionSet(this: IExecuteFunctions, operation: string, itemIndex: number) {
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
			const departmentTreeIds = this.getNodeParameter('departmentTreeIds', itemIndex, '[]') as string;
			const jobIds = this.getNodeParameter('jobIds', itemIndex, '[]') as string;
			const orgRoleIds = this.getNodeParameter('orgRoleIds', itemIndex, '[]') as string;
			
			let parsedUserIds, parsedDepartmentIds, parsedDepartmentTreeIds, parsedJobIds, parsedOrgRoleIds;
			try {
				parsedUserIds = typeof userIds === 'string' ? JSON.parse(userIds) : userIds;
				parsedDepartmentIds = typeof departmentIds === 'string' ? JSON.parse(departmentIds) : departmentIds;
				parsedDepartmentTreeIds = typeof departmentTreeIds === 'string' ? JSON.parse(departmentTreeIds) : departmentTreeIds;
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
			const departmentTreeIds = this.getNodeParameter('departmentTreeIds', itemIndex, '[]') as string;
			const jobIds = this.getNodeParameter('jobIds', itemIndex, '[]') as string;
			const orgRoleIds = this.getNodeParameter('orgRoleIds', itemIndex, '[]') as string;
			
			let parsedUserIds, parsedDepartmentIds, parsedDepartmentTreeIds, parsedJobIds, parsedOrgRoleIds;
			try {
				parsedUserIds = typeof userIds === 'string' ? JSON.parse(userIds) : userIds;
				parsedDepartmentIds = typeof departmentIds === 'string' ? JSON.parse(departmentIds) : departmentIds;
				parsedDepartmentTreeIds = typeof departmentTreeIds === 'string' ? JSON.parse(departmentTreeIds) : departmentTreeIds;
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

	private static async executePublicQuery(this: IExecuteFunctions, operation: string, itemIndex: number) {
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