# Professional entity consistency audit, v1.0

2 December 2026. PA-007 and PA-014. This file records the LinkedIn and GitHub implementation sprint, the X profile audit, the owner's strategic decisions, and the verification backlog.

Most profile changes were made by the owner, outside this repository. This file does not independently re-fetch the updated LinkedIn profile, the updated GitHub README, or the X profile. Owner confirmation and supplied screenshots are the evidence for the after state. A screenshot is not a fresh public retrieval.

No application code, DNS, crawler policy, external profile, or GitHub profile repository was changed from this task. No outreach was sent. The original AI benchmark is unchanged. Profile work is not recorded as a change in search or AI visibility.

The implementation chronology is in [profile-implementation-log-2026-12-02.md](profile-implementation-log-2026-12-02.md). The row-level record is [data/professional-profile-inventory.csv](data/professional-profile-inventory.csv).

## Canonical identity

Professional name: Francisco Lourenço.

Primary positioning: Marketing, Growth & Operations Executive.

Supporting positioning: Connecting strategy with business execution.

Location used for the professional identity: Portugal. X continues to display Lisbon. That city line is part of the preserved X profile, not a change to the site, which stays at country level.

Canonical website: https://franlou.co/

Pillars: Marketing and CMO; Growth Strategy; Go-to-Market; Business Operations and COO; Entrepreneurship and Product Development; Web3 and Blockchain.

Professional identity stays independent of current employment. Current employment is not the public definition of the person.

## Platform roles

Consistency means accurate identity and factual attribution. It does not require the same sentence, banner, or pinned post on every platform.

| Platform | Role in the programme |
| --- | --- |
| https://franlou.co/ | Canonical identity, executive portfolio, editorial authority, and professional evidence. |
| https://www.linkedin.com/in/franlouco/ | Executive positioning, professional networking, recruiter visibility, and editorial distribution. |
| https://github.com/franlouc0 | Technical credibility, product development, project associations, and practical experimentation. The official current account ends in the number zero. |
| https://x.com/franagl | Networking, entrepreneurship, building in public, and product distribution. Intentionally different from LinkedIn. |

## LinkedIn, PA-007

Official profile: https://www.linkedin.com/in/franlouco/

The original profile was reviewed through an owner-provided PDF export and screenshots. The 1 December retrieved-text comparison in [professional-entity-audit.md](professional-entity-audit.md) still stands as that day's record. It is not rewritten into the after state.

### Original issues

- Headline: "COO, Growth & Marketing".
- About section contained an unsupported "15+ years" claim. The earliest documented professional role began in November 2012.
- About section still referred to Pharoll.
- IBC Group was described as a current activity, while the Experience entry ended in July 2026.
- The personal website was missing from the exported contact links.
- The banner did not communicate the executive positioning.
- Featured was empty.
- Prominent skills were disproportionately focused on Web3.
- Several employment classifications and overlapping dates needed reconciliation.
- Career metrics needed supporting evidence and consistent definitions.

### Changes the owner implemented

Supported by owner confirmation and supplied screenshots. Not independently re-fetched.

- Headline set to "Marketing, Growth & Operations Executive".
- A professional lime-green banner, consistent with the personal brand.
- About section replaced with a broader executive biography. The full new text was not transcribed from a public fetch.
- "15+ years" replaced with "over a decade of experience".
- Pharoll references in the updated profile copy changed to AMPLEAR.
- IBC Group references changed to historical tense.
- Experience descriptions updated for AMPLEAR, both Coompass entries, IBC Group (expanded), Builders Camp, Polkamarkets, and Würth Portugal.
- Useless Ads added to Projects.
- https://franlou.co/ added to Contact info.
- Five links added to Featured.

The February 2026 launch post in the reference inventory still names Pharoll. This sprint does not record that post as edited.

### Featured

All five items were added. The owner confirmed the additions. Final display order was not verified. The order below is the recommended order, not a confirmed screen order.

| Order | Label | URL | Purpose | How the addition was confirmed |
| --- | --- | --- | --- | --- |
| 1 | Marketing, Growth & Operations Executive | https://franlou.co/ | Canonical identity and portfolio. | Owner, with a sharing-preview screenshot. |
| 2 | Why Most Startup Growth Strategies Fail at Execution | https://franlou.co/articles/why-most-startup-growth-strategies-fail-at-execution | Growth strategy and business execution. | Owner, with a sharing-preview screenshot. |
| 3 | From CMO to COO: Connecting Strategy With Business Execution | https://franlou.co/articles/from-cmo-to-coo-connecting-strategy-with-business-execution | Executive leadership and operational expertise. | Owner. No preview screenshot. The article slug is in the site inventory. |
| 4 | I Built an Advertising Platform That Promises Nothing | https://franlou.co/work/i-built-an-advertising-platform-that-promises-nothing | Independent entrepreneurship, product development, and monetisation. | Owner, with a sharing-preview screenshot. |
| 5 | Driving Growth in Web3 & Blockchain | https://franlou.co/work/driving-growth-web3-blockchain | Web3 marketing and industry expertise. | Owner. No preview screenshot. |

