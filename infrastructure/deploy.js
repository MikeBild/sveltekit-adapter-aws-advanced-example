import { App, aws_lambda } from 'aws-cdk-lib';
import { AWSAdapterStack } from 'sveltekit-adapter-aws';
import { DynamoDBStack } from './dynamodb-stack.js';

const app = new App({ context: { '@aws-cdk/core:defaultCrossStackReferences': 'strong' } });
const env = { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION };
const data = new DynamoDBStack(app, 'sveltekit-adapter-aws-advanced-infrastructure', { env });
const web = new AWSAdapterStack(
	app,
	process.env.STACKNAME || 'sveltekit-adapter-aws-advanced-app',
	{ env }
);
if (!(web.serverHandler instanceof aws_lambda.Function))
	throw new Error('Expected a mutable Lambda function');
web.serverHandler.addEnvironment('TABLENAME', data.table.tableName);
data.table.grantReadData(web.serverHandler);
