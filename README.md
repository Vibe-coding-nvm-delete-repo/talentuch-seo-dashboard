# Talentuch dashboard

Open index.html locally or start at #overview. The review covers 24 December 2026. The dashboard is static. It sends no outreach and has no connection to private sales data.

## Views

- #overview, #lead-gen and #offer cover the proposed pilot. Checklist progress is stored in the current browser only.
- #economics and #revenue model outreach and organic search separately. Scenario inputs are examples. Only the provider pays the cost of hours and tools in the outreach example.
- #categories, #pages and #competitors support search and sorting. #pages/SAP%20Hiring, #pages/hubs and #competitors/erp open filtered results.
- #sources links to the three evidence files. The agreement is a draft. Earlier research in docs is historical.

## Evidence

page-review.csv contains all 237 inventory records. Original names and paths are preserved. url-checks.csv expands the 85 entries with supplied paths into 123 URL results. Repeated text means the extracted main text matched the linked parent on the review date. A successful response alone cannot prove traffic or indexing.

competitor-review.csv keeps all 160 decisions and the prior evidence label. The direct response is in Recheck. Web review means a separate web reader exposed the linked page when the direct request failed. Title only is weaker evidence. Unresolved and excluded entries remain outside the 87-row comparison. Classification is a judgment about service overlap, not a count of unique companies.

## Checks

After editing the reviewed CSVs run python sync_inventory.py. Commit inventory.js with the CSVs to keep offline access. When refreshing a snapshot, update the dated source totals and tests from the new evidence.

Run python sync_inventory.py --check, python test_inventory.py, python test_dashboard.py and python test_plan.py. Browser tests use Playwright for Python and installed Chrome. The two browser tests also accept a deployed site URL without a fragment as the first argument.