The fifth URL was checked against the current route inventory before being recorded as a real site route. `lib/work.ts` contains the work id `driving-growth-web3-blockchain`. The homepage and the about page link `/work/driving-growth-web3-blockchain`. The on-site title is "From strategy to systems: driving growth at IBC Group". "Driving Growth in Web3 & Blockchain" is the owner's Featured label, not the page title. The route is confirmed. The URL actually shown on the LinkedIn card was not read from a screenshot.

The homepage, the growth-strategy article, and the Useless Ads case study produced distinct artwork and metadata in the LinkedIn previews. Those three previews are positive social-sharing observations under PA-017. They show that LinkedIn presented link previews. They do not show a fresh HTTP retrieval by LinkedIn, Google indexing, Bing indexing, or a successful AI crawler retrieval. They do not close the website accessibility investigation.

### Deferred, not blockers

The owner decided not to reorganise LinkedIn Skills at this stage. Skills optimisation is deferred by that decision. It is not complete.

Also still open, and not blockers for the priority sprint:

- AMPLEAR role chronology, including fractional-to-full-time dates.
- Employment classification verification, including overlapping dates.
- Career performance metric definitions and evidence.
- Coompass growth measurement periods.
- Würth relative sales-growth ranking and its comparison group.
- Existing recommendations review, and any new professional recommendations.
- Earlier career description refinements.
- Builders Camp external mentor references.
- Public-profile verification.
- Removal of outdated IBC Group contact links, unless separately confirmed.
- Polkamarkets formation date versus employment start date.

The on-site Coompass case study still prints "CMO & Co-Founder". That line was not part of this sprint. EA-003 stays blocked until the owner confirms a case-study edit.

### PA-007 status

Priority LinkedIn positioning and implementation: complete, on owner evidence.

Secondary verification and improvement: open or deferred.

## GitHub, PA-014

Official current profile: https://github.com/franlouc0

Profile README: https://github.com/franlouc0/franlouc0/blob/main/README.md

Website repository: https://github.com/franlouc0/franlouco-website

The owner confirmed that `franlouc0`, ending in the number zero, is the official current GitHub identity. https://github.com/franlouco is historical and is not the primary profile. Review of that historical account stays deferred. EA-008 stays blocked. This sprint did not edit either account from the repository.

### What the 2 December audit found

PA-009 had recorded an indexed sentence, "COO/CMO & Co-Founder @ Pharoll". That sentence was not in the live short bio. The short bio re-read earlier on 2 December 2026 was "Product and growth. Building in public. Experiments welcome."

During the later 2 December audit, the live profile README was retrieved through the GitHub integration. It contained "COO/CMO & Co-Founder @ AMPLEAR". That established the inaccurate founder attribution in the README. It does not establish that this sentence caused any AI answer, including the founder-table wording on CTRL-03.

### What the owner changed

The owner updated the profile README manually. The updated README was not fetched again. The after state is owner confirmation plus screenshots.

The revised README, as confirmed, includes the canonical Marketing, Growth & Operations Executive positioning, Portugal, links to the personal website, LinkedIn, and X, a corrected AMPLEAR attribution, a current-work section, historical experience, a separate consulting and project section, independent product development, Useless Ads and its references, selected editorial articles, and professional and technical interests.

The AMPLEAR line now reads "COO, Growth & Marketing". The Co-Founder attribution was removed. The site experience list still says "COO & CMO" at Amplear. Those are not the same string. This file records the difference. It does not rewrite either one.

Short bio, confirmed by screenshot: "Marketing, Growth & Operations Executive. Building digital products, testing ideas and connecting strategy with execution."

Website repository description, confirmed by screenshot: "Professional portfolio of Francisco Lourenço, Marketing, Growth & Operations Executive. Case studies, original articles, strategic frameworks and digital products."

During the final screenshot review, the repository website field was still showing the www domain. The recommended follow-up is https://franlou.co/. That correction is not complete.

### Links the owner asked to keep

Do not remove these from a future profile proposal without the owner's approval. Employment and consulting or project work stay separate. Broadpath and Superstables role formalisation remains subject to confirmation.

Current work: AMPLEAR, Superstables, Coompass, Broadpath, Useless Ads.

