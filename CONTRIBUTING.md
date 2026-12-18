# Contributing

Keep changes small and use synthetic examples. Public logs, issues, screenshots and commits must contain no credentials, personal data or internal system details. Follow the [security policy](SECURITY.md) for reports.

Use Node.js 22 or later. Add tests for changed behavior in `test/` with the built-in Node test runner. Run the following in the project root.

```sh
npm run check
npm run check:secrets
npm run check:workflows
```

The first command checks syntax and whitespace and runs the tests. The security commands download checksum-verified Gitleaks, actionlint and zizmor on Linux x86-64. On other platforms install the versions listed in [the security script](scripts/security.sh) on your PATH.

Open a pull request describing what you changed and how you tested it. Outside contributors need a maintainer to approve workflow runs. The repository uses GitHub-hosted runners and scans JavaScript and Actions with CodeQL. During an automated delivery test, extra checks may restrict merges to the test pull request.

Be respectful, explain disagreements with evidence, and keep reviews focused on the change.
