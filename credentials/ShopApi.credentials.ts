import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ShopApi implements ICredentialType {
        name = 'N8nDevShopApi';

        displayName = 'Shop API';

        icon: Icon = { light: 'file:../nodes/Shop/shop.png', dark: 'file:../nodes/Shop/shop.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://server.shop.app',
                        required: true,
                        placeholder: 'https://server.shop.app',
                        description: 'The base URL of your Shop API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