Historical experience: IBC Group, Builders Camp, Predik, Polkamarkets, Polkastarter, BEPRO Network, Würth Portugal.

Consulting and project experience: Lympid, Cosmos Health, SIXR Cricket, LitVM, REalloys, SurgeKIT, SendFeedback.

### Evidence limits

Before screenshot: 2 December 2026, about 23:18 Lisbon time.

After README screenshot: about 23:23.

Updated bio and repository description screenshots: about 23:25 to 23:26.

The original README was retrieved. The implementation after that retrieval was not independently fetched again.

### GitHub status

Priority implementation: complete, on owner evidence.

Historical account review, individual link validation, the www website field, and search-index refresh: open or deferred.

## X, PA-014

Official profile: https://x.com/franagl

Audit date: 2 December 2026. Evidence: owner-provided screenshots. Counts below are point-in-time observations from those screenshots, not a live recount.

| Item | Observation |
| --- | --- |
| Display name | Francisco Lourenço |
| Handle | @franagl |
| Location | Lisbon, Portugal |
| Website | franlou.co |
| Followers | 926 |
| Following | 1,626 |
| Posts | 2,011 |
| Joined | July 2012 |

The profile emphasises building Useless Ads in public, operations, growth and marketing at AMPLEAR, advisory activity at Coompass and Superstables, and historical BEPRO and Polkamarkets associations. The banner promotes Useless Ads. The pinned post promotes Useless Ads and its advertising model.

The pinned post displayed about 30,000 views, one reply, two reposts, six likes, and a completed paid boost. The 30,000 views are not recorded as organic reach.

The owner is actively promoting Useless Ads and wants this strategy kept. Preserve the current bio, the Useless Ads banner, the pinned post, the profile photograph, the username, and the personal website link. Do not implement a previously proposed executive bio, banner, or pinned post. X is intentionally different from LinkedIn.

The audit of the current strategy is complete. The strategy was preserved, not replaced.

An IBC Group affiliation badge is still displayed. That is a possible entity inconsistency. Nobody asked for it to be removed, and it was not removed. Current affiliation status, and what it implies for account verification, is unverified. Deferred.

## Contra

The owner excluded Contra from Project Authority on 2 December 2026.

Historical rows stay in the reference inventory and in EA-007. The platform is out of scope. Do not propose a Contra headline change, a new profile, or other Contra activity unless the owner reopens that workstream.

## What this sprint does not change

Original benchmark, left as filed:

- 30 observations.
- 20% mention rate.
- 20% personal-website link rate.
- Three Temporary Chat controls.
- 33 completed programme observations.
- 30 untested template rows.
- 63 total benchmark rows.
- 36 unique query texts.

LinkedIn and GitHub implementation is not added to the AI benchmark. Profile improvements are not inferred to have changed search visibility or AI visibility.

Retrieval evidence, also unchanged:

- Explicit benchmark retrieval failures: GTM-01, GRO-01, ENT-02. Count remains 3.
- Portfolio evidence limitations: 1. MKT-02 stays that limitation.
- Temporary Chat retrieval statuses marked Unknown: 3.
- Confirmed successful AI website retrievals: 0.
- One separate 2 December 2026 ChatGPT web-research accessibility error, outside the benchmark.

The December baseline report was not rewritten. It still contains the earlier sentence that treats the 14 April 2021 Astronaut Capital article as the verified independent editorial reference. The current class is investor-authored analysis, not independent journalism. That correction already sits in [measurement-framework.md](measurement-framework.md) and in R-007. A dated pointer is in [baseline-validation-2026-12.md](baseline-validation-2026-12.md). The historical report was not silently edited.

Crawler policy was not changed. The three LinkedIn preview observations are included in the scheduled 8 December 2026 review under PA-015 and PA-017.

## Next sequence

Proposals, not outreach. This task did not send messages or open accounts.

1. PA-008. Verify and classify the remaining external professional references.
2. EA-014. Content draft and implementation specification are filed. Owner approval, the PDF, photography, and the public page remain open.
3. EA-019. Establish LinkedIn editorial distribution. Publishing remains an owner decision. On 5 December 2026 the operational plan was filed. That note does not change this 2 December sequence, and it does not publish a post.
4. PA-015 and PA-017. The 8 December 2026 review, including the LinkedIn preview observations and the 2 December retrieval error.
5. PA-010. Develop the external authority acquisition plan. The file is already a proposal, not a commitment.
6. Media, podcast, mentoring, and professional community outreach only after the owner approves a specific action.

Deferred profile tasks are not reopened automatically. The owner does not want further profile optimisation to delay external authority work.
