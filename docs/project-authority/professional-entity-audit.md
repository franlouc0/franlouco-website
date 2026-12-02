# Professional entity audit

Compared on 1 December 2026. The site is the intended public description: Marketing, Growth & Operations Executive, Portugal, no city, current employers only on the experience list. External profiles were read through search snippets and retrieved profile text. A scrape can duplicate a job. Conflicts below are "the retrieved text disagrees", not a claim that every pixel of LinkedIn was reviewed while logged in.

| Issue | Class | What was seen | What the site says |
| --- | --- | --- | --- |
| Coompass current title | Critical factual conflict, pending a live check | Retrieved LinkedIn text lists both "Advisor & Co-Founder (Current)" from June 2026 and "CMO & Co-Founder (Current)" from November 2023. | Experience list: Advisor, 2023–Present. The Coompass case study still prints "CMO & Co-Founder". That case-study line was already flagged and was not rewritten. |
| Amplear and Pharoll | Critical factual conflict, pending a live check | LinkedIn company line is AMPLEAR, March 2026–present, while the bullets and the X bio say Pharoll / @tryamplear. A February 2026 LinkedIn post says "COO, Growth & Marketing at Pharoll". | Experience list: COO & CMO at Amplear, 2026–Present. The Person entity does not name the employer. |
| LinkedIn headline | Inconsistent naming | "COO, Growth & Marketing". Location line includes Oeiras and Lisbon. | "Marketing, Growth & Operations Executive". Country only. |
| LinkedIn about paragraph | Outdated information | Still describes advising through IBC Group in the present tense. The experience entry itself is August 2025–July 2026. | IBC role ended July 2026. |
| Polkamarkets dates | Low-priority editorial difference | LinkedIn: January 2021–September 2023. | Site: 2021–2023. Year-level on purpose. |
| CryptoDiffer | Outdated information | Page still titles him Polkamarkets CMO & Co-Founder, Portugal. | Historical role, not current. |
| Tracxn Polkamarkets | Automated or low-confidence | Lists "Francisco Lourenço" and "Francisco Lourenco" as two founders and names Alexandre Loureiro Solleiro as CEO. Updated on the source as 18 October 2026. | Do not treat this as a biography. Do not merge the accented and unaccented names into two people without a better source. |
| GitHub `franlouco` | Outdated information | Bio: "CMO & Co-Founder at Polkamarkets Labs". Zero public repos. | The site's `sameAs` is `https://github.com/franlouc0`, whose bio is "Product and growth. Building in public." |
| GitHub `franlouc0` indexed sentence | Potential attribution issue, open | Public research returned an indexed profile containing "COO/CMO & Co-Founder @ Pharoll". On 2 December 2026 the live short bio was "Product and growth. Building in public. Experiments welcome." The profile repository was not opened. | The site says COO & CMO at Amplear. It does not say co-founder of Pharoll. Two issues remain possible: a historical company name, and a co-founder attribution that may be inaccurate. Neither is tied to an AI answer. Do not edit the profile until the live page and the career facts are confirmed. |
| Contra | Outdated information | `contra.com/franlouco/about` still uses "Building & shipping ideas" and an Oeiras address. A second retrieved profile, `contra.com/francisco_lourenco_tvg7s03c`, lists `sameAs` links to LinkedIn, X, and franlou.co. | The crossover line was removed from the site sidebar. The about page still uses it once, under the name, as a brand line. |
| X `@franagl` | Incomplete professional context | Bio, via a Nitter mirror: Ops, Growth & Marketing at Amplear, advisor at Coompass and Superstables, ex BEPRO and Polkamarkets, Lisbon, franlou.co. | Consistent on the companies. Adds Lisbon, which the site deliberately does not. |
| Medium, Astronaut Capital, 14 April 2021 | Investor-authored analysis | Names Francisco Lourenço as CMO, previously digital marketing at Würth. Accurate for that date. Reclassified on 2 December 2026. Not independent journalism. | Historical. Do not "correct" it into the 2026 title. |

No external profile was edited from this repository. The table above is the retrieved state from 1 December 2026, and from the early 2 December short-bio re-read. It is not rewritten into the later after state.

## Profile sprint, 2 December 2026

The owner edited LinkedIn and GitHub outside this repository. Those edits are recorded in [professional-entity-consistency-audit-v1.md](professional-entity-consistency-audit-v1.md) and [profile-implementation-log-2026-12-02.md](profile-implementation-log-2026-12-02.md). They were not independently re-fetched after the screenshots.

What changed, on owner evidence:

- LinkedIn headline, banner, About, named experience descriptions, Projects, Contact, and five Featured links. "15+ years" became "over a decade of experience". Pharoll in the updated profile copy became AMPLEAR. IBC Group moved to historical tense. Skills were not reorganised.
- The GitHub profile README was retrieved during the audit and contained "COO/CMO & Co-Founder @ AMPLEAR". The owner then removed the Co-Founder attribution. The role line now reads "COO, Growth & Marketing". The updated README was not fetched again. The short bio and the website repository description were confirmed by screenshot. The repository website field was still on the www domain.
- X was audited from screenshots. The Useless Ads bio, banner, pinned post, photograph, username, and website link stay. An executive replacement was not implemented. The IBC Group affiliation badge was not removed.
- Contra is out of scope. The historical rows above stay. No new Contra activity is proposed.

The site experience list still says "COO & CMO" at Amplear. The GitHub README now says "COO, Growth & Marketing". Those strings are not the same. The on-site Coompass case study still prints "CMO & Co-Founder". Neither line was edited in this sprint. CTRL-03 still does not prove that Francisco founded AMPLEAR. The indexed Pharoll sentence is not recorded as the cause of any AI answer.
