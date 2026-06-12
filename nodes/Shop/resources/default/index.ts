import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Details",
					"value": "Details",
					"action": "Return more details about a list of products.",
					"description": "Return more details about a list of products.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/openai/details"
						}
					}
				},
				{
					"name": "Search",
					"value": "Search",
					"action": "Search for products",
					"description": "Search for products",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/openai/search"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /openai/details",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Details"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"required": true,
			"description": "Comma separated list of product ids",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ids",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Details"
					]
				}
			}
		},
		{
			"displayName": "GET /openai/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "Query string to search for items.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search"
					]
				}
			}
		},
		{
			"displayName": "Price Min",
			"name": "price_min",
			"description": "The minimum price to filter by.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "price_min",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search"
					]
				}
			}
		},
		{
			"displayName": "Price Max",
			"name": "price_max",
			"description": "The maximum price to filter by.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "price_max",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search"
					]
				}
			}
		},
		{
			"displayName": "Similar To ID",
			"name": "similar_to_id",
			"description": "A product id that you want to find similar products for. (Only include one)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "similar_to_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search"
					]
				}
			}
		},
		{
			"displayName": "Num Results",
			"name": "num_results",
			"description": "How many results to return. Defaults to 5. It can be a number between 1 and 10.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "num_results",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search"
					]
				}
			}
		},
];
