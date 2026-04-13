# Cypress vs Selenium: A 2026 Migration Playbook

Companion code for the Autonoma blog post 'Cypress vs Selenium: A 2026 Migration Playbook'. Three Selenium tests and their matched Cypress equivalents, runnable side by side so you can diff them.

> Companion code for the Autonoma blog post: **[Cypress vs Selenium: A 2026 Migration Playbook](https://getautonoma.com/blog/cypress-vs-selenium-migration-2026)**

## Requirements

- Node 18+
- Google Chrome (for Selenium tests)
- chromedriver in PATH (matching your Chrome version)
- Optional: [WireMock](https://wiremock.org/) on port 8080 for the Selenium checkout network-stubbing test

## Quickstart

```bash
git clone https://github.com/Autonoma-Tools/cypress-vs-selenium-migration-2026.git
cd cypress-vs-selenium-migration-2026
npm install
# Selenium suite (requires Chrome + chromedriver)
npm test
# Cypress suite
npx cypress run
```

## Project structure

```
.
├── README.md
├── LICENSE
├── .gitignore
├── package.json
├── cypress.config.js
├── before/
│   ├── login.test.js
│   ├── search.test.js
│   └── checkout.test.js
├── after/
│   ├── login.cy.js
│   ├── search.cy.js
│   └── checkout.cy.js
└── examples/
    ├── run-selenium.sh
    └── run-cypress.sh
```

- `before/` — Selenium WebDriver tests (Mocha) representing the "before migration" state.
- `after/` — Cypress equivalents of each Selenium test, showing the "after migration" result.
- `examples/` — runnable examples you can execute as-is.

## About

This repository is maintained by [Autonoma](https://getautonoma.com) as reference material for the linked blog post. Autonoma builds autonomous AI agents that plan, execute, and maintain end-to-end tests directly from your codebase.

If something here is wrong, out of date, or unclear, please [open an issue](https://github.com/Autonoma-Tools/cypress-vs-selenium-migration-2026/issues/new).

## License

Released under the [MIT License](./LICENSE) © 2026 Autonoma Labs.
