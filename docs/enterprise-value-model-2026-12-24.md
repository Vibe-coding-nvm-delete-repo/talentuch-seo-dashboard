> **Archived planning notes, 24 December 2026.** UNVERIFIED historic scenarios. Use the [reviewed dashboard](../index.html) for current sources, terms and calculations.

# Enterprise value gained from SEO: pages to profit model (24 Dec 2026)

Question: if we write the pages, how does traffic become sales and recurring revenue, and what is that worth to Talentuch as enterprise value?

Status: MODEL, not a forecast. Every input below is either (a) already in the dashboard Revenue tab model, or (b) labeled UNVERIFIED here. Search volumes behind the Revenue tab are hypothetical (no Search Console baseline and no ad-tool login were available, see Overview tab note). Replace all inputs with measured data at day 90 after launch.

## The chain, with the dashboard's own base-case numbers (top 10 Wave 1 pages)

| Step | Base case | Where it comes from |
|---|---|---|
| Pages | 10 Wave 1 pages in the model (237 rated pages exist in the inventory; only the top 10 are modeled, so scale-up past Wave 1 is uncounted upside) | Revenue tab (REV) |
| Searches/mo (midpoint sum) | 33,979 | REV search ranges, midpoint per page |
| Visits/mo | 1,700 (5.0% blended click rate) | REV row-summed |
| Buyer leads/mo | 49.5 (2.9% of visits: hire pages about 2.5% form rate; salary guides 8.5% downloads x 35% buyer share) | REV row-summed |
| Clients/mo at maturity | 2.69 (5.4% of buyer leads: hire pages 10% close, salary-guide buyer leads 4%) | REV row-summed |
| New MRR added per month at maturity | $4,356 (= 2.69 clients x $1,619 blended ARPU) | REV row-summed |
| Blended ARPU | $1,619/client/mo, implied by REV base ($4,356 / 2.69). Assumes a plan mix dominated by Basic ($1,499); published plans are Basic $1,499, Standard $3,499, Enterprise $5,899 (talentuch.com/pricing-and-plans) | Derived, mix UNVERIFIED (question B1) |
| LTV per client | $19,432 at 12-month lifetime ($1,619 x 12). Standard-only would be $41,988 | Lifetime UNVERIFIED (question B3) |

## Ramp and retention assumptions (UNVERIFIED, editable in the dashboard calculator)

- SEO lag: no client acquisition in months 1-2, then a linear ramp to 100% of mature rate by month 7 (20% steps in months 3-6). Assumption, not measured.
- Each monthly client cohort pays the blended ARPU for the client lifetime (default 12 months, matching the existing Economics calculator default), then churns. Steady state therefore plateaus when churn balances new clients (month 18 onward in this model).
- Cases use the Revenue tab row-summed low/base/high new MRR per month ($411 / $4,356 / $18,718), converted to clients/mo at the blended ARPU (0.25 / 2.69 / 11.56). The High case is a ceiling, not a plan: 139 clients/year against a current base of 40+ clients and a 15-person team requires hiring that has not been verified.
- Contingency placements are one-off fees (about $28,000 at 20% of a $140k salary), not recurring MRR. The model treats every client as subscription ARPU. If half the wins were contingency placements, recurring ARR would roughly halve and the one-off cash would replace it. Mix is question B1, unanswered.
- All revenue figures are gross revenue. Talentuch delivery costs and margins are unknown (question B4), so profit and true valuation cannot be computed from this packet. A margin sensitivity (30% / 50% of revenue) is shown in the dashboard instead of a single profit claim.
- Enterprise value sensitivity uses ARR run-rate x multiple (0.5x / 1x / 2x shown). Talentuch is a recruiting agency, not SaaS: SaaS-style 3-10x ARR multiples do not apply, and no agency multiple source was verified in this packet (research status PARTLY DRY). Treat the multiple table as "what one year of this run-rate is worth at X times", not as a valuation opinion.

## Results at defaults (12-month lifetime, $2,500/mo Growth fee, undiscounted)

| Case | Clients/mo | MRR at mo 12 | Steady MRR (mo 18+) | ARR run-rate | Cumulative revenue 36 mo | Gross revenue minus our fees (36 mo) | Payback month |
|---|---|---|---|---|---|---|---|
| Low | 0.25 | $3,288 | $4,932 | $59,184 | $130,698 | $40,698 (fees $90,000, x1.5) | 20 |
| Base | 2.69 | $34,848 | $52,272 | $627,264 | $1,385,208 | $1,295,208 (x15.4) | 6 |
| High (ceiling) | 11.56 | $149,744 | $224,616 | $2,695,392 | $5,952,324 | $5,862,324 (x66.1) | 4 |

Enterprise value sensitivity at month 36, ARR run-rate x multiple (illustrative only):

| Case | @0.5x ARR | @1x ARR | @2x ARR |
|---|---|---|---|
| Low | $29,592 | $59,184 | $118,368 |
| Base | $313,632 | $627,264 | $1,254,528 |
| High (ceiling) | $1,347,696 | $2,695,392 | $5,390,784 |

Sensitivities (Base case): lifetime 6 months halves steady ARR to $313,632; 18 months raises it to $940,896. Standard-only ARPU ($3,499) raises steady ARR to $1,355,373 at the same client count. At a 50% gross margin, Base cumulative gross profit over 36 months is about $692,604 before our $90,000 fees; at 30% margin, about $415,562.

## Break-even and channel comparisons (Base case)

- Clients/mo needed to cover the $2,500/mo Growth fee from subscription revenue alone: 1.67 at Basic ($1,499), 1.54 at blended ARPU, 0.71 at Standard ($3,499), 0.42 at Enterprise ($5,899). One contingency placement (about $28,000) covers 11.2 months of the fee.
- Cost per client via SEO at maturity: $2,500 / 2.69 = about $929/client, undiscounted and before delivery costs. Via lead gen at $300/meeting and a 20% meeting close rate, CAC is $1,500/client (the 20% close is UNVERIFIED). SEO leads also keep arriving after spend stops; lead-gen meetings stop the month you stop paying. That durability difference is real but unpriced in the table above.
- Avoided lead-gen spend: buying 2.69 clients/mo through meetings at 20% close would take about 13.5 meetings x $300 = about $4,035/mo, more than the $2,500 Growth fee.

## Value deliberately counted as $0 in this model

- Candidate supply: job-seeker pages build the candidate pool that supports Talentuch's published 5-7 business day first-profiles claim. No dollar value assigned.
- Pages beyond the top 10 Wave 1 modelled here (inventory is 237 rated pages), and any ranking benefit to existing live pages.
- Brand, referral, and direct traffic lift from being cited by AI answer engines.

## What would kill or confirm this model

1. Real search volumes (Search Console / ad-tool data): the single largest uncertainty. Every traffic figure here is hypothetical.
2. Talentuch's actual plan mix, retention, and margin (questions B1, B3, B4 in the Offer tab).
3. Delivery capacity: the High case needs roughly 139 new clients/year from a 15-person team.
4. Day-90 measured click rate, form rate, and close rate from live pages, replacing every assumption above.
