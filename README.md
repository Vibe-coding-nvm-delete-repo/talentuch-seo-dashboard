# Talentuch dashboard

Static site in index.html. Open #overview, #categories, #pages, #competitors, #revenue, #economics, #lead-gen or #offer. A category can be linked directly with #pages/SAP%20Hiring.

## Review on 24 December 2026

The Pages tab contains all 237 original entries. Read page-review.csv for the original paths, requests and decisions. A proposed section has no standalone URL to check. Its source is context for the subject. A repeated hub is not a distinct landing page.

The Competitors tab separates ERP recruiting, broader recruitment, outsourcing, related brands, platforms, content and project delivery. See competitor-review.csv for all 160 decisions. Search results are weaker evidence than an opened page. A zero-response or blocked URL is not proof that a company has closed.

The source links in the dashboard establish service scope and public pricing. Campaign approval, actual conversions, earnings and business value remain unverified. The draft agreement is a proposal. Earlier notes in docs are archived for traceability.

## Regression checks

Run python test_dashboard.py with Playwright for Python and Google Chrome installed. Pass the published URL without a fragment as the first argument to check a deployment. The tests cover eight tabs at two widths, the commission window, zero wins, input bounds, subscription math, inventory counts and category links.
