# SvelteKit Adapter AWS Advanced Example

A SvelteKit application with prerendered pages, a service worker and a server-rendered DynamoDB table at `/data`.

Use Node.js 24. The npm lockfile pins the [adapter v5.0.1 release archive](https://github.com/MikeBild/sveltekit-adapter-aws/releases/tag/v5.0.1). A local build writes AWS deployment artifacts to `build/`.

```sh
npm ci
npm run dev
```

## Verify

```sh
npm run check
npm run lint
npx playwright install chromium
npm test
```

Playwright builds the production app and exercises it in Chromium. Local verification requires no AWS credentials.

## DynamoDB

The CDK application preserves separate application and data stacks. CloudFormation supplies the table name to the Lambda through `TABLENAME` and grants read access. The table uses string keys `id` and `type`. Locally, the data page displays an empty table by default. To read an existing table, set `TABLENAME`, `AWS_REGION` and an AWS profile with scan access in the development environment.

## Deploy

Set your AWS profile and region. Bootstrap the target account and region once, then build and deploy from this directory.

```sh
export AWS_PROFILE=staging
export AWS_REGION=eu-central-1
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
npx cdk bootstrap "aws://${ACCOUNT_ID}/${AWS_REGION}" --profile "$AWS_PROFILE"
npm run build
npm run deploy
```

Open the CloudFront URL printed by the deployment. For a custom domain set `FQDN` and, for a delegated hosted zone, `ZONE_NAME`. To remove the application stack, use `npm run destroy` with the same profile, region and artifacts.
The separate DynamoDB stack and its table persist after application teardown.

GitHub Actions verifies pull requests and pushes to master. To enable deployments after a successful master build, set the repository variables `AWS_ROLE_ARN` and `AWS_REGION` and configure the role to trust this repository through GitHub OIDC. `FQDN` is optional.
