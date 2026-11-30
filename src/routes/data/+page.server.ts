import { DynamoDBClient, paginateScan } from '@aws-sdk/client-dynamodb';
import type { PageServerLoad } from './$types';

const client = new DynamoDBClient({});
export const load: PageServerLoad = async () => {
	const table = process.env.TABLENAME;
	const items: { id: string; type: string }[] = [];
	if (table) {
		for await (const page of paginateScan({ client }, { TableName: table })) {
			for (const item of page.Items ?? []) {
				if (item.id?.S && item.type?.S) items.push({ id: item.id.S, type: item.type.S });
			}
		}
	}
	return { items: items.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true })) };
};
