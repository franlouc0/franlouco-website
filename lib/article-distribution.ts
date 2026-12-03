import type { Article } from "./articles";

export const distributionArticle: Article = {
  id: "ai-made-building-easier-distribution-is-still-hard",
  title: "AI Made Building Easier. Distribution Is Still Hard.",
  seoTitle: "AI Made Building Easier. Distribution Is Still Hard.",
  ogTitle: "AI Made Building Easier. Distribution Is Still Hard.",
  subtitle:
    "Why the falling barriers to software development make customer understanding, commercial judgement and distribution more important.",
  description:
    "AI makes software development more accessible, but customer acquisition remains difficult. A founder's perspective on product validation, demand and distribution.",
  ogDescription:
    "A founder and technology executive's perspective on AI-assisted development, commercial validation and the challenge of establishing repeatable customer acquisition.",
  date: "2026-12-02",
  updated: "2026-12-03",
  author: "Francisco Lourenço",
  category: "AI, Product & Growth",
  language: "en-GB",
  tags: [
    "AI-Assisted Development",
    "Product Strategy",
    "Distribution",
    "Growth Strategy",
    "Building in Public",
    "Entrepreneurship",
    "Cursor",
    "Micro-SaaS",
    "Customer Acquisition",
    "Commercial Validation",
  ],
  content: `
In October 2026, I started building an advertising platform whose entire commercial proposition revolved around promising nothing.

The idea was deliberately absurd. Founders, developers and independent businesses could rent an advertising spot for $0.99 per week on a platform that made no promises about their return on investment. I called it Useless Ads. The product is at [uselessads.site](https://uselessads.site/), and the longer account of the experiment is [I built an advertising platform that promises nothing](/work/i-built-an-advertising-platform-that-promises-nothing).

Cursor, and infrastructure that already existed, made it possible for me to build a working application on my own: authentication, payments, subscriptions, advertising inventory and product analytics. The stack in the case study is Next.js, React, TypeScript, Tailwind, Supabase, Stripe, Resend and Vercel. I am not a specialist software engineer. I could carry a commercial application further than I could have carried it alone a few years ago.

About six weeks into the public experiment, the numbers were small and specific. Approximate founder-reported revenue was €140 in total and about €15 in monthly recurring revenue. Fifteen of fifty regular advertising spots were occupied. The product's own statistics, recorded on 30 November 2026, showed 15,288 advertisement views and 541 advertisement clicks. Those are recorded interactions, not unique visitors and not verified results for the advertisers.

The question the experiment did not answer was the one that mattered next. Could I consistently acquire paying customers outside my existing network?

The project demonstrated technical feasibility and an initial willingness to pay. It did not establish repeatable distribution. That distinction is the reason for this essay. I have spent years on the other side of the same problem: digital commerce inside a sales organisation at Würth Portugal, founder-level commercial responsibility as co-founder and CMO at Polkamarkets, developer adoption at BEPRO Network, marketplace development at Coompass, client growth at IBC Group, and the combined product and commercial brief as COO and CMO at Amplear. AI had changed what I could build independently. It had not changed the fundamental requirement to build something people wanted, establish a reason for them to purchase it and find an effective way to reach them.

:::quote AI had changed what I could build independently. It had not changed the fundamental requirement to build something people wanted.

## The economics of building software are changing

A commercial software product used to ask a small team to cover product judgement, interface design, frontend and backend development, a database, authentication, payments, analytics, deployment and the work of keeping the result running. Those were not always different people. They were different kinds of work, and the cost of covering them was one reason a founder paused.

Two changes are easy to collapse into one. Stripe, Supabase, Vercel, Resend and services like them had already removed a large amount of undifferentiated implementation, before the current coding tools were widely used. AI-assisted development, in my case through Cursor, then made it more practical to understand those services, wire them together and change the product without a separate engineering queue. I do not attribute the whole shift to AI. A payment still has to be verified. Permissions still have to refuse the wrong person. A production application still needs attention to security, reliability, testing, maintenance and the customer who writes when something fails. None of that disappeared because a model could draft the first version.

There is also a useful piece of research that refuses a simple story. In July 2025, METR published a randomised study of 16 experienced open-source developers working on large repositories they already knew. Early-2025 AI tools were allowed on some real tasks and not on others. The developers expected to be faster. In that setting, allowing the tools increased completion time by about 19%. METR has since described those results as historical, and has said they no longer represent the current effect of AI models on that kind of work. I am not using the study to claim that AI makes development slower or faster in general. A result about experienced engineers on mature codebases is not a result about a founder assembling a first product from existing services. The write-up is [METR's July 2025 study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/).

My own experience has been less about eliminating development work and more about expanding the range of work I can undertake independently. That is a meaningful change. It is not the same as eliminating the complexity of software development.

## The ability to build something is not evidence that it should exist

When implementation is expensive, the expense itself forces a conversation. A team that will spend months on an idea has a practical reason to ask whether the idea deserves the months. When the first version can appear in days, that pressure weakens. The opportunity is real. More ideas can be tried. The temptation is also real. A feature, or a whole product, can be pursued because it has become buildable.

Technical feasibility, customer relevance, commercial value, opportunity cost and the readiness of the business are different questions. I have written about the continuing cost of a feature, once it exists, in [The Hidden Cost of Building Features Nobody Needs](/articles/the-hidden-cost-of-building-features-nobody-needs). This essay is about the earlier cut: whether the ability to build is being mistaken for a reason to build, and for a way to find customers.

Visible development is a generous source of progress. A screen changes. A payment succeeds in test mode. A deployment goes out. Customer learning is stingier. Interviews wander. People do not reply. A small acquisition test produces a number too thin to interpret. It is easy, under those conditions, to do the work that feels like movement. The cost of building may have declined. The importance of deciding what to build has not.

:::quote The cost of building may have declined. The importance of deciding what to build has not.

I am not arguing that software development has become easy, or that specialist engineering no longer matters, or that distribution is always the harder problem. A company with a broken product and a full pipeline has a product problem. A company with a product people already pay for, and no way to meet the next customer, has a distribution problem. The priority depends on the operating condition. The mistake is assuming the condition from the fact that the code can be written.

## What building Useless Ads actually taught me

Useless Ads offered real advertising placements and refused to promise a commercial return. The joke was the positioning. The operations were ordinary. Someone had to be able to create an account, pay, keep or cancel a subscription, occupy a spot, and see what the placement had recorded. Optional logo and bold-text upgrades, rarity indicators, a public roadmap, prepaid terms, complimentary placements and a premium podium sat around that core. I do not need every one of them for the argument. I need the fact that a satirical sentence still became a commercial application with money moving through it.

The historical snapshot below is tied to late November 2026, roughly six weeks after the public experiment began. It is not a current trading update. The euro figures are approximate and founder-reported. They are not an audit, and they are not profit. Occupied spots were counted on 26 November. The views, clicks and the aggregate click-through rate come from the product statistics on 30 November. Fifteen occupied spots out of fifty is 30% of the regular inventory. That is occupancy, not a conversion rate, and it is not fifteen recurring subscriptions. Three active recurring subscriptions is the recurring count I am willing to state. Recorded views are not unique visitors. Recorded clicks are not purchases on the advertisers' own sites.

A separate public view, TrustMRR, showed dollar figures on its own terms: $143 in all-time revenue, $13 in monthly recurring revenue, and three active recurring subscriptions. I am not converting those dollars into the euros, and I am not treating either set as a correction of the other. They are different cuts of a small experiment.

:::figure distribution-evidence

What each kind of evidence can support is narrower than a launch story usually allows. Implementation showed that the application could be built and operated. Revenue showed an initial willingness to pay. Recorded interactions showed that placements were being seen and clicked. Three subscriptions showed that some activity was recurring at the start. None of that showed a repeatable way to find the next paying customer, longer retention, a return for the advertisers, profitability, product-market fit or a business that could sustain itself.

:::quote A functioning product and early transactions represented meaningful progress. They did not establish product-market fit.

Building a product, taking money for it, finding customers repeatedly and keeping a business alive are four achievements. Useless Ads reached the first and touched the second. The value of the experiment, for this argument, is the information.

## Distribution is more than publishing content

Distribution, as I am using the word, is the collection of mechanisms through which a business repeatedly reaches relevant potential customers and creates opportunities for them to experience and purchase its product.

That is wider than a marketing calendar. Search, writing, direct sales, founder-led outreach, partnerships, integrations, existing customers, referrals, marketplaces, directories, communities, paid acquisition and a developer ecosystem can all be part of it. Which of them fits depends on the customer, the buying process, the economics and the capabilities the business already has. A list of channels is not a system. A system reaches the right people often enough that the business can learn, and later sell, without starting from zero each time.

Publishing is one contribution to that system. It is not the system. I could describe Useless Ads in a way that other founders found interesting, and still fail to reach people who had something they wanted to advertise. The audience for a product story and the audience for the product are allowed to be different people. A founder can publish an interesting product announcement without reaching the people most likely to purchase the product.

How a commercial system has to keep working after the presentation is a related argument, in [Go-to-Market Is an Operating System, Not a Presentation](/articles/go-to-market-is-an-operating-system-not-a-presentation). The point here is prior. Before the operating rhythm, there has to be a plausible way of meeting the customer at all.

## Building in public is not a guaranteed acquisition strategy

Building in public, in the sense I mean, is doing the work where other people can see it: the product, the decisions, the numbers, the parts that did not go well. It can produce early reactions, a public record of how the thing was made, relationships with other founders, and a setting in which a small commercial experiment is legible. Those are real goods. They are not the same good as a renewable way to acquire customers.

Someone can admire the implementation and have no use for the software. Someone can enjoy the joke and have nothing to advertise. Another founder can support the experiment because they recognise the condition of building alone. I valued those responses. They did not tell me whether a stranger with a budget would rent a spot next month. On Useless Ads, X was the channel I kept. I posted development updates, the offer, and the revenue as it actually was. I wrote directly to founders, developers and people I already knew. I listed the product in places independent builders look, including [DiscoveryLoop](https://www.discoveryloop.live/p/useless-ads-b7c9ed68) and [TrustMRR](https://trustmrr.com/startup/useless-ads). I tried Reddit. At least one promotional post was removed, which taught me the ordinary lesson that a community will not carry a launch that ignores its rules. LinkedIn was considered at the start and then dropped from the ongoing approach. I cannot attribute a defined number of customers to any one of those channels, so I will not invent one.

Warm introductions and an existing network can start a business. They did some of that work here. A sustainable distribution mechanism needs to establish how the business continues reaching customers beyond that network, unless the network itself is sufficiently renewable and commercially relevant. Mine was useful. It was not, on the evidence I have, a machine I could turn to for the next fifty advertisers.

## Attention, intent and demand are different things

I use five labels so that I stop treating every sign of life as the same kind of evidence. Attention means someone encountered the proposition. Interest means they wanted to understand it. Intent means they did something associated with evaluating or buying. Payment means they exchanged money. Continued value means they came back, renewed, or recommended the product because it kept being useful. The labels are a proposed way of reading a market, not a research instrument and not a funnel with a required order. Some people pay immediately. Some evaluate for a long time. Some recommend a product before they buy it.

:::figure distribution-signals

The distinctions are ones I had already needed in other markets. A community can be large without adopting a product. Interest in a token is not the same fact as demand for the product the token is attached to. I have written about that gap in [Product-led growth for Web3 teams](/articles/product-led-growth-for-web3-teams) and in [Building community before the token](/articles/building-community-before-the-token). A developer registration is not an integration. A social interaction is not retention. The same separations apply to a conventional software product and to something built by one person. A larger audience does not necessarily represent stronger customer demand.

On Useless Ads, recorded views were attention inside the product. Clicks were a step further, and still not a result for the advertiser. Revenue was payment. Three recurring subscriptions were the beginning of continued commercial activity, not proof that it would last. Occupied inventory was not the same thing as those subscriptions.

## Distribution is a product decision

The product changes the route. A self-service tool, developer infrastructure, enterprise software and a marketplace do not ask the customer to do the same work, so they cannot share a distribution plan. Acquiring one side of a marketplace does not create the value if the other side cannot support a useful interaction.

BEPRO Network is where this stopped being abstract for me. Commercial development and partnerships depended on whether developers could actually use the infrastructure: documentation, implementation examples, integration support, reliability, a clear use case. Those resources are product and distribution at the same time. The case is [Scaling protocol adoption through partnerships, not hype](/work/scaling-sales-partnerships-blockchain). I am not adding adoption or revenue figures the record does not contain. When the relationship changes what the product enables, rather than only who can find it, that is a product decision. I go further on that distinction in [Why Partnerships Should Be a Product Strategy](/articles/why-partnerships-should-be-a-product-strategy).

Coompass made the two-sided version obvious. Marketplace development only produced commercial value when companies and nonprofit organisations could find a useful interaction, not when one side had been recruited in isolation. I contributed through that marketplace work. I am not a founder of Coompass. The published early ecosystem account is [How we achieved 166% MoM NGO growth in an ESG marketplace](/work/how-we-achieved-166-mom-ngo-growth). I am not treating those early figures as a mature marketplace, or as profit.

A product built without an initial distribution hypothesis may require significant commercial reconsideration after launch. That is not an argument for a finished acquisition system before any experiment. It is an argument for a plausible guess, early enough that it can change what gets built. If the only way to sell a product is a conversation the price cannot support, the product and the route to the customer are already in conflict.

## Distribution existed before AI, and its fundamentals remain relevant

At Würth Portugal the work was digital marketing and e-commerce inside a company that already sold. The useful assets were not a new audience invented by the website. They were existing customers, commercial relationships, sales representatives, purchasing habits and a working knowledge of what those customers needed. The e-commerce platform was another way to serve a market the organisation could already reach. I am not reciting growth figures from that period. The lesson is enough. An existing distribution capability can make new technology substantially more useful.

The same pattern shows up elsewhere, with different assets. A founder who can already reach buyers tests a product under different conditions from a founder starting without those relationships. AI can widen who is able to implement. It does not remove that difference, and an established company does not automatically have the better distribution. Relationships help when they are relevant and still alive.

## The Distribution Readiness Framework

Before I would spend much more on a product, I want six questions in ordinary language. I call the set the Distribution Readiness Framework. It is a proposed method for this essay, informed by the work above. It is not a score, it was not a process I ran at IBC Group or anywhere else, and it does not predict that a product will succeed. The point is to find the commercial uncertainty while there is still time to let it influence the build.

### 1. Customer

Who, specifically, has the problem? A segment can be a kind of company, a kind of buyer, a behaviour, or a situation. "Businesses" is not a segment. Neither is "users". The useful description is narrow enough that I could find those people and recognise them, and wide enough that a business could exist. Who uses the product and who is allowed to pay are often different people. Naming both is part of the question.

### 2. Problem

How often does the problem happen, and what does it cost to leave it alone? Frequency, severity, the current workaround, and whether anyone is motivated to change are the contents. An interesting problem and a problem someone will act on are not the same. If the current alternative is good enough, the product is a hobby with a checkout page.

### 3. Access

How will the business meet those people more than once? Search, direct sales, a community, a partner, an integration, an existing relationship, a referral or a marketplace: the answer should be a route, not a catalogue. "We will post on social media" is an activity. "The buyers already gather in this place, and we can be useful there" is a hypothesis that can be tested.

### 4. Trust

What does a sensible customer need before they will try the product or pay for it? A working product, a price they can understand, a demonstration, documentation, a clear account of how data is handled, security information, evidence from someone like them, or simply a person they already believe. The list changes with the product. A weekly joke of an advertisement and a system that sits inside a company's payments do not ask for the same proof.

### 5. Economics

Can the way the product makes money support the effort of finding the customer? Price, margin, how long customers stay, the support they need, the sales effort, the cash cost of acquisition, the founder's time, and what else that time could have done. I am not offering a universal ratio of acquisition cost to lifetime value. I do not have a retention model that would make one honest, and organic work is not free just because no invoice arrives from an advertising platform.

### 6. Continued value

Why would the customer stay, come back, or send someone else? Repeat use, a renewal, a transaction that worked, a larger purchase, an unprompted recommendation, or a job the product keeps doing. The first payment and the reason to pay again are different commercial events. A business can win the first and still have no answer to the second.

:::figure distribution-readiness

The six questions will not be perfectly answered before anything is built. They should be answered well enough that the next month of product work is connected to a commercial question, rather than to the pleasure of seeing the software grow.

## Choosing a distribution model that fits the business

Acquisition mechanisms are not interchangeable, and the comparison below is an illustration rather than a channel plan. A business product can still grow by self-service. A consumer product can still grow through a partnership. Several mechanisms usually operate together. The test is whether the mechanism matches the price, the buyer and the effort.

:::table distribution-models

Useless Ads made the mismatch easy to see. A conversation with a founder was a good way to learn. It was a poor permanent method for selling a subscription priced at less than a dollar a week. I am not calculating a lifetime value, because I do not have the retention to support one. The mechanism used to learn about customers does not necessarily need to become the mechanism used to acquire them at scale.

## AI can make marketing more efficient without creating better distribution

AI is genuinely useful on the implementation side of commercial work. It can help gather and compress research, prepare a first draft, compare competitors, turn a pile of notes into a structure, and produce the assets a test requires. It can also help a team look at feedback without pretending the summary is the decision.

At IBC Group, between August 2025 and July 2026, I was Web3 Marketing and Growth Manager. The public account is [From strategy to systems: driving growth at IBC Group](/work/driving-growth-web3-blockchain). One method I used with the growth team was "From Slides to Systems - Turning GTM Strategy Into Productized Execution Pages". The showcase is [From Slides to Systems](https://ibc-growth-system-framework.vercel.app/). The sequence was simple. Gather the client context. Synthesise it with a language model. Turn that into an implementation brief for Cursor. Build a working resource the team could still use after the meeting. The clients and initiatives in view included REalloys, LitVM, SIXR Cricket, SendFeedback.ai and that internal framework. I am not claiming a productivity gain, an adoption rate or a campaign result. I am not claiming that the frameworks in this essay were used there. The quality of the page depended on the quality of the original information, on whether the strategic choices were sound, on how clearly the requirements were written, on a person checking the result, and on whether anyone actually used it.

How that kind of workflow changes the operating model of a growth team, rather than the separate problem of finding customers, is [How AI Is Changing the Operating Model of Growth Teams](/articles/how-ai-is-changing-the-operating-model-of-growth-teams).

That is the general limit. More pages do not create search demand. More outreach does not create a buyer. More content does not create relevance. AI can make the implementation of a distribution strategy more accessible. It can also make an unsuitable distribution strategy easier to repeat.

:::quote AI can make the implementation of a distribution strategy more accessible. It can also make an unsuitable distribution strategy easier to repeat.

## The build-distribution imbalance

The build-distribution imbalance, as I would define it, occurs when an organisation's ability to produce software grows faster than its ability to establish customer access, validate demand and support commercial adoption. It is a description of an operating condition. It is not a law, and it is not a chart of an industry.

It happens for ordinary reasons. Development progress is easy to see. Implementation is more directly under the team's control than a stranger's decision to pay. Customer behaviour stays uncertain. Building feels like progress on a day when an experiment feels like silence. AI lowers the effort required to start the next piece of implementation, which makes the imbalance easier to fall into and does not make it inevitable. Some companies have the opposite problem. They can reach customers and cannot build the product those customers need. The drawing below is one possible shape, not a claim that distribution always lags.

:::figure distribution-imbalance

The consequences are practical. More features. More maintenance. A harder product to explain. Time that was not spent learning whether anyone can be reached. A team that is busy and still commercially still. The response is not a rule to build less. It is a habit of tying the next build to something the business needs to learn or to deliver. How an initiative fails when the operating conditions are missing is a separate essay, [Why Most Startup Growth Strategies Fail at Execution](/articles/why-most-startup-growth-strategies-fail-at-execution).

## A practical framework for choosing what to do next

The Build-Distribution Matrix is the second method. It puts product evidence on the horizontal axis, from limited to stronger, and distribution evidence on the vertical axis, from limited to stronger. The four cells are operating conditions, not scores and not permission. I am not claiming this grid as a historical method from any employer. It is a way of asking which uncertainty deserves the next block of attention.

### Product uncertainty and distribution uncertainty

When the business neither understands the problem well nor knows how to reach the people who have it, the priority is market learning. Conversations, a narrow piece of research, a simple prototype, a test of the proposition, a small attempt to reach the supposed customer. The aim is to spend as little as possible to find out whether the important assumptions are even plausible.

### Product uncertainty with established customer access

When the business can already reach relevant people, and still does not know whether the product is valuable to them, the priority is product validation. Access is not demand. Use the access to test utility, willingness to pay and whether anyone would come back. A prototype in front of the right people is more informative than another feature built in private.

### Product evidence with distribution uncertainty

When there is encouraging evidence that some customers value the product or will pay, and no repeatable way to meet the next ones, the priority is distribution testing. That can be a focused channel test, a sharper segment, a change in positioning, a partnership, or a hard look at whether the economics of acquisition can work. Useless Ads sits near this cell only with a qualification. There was initial evidence of a working product and of payment. The evidence of continued value was thin, and the acquisition evidence stopped at the edge of my own network. I am not placing the project in a cell labelled "validated".

### Product evidence and repeatable distribution evidence

When both sides are stronger, the priority is to evaluate expansion, not to assume it. Evidence quality, retention, margin, the cost of acquiring the next customer, operational capacity, risk and the resources actually available still have to be looked at. A full cell is not an instruction to scale.

:::figure distribution-matrix

A technically capable team does not automatically need another sprint. A team that is good at acquisition does not automatically need another campaign. The useful investment is the one that addresses the uncertainty the business has not yet resolved. Which constraint deserves attention first, across a whole company rather than across these two axes, is the subject of [What I Look for When Auditing an Early-Stage Technology Business](/articles/what-i-look-for-when-auditing-an-early-stage-technology-business). Whether the opportunity deserves an organisational commitment at all is a different question, in [Why Founders Need Operators, Not Just Strategists](/articles/why-founders-need-operators-not-just-strategists).

If you want to place a live situation on the same grid, the assessment below stays in the browser. It does not certify the business, and it does not send the answers anywhere.

:::distribution-assessment

## Commercial validation should influence the product roadmap

The roadmap is where this stops being a diagram. A business product may need a clearer demonstration because prospects cannot see what it does. A self-service product may need a shorter path to the first result. A marketplace may need better matching because the participants it has already acquired cannot find each other. Those are product decisions caused by a commercial observation. Security, reliability, accessibility and other obligations can justify work with no growth experiment attached. The longer treatment of what a feature costs to own is in [The Hidden Cost of Building Features Nobody Needs](/articles/the-hidden-cost-of-building-features-nobody-needs).

A useful roadmap becomes more useful when the organisation can explain why a particular feature deserves attention at a particular moment. "We can build it now" is becoming a weaker explanation. It was never a strong one.

## Distribution has economics, even when it is organic

Calling organic acquisition free confuses the absence of an advertising invoice with the absence of a cost. The founder's time, the research, the writing, the hours in a community, the follow-up, the search work and the slow construction of a relationship are all resources. They can be well spent. They are still spent.

On a product priced at $0.99 a week, that cost becomes obvious quickly. A long conversation can be worth having if it teaches something about the customer, the objection, or the words that make the offer legible. The same conversation is difficult to justify as the permanent method of selling the subscription. I am not publishing a timesheet, and I am not inventing an acquisition cost for Useless Ads. I did not keep the inputs that would make one honest.

It also helps to say what an activity was for. Selling, understanding a customer, finding the language, building a relationship, leaving a public record and collecting product feedback are all legitimate. They are not all efficient acquisition. Counting them as if they were makes a quiet channel look cheaper than it was. A founder-led conversation might justify its cost if it provides valuable commercial learning. The same conversation may be difficult to justify repeatedly as a method of selling a low-cost subscription.

## Trust becomes more important when software becomes easier to produce

As more people can ship something that looks finished, a polished interface carries less information. It does not establish reliability, data handling, continuity, support or organisational capability. Clear language, a price that matches the page, and evidence that someone received the value they were offered still matter. Some of those can be drafted with AI. Their credibility depends on what the organisation actually delivers.

There is a separate finding about trust in the tools themselves, and I want to keep it separate. In the [2025 Stack Overflow Developer Survey](https://survey.stackoverflow.co/2025/ai), more respondents said they distrusted the accuracy of AI tools than said they trusted it: 46% against 33%, with about 3% saying they highly trusted the output. That is a self-selected survey of developers, not a study of buyers. It says something about confidence in AI-generated output among people who build software. It does not say that customers distrust products because AI was used to build them, and I am not claiming that AI reduces customer trust. Confidence in a model's draft, confidence in the organisation shipping the product, and confidence in a particular commercial promise are three different judgements.

## A 30-day distribution validation experiment

Distribution-led validation is a proposed month of work for reducing uncertainty about the customer, the proposition and one way of reaching people. It is not a promise of revenue, and it is not a promise of product-market fit. Thirty days will be too short for an enterprise sale or any market with a long evaluation. The useful output is a better decision about the following month.

### Week 1. Customer and access hypothesis

Name a customer group that is specific enough to find. Write down the problem, what people do instead, and where those people can actually be reached. Choose one primary mechanism and one supporting mechanism. Write the assumptions in sentences that could turn out to be false. The output is a set of commercial assumptions, not a campaign.

### Week 2. Proposition testing

Put the proposition in front of relevant people. Talk to them. Use a prototype where a prototype would teach more than a paragraph. Collect the objections. Notice where they misunderstand the offer. Ask what they would need in order to try it or pay, and do not treat encouragement as intent. The output is initial customer evidence, including the evidence that the idea is weaker than it felt.

### Week 3. Distribution experiment

Pick an audience, a message and a mechanism, and decide in advance what behaviour would count as a response. That might be a reply to a direct note, a conversation with a partner, a page aimed at a search demand that already exists, a referral, or another route that fits the business. Run it narrowly enough that a result can be read. The output is evidence about the channel and about the customer, not a growth rate.

### Week 4. Review and decide

Did the business reach the people it named? Did they understand the proposition? Did they evaluate it? What stopped them? Did anyone show a willingness to pay? What is still unknown? The next decision can be to continue, to narrow the customer, to change the promise, to fix the path into the product, to try a different mechanism, or to stop. The output is a priority based on what happened, not on what the month was supposed to prove.

:::figure distribution-validation

## What this means for founders and technology executives

The practical question is which use of the new capability would help. Investigating an idea before a large commitment, building an internal resource, prototyping an experience, compressing research or testing a commercial hypothesis are different jobs, and only some of them matter in a given quarter.

At Amplear, where I work as COO and CMO, that question is which of product development, marketing, growth, commercial planning and team capacity is actually constraining the outcome. I will not discuss private finances, unreleased plans, shareholders or internal disagreements. One organisation needs customer research. Another needs implementation, adoption, a commercial experiment, cleaner information or two functions aimed at the same priority. AI does not choose among those. A person who is accountable for the outcome does.

## The advantage may lie in what cannot be generated

Some commercial assets are slow because they are made of experience. A relationship with a customer. Trust that has survived a delivery. Knowledge of how a particular market buys. A partner who will actually introduce the product. A reputation for solving a specific problem. Access that already exists. The scar tissue of a product that people did or did not adopt. AI can help a company develop these. It cannot declare that they exist, and it cannot supply their quality.

I am not saying they are impossible to copy. Their value comes from being real in a market, not from being written down. Polkamarkets taught me, as co-founder and CMO, to separate community attention and token interest from product adoption and from a business that could last. The public account of the raise is [How we raised $715K in an IDO without relying on hype](/work/how-we-raised-715k-ido). I am not retelling it, and I am not treating the raise as lasting adoption. Where a company can already meet the market, new technology is easier to aim. This is why distribution deserves to be considered a capability rather than a collection of marketing activities.

## Building was never the whole business

Useless Ads established a narrow and, to me, useful set of facts. I could develop a commercial application independently, with working payments and subscriptions, with analytics that counted what they claimed to count, with real transactions and an initial willingness to pay, and I could do the distribution myself well enough to learn its limits. It did not establish repeatable acquisition, long-term retention, a sustainable business, profitability, or product-market fit.

I am glad I built it. The modest numbers are part of what made the lesson legible. Reducing the difficulty of implementing software does not, by itself, reduce the difficulty of building a company.

The next generation of technology companies will continue benefiting from increasingly capable development tools. Founders will be able to investigate more ideas. Small teams will be able to accomplish more. The initial investment required to test some opportunities may continue declining. But customers will still need a reason to care. They will still need to understand the product, trust the organisation providing it and experience sufficient value to remain. Businesses will still need to establish how those customers can be reached repeatedly and economically.

AI has made it easier to turn an idea into software. The more consequential challenge remains turning that software into something the market wants. Building creates the opportunity. Distribution connects it with the market. Value gives the market a reason to stay.
`.trim(),
};
