import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

export class HapApi implements ICredentialType {
	name = 'hapApi';
	displayName = 'HAP Application API';
	documentationUrl = 'https://n0n0xmmuiv.apifox.cn/llms.txt';
	icon: Icon = 'file:hap.svg';
	properties: INodeProperties[] = [
		{
			displayName: 'API Domain',
			name: 'domain',
			type: 'string',
			default: 'https://api.mingdao.com',
			required: true,
			placeholder: 'https://api.mingdao.com',
			description: 'The HAP API domain URL. Must include protocol (https://)',
		},
		{
			displayName: 'HAP App Key',
			name: 'appkey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'The HAP Application Key (Hap-Appkey header)',
		},
		{
			displayName: 'HAP Sign',
			name: 'sign',
			type: 'string',
			default: '',
			required: true,
			typeOptions: {
				password: true,
			},
			description: 'The HAP signature for authentication (Hap-Sign header)',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'Hap-Appkey': '={{$credentials.appkey}}',
				'Hap-Sign': '={{$credentials.sign}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.domain}}',
			url: '/v3/app',
			method: 'GET',
		},
	};
}
