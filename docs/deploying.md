# Deploying

Cloudflare serves the site, as two Workers that hold only files:

| Copy    | Worker                   | Updated by                     |
| ------- | ------------------------ | ------------------------------ |
| Live    | `cs-field-guide`         | Publishing a release on GitHub |
| Staging | `cs-field-guide-staging` | Every push to `develop`        |

Both happen in `.github/workflows/deploy.yml`, and only when every check has
passed. A pre-release, or a pull request, isn't deployed.

## Releasing a version

1. On a branch, set the new `version` in `package.json`, and add it to
   `CHANGELOG.md` with the date. The changelog says how versions are numbered.
2. Merge it into `develop`, and look at the staging copy.
3. On GitHub, publish a release from `develop`, with the version as its tag, such
   as `4.1.0`.
4. Wait for the `deploy` workflow, then look at the live site.

## Going back

To put the last version back at once, use "Rollback" on the Worker's Deployments
page in Cloudflare, or:

```sh
mise exec -- pnpm exec wrangler rollback --name cs-field-guide
```

Then undo the change in `develop`, or the next release brings it back.

## Setting it up

This is done once. It needs someone who manages the Cloudflare account that has
the domain `csfieldguide.org.nz`: a Worker can only use a domain from its own
account.

1. In Cloudflare, make an API token from the "Edit Cloudflare Workers" template,
   for that account only.
2. In the GitHub repository's settings, add the secrets `CLOUDFLARE_API_TOKEN` and
   `CLOUDFLARE_ACCOUNT_ID`.
3. Add the variable `CLOUDFLARE_DEPLOY`, set to `on`. The next push to `develop`
   makes the staging copy.

The live domain is set in Cloudflare's dashboard, not here, so a deploy never
changes it. Headers are in `public/_headers`, and redirects in
`public/_redirects`.
