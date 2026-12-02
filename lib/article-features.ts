import type { Article } from "./articles";

export const featureCostArticle: Article = {
  id: "the-hidden-cost-of-building-features-nobody-needs",
  title: "The Hidden Cost of Building Features Nobody Needs",
  seoTitle: "The Hidden Cost of Building Unnecessary Features",
  ogTitle: "The Hidden Cost of Building Features Nobody Needs",
  subtitle:
    "Why the true cost of product development extends far beyond implementation, and why knowing what not to build is a critical business capability.",
  description:
    "Why unnecessary software features create hidden costs. A practical product prioritisation framework for founders, product leaders and AI-assisted development teams.",
  ogDescription:
    "A product leadership perspective on feature debt, continuing software ownership, customer validation and AI-assisted development.",
  date: "2026-12-02",
  updated: "2026-12-02",
  author: "Francisco Lourenço",
  category: "Product Management & Technology",
  language: "en-GB",
  tags: [
    "Product Management",
    "Product Strategy",
    "Feature Prioritisation",
    "Feature Debt",
    "AI-Assisted Development",
    "SaaS",
    "Product Development",
    "Customer Validation",
    "Business Operations",
  ],
  content: `
One of the most satisfying aspects of building software independently is the ability to turn an idea into something functional without waiting for someone else to implement it. During the development of Useless Ads, I experienced this directly. Using Cursor, AI-assisted development workflows and existing software infrastructure, I could move between product decisions, interface development, payment integration, analytics and deployment within the same working environment. A new idea could become a functioning part of the application relatively quickly.

That freedom was valuable. It also introduced a problem. When another feature became technically achievable, it became increasingly tempting to build it. I have seen the same temptation in founder-led work at Polkamarkets, in marketplace development at Coompass, in infrastructure at BEPRO Network, in a sales organisation at Würth Portugal, in client work at IBC Group from August 2025 to July 2026, and in the COO and CMO scope at Amplear. Attractive features can still, together, produce a product the organisation cannot explain or support.

The distinction I keep returning to is between technical feasibility and product judgement. A feature may be relatively inexpensive to build. That does not necessarily make it inexpensive to own.

:::quote A feature may be relatively inexpensive to build. That does not necessarily make it inexpensive to own.

## The feature is not the product

Customers do not buy a backlog. They buy a way to get something done. An employee feedback platform is valuable if it helps a company run a useful feedback process. A marketplace is valuable if it produces interactions that are worth having. Developer infrastructure is valuable if people can build and operate applications on it. A reporting product is valuable if someone can understand or communicate the information they actually need. The screens, exports, permissions and integrations are mechanisms. They are not, by themselves, the outcome.

It is easy to manage a product as if the mechanisms were the result. A completed roadmap item, a released feature, a week of development, a larger codebase, another integration or a cleaner interface can all show that work happened. None of them establishes that a customer is better off, or that the commercial model is stronger. The team can deliver every scheduled feature while making relatively little progress towards improving the customer's experience or strengthening the commercial model. Product management, at the level that matters, connects what the company builds with what customers need to accomplish. I have written about the gap between attention and continued use in [Product-led growth for Web3 teams](/articles/product-led-growth-for-web3-teams). The same gap appears inside the product, between a capability that exists and a job the customer can finish.

## Why companies build features they do not need

Unnecessary functionality rarely arrives labelled as waste. It arrives as a customer request, a stalled sale, a competitor's feature list, a founder's long-held idea, an elegant engineering option, a marketing need or an adjacent opportunity. Each source can be legitimate. The failure is treating the proposal as a decision.

I see five patterns often enough to name them. A requirement from one customer is rewritten as evidence of general demand, before anyone has asked whether the next ten customers have the same job to do. A competitor comparison becomes a roadmap, and the company starts reproducing functionality without establishing that its own customers need that shape of product. Weak conversion or a thin pipeline is interpreted as proof that the product is missing features, when the more honest reading may be that the offer, the audience or the reason to buy is unclear. A long-term vision is pulled forward into the current sprint, so the company builds the product it hopes to be before it can operate the product it is. And, increasingly, a feature is built because implementation looks cheap. AI-assisted development has made that last pattern easier to fall into. Technical feasibility establishes that something can be built. Product judgement determines whether it should be.

:::quote Technical feasibility establishes that something can be built. Product judgement determines whether it should be.

None of this is an argument for a smaller product as a virtue. Enterprise software, developer infrastructure, financial applications and multi-sided marketplaces often need real complexity. The question is whether the complexity is justified by the job the product is there to do, and by what the business can continue to support.

## A feature is a continuing business commitment

I use the phrase Total Feature Commitment for the wider set of responsibilities that arrive with a capability, not only the work of building it. The Total Feature Commitment describes the technical, commercial, operational and lifecycle responsibilities associated with introducing and maintaining a product capability. Implementation is the part that shows up in a sprint. Ownership is the part that remains after the release note has been written.

:::table feature-costs

A small interface correction may add little to any of those columns. A new subscription model, a new participant type in a marketplace, or a reporting system with permissions and schedules can touch all of them. Some of the cost is money. Some of it is time, complexity, customer friction, organisational capacity or risk. The categories overlap, and they should not be added as if they were line items in the same ledger. Development cost represents only one part of feature ownership.

:::figure feature-commitment

A hypothetical labour illustration makes the shape visible without pretending to be a company account. Sixteen hours of implementation at €50 an hour is €800. If maintenance, documentation and coordination then take four hours a month, that is €200 a month, or €2,400 over a year, and €3,200 in total. Three quarters of that labour sits after the feature ships, and the total is four times the initial build. The assumptions are constant, and the figures are not expenditure from Amplear, Coompass, Useless Ads or any other company. They leave out infrastructure, third-party fees, different rates, lost opportunities, customer friction, risk and the cost of eventually removing the feature.

## What building Useless Ads taught me about product complexity

Useless Ads was built around a deliberately small offer: advertising placements starting at $0.99 a week, without a promise about what those placements would return. The product is at [uselessads.site](https://uselessads.site/), and the account of the experiment is [I built an advertising platform that promises nothing](/work/i-built-an-advertising-platform-that-promises-nothing). The offer is simple to say. The product still had to know who a customer was, which spots existed, whether a payment had succeeded, whether a placement was a subscription, a prepaid term or a complimentary spot, who could see what, and what the public statistics were actually counting.

Those responsibilities are not independent. A subscription is a continuing entitlement, not a one-off charge. A failed payment can change whether an advertisement should stay visible. A prepaid term ends on a date, while a recurring subscription ends when it is cancelled or the payment fails. A complimentary placement can occupy inventory without representing a paying customer. The reporting has to be able to tell those states apart, or the board will look healthier than the business. I am not saying any particular part of Useless Ads was a mistake because the revenue stayed small. I am saying the next feature had to be judged against a system that was already connected.

:::figure feature-useless

:::table feature-snapshot

The experiment established that the product could be built, that some people would pay, and that advertisement interactions could be recorded. It did not establish a repeatable way to find the next customer beyond the network I already had, durable retention, profit, or product-market fit. Fifteen occupied spots are not fifteen subscriptions. The next feature might have made the application more interesting. It would not automatically have made the business more viable.

## AI changes the economics of implementation, not ownership

AI-assisted development has made some kinds of implementation more accessible to me. Cursor, a working codebase and existing commercial infrastructure let me move from a product decision to a working change faster than I could have done alone a few years ago. I will not generalise that into a claim that AI makes development faster or cheaper in every repository, for every person, or for every kind of work. The results I have seen depend on the task, the codebase and how carefully the requirements were written.

What does not shrink at the same rate is ownership. An assisted payment integration still has to handle a failed payment. A generated permission check still has to refuse the wrong person. An analytics event still has to mean the same thing next month. A customer workflow still has to survive the state nobody drew. A prototype can show feasibility. A production feature creates a continuing obligation to customers and to whoever will change it later. As the implementation effort declines, the decision to build becomes easier to justify. That makes the decision itself more important. Cheaper code is not the same thing as a cheaper product. What that does to customer acquisition, rather than to the next feature, is the subject of [AI Made Building Easier. Distribution Is Still Hard.](/articles/ai-made-building-easier-distribution-is-still-hard).

## Customer requests are evidence, not instructions

A customer request is a gift, and it is not a specification. I separate four things that teams often collapse into one. The request is what the customer asked for. The problem is the condition they are trying to change. The outcome is what they need to be able to do. The intervention is what the business chooses to build or change, which may or may not be the thing that was requested.

Imagine a customer who asks for an automated weekly PDF. The request is clear. The problem might be that performance information is hard to share, that a manager has no login, that the dashboard is difficult to read, or that the company has a recurring internal reporting ritual. A simpler export, a shareable view, a clearer dashboard, better documentation, or a scheduled report could each be the right intervention. The PDF might be the right one. The point of the separation is not to talk the customer out of what they asked for. It is to check whether the implementation addresses the requirement. Listening to customers is essential. Understanding what they are trying to accomplish is more important than simply implementing what they ask for.

:::figure feature-request

## The difference between a missing feature and a missing reason to buy

A prospect who says they would buy if a capability existed has given you a useful sentence. They have not given you a purchase. I want to know how important the underlying need is, whether there is budget, who can actually buy, whether a procurement process exists, whether the rest of the product fits, and whether the same need shows up for anyone else. Informal interest, a repeated objection, a defined buying process, a negotiated scope and a signed agreement are different kinds of evidence. Treating the first as the last is how a roadmap fills up with features that were going to close a deal.

Customer-specific development can still be the right commercial decision. Some enterprise products only complete a sale with a particular capability. A strategic customer can open a market the company wants. That work does not, by itself, prove that the next twenty customers want the same thing, and it does not remove the maintenance that follows. Sometimes the product is missing an important feature. Sometimes the customer is missing a sufficiently compelling reason to buy.

## Marketplaces make feature decisions more complicated

Coompass is the clearest place I have seen a product decision travel. Marketplace development meant the product had to support more than one kind of participant, with different objectives, motivations and constraints. My current relationship with the company is as an advisor, and the published early ecosystem figures are in [How we achieved 166% MoM NGO growth in an ESG marketplace](/work/how-we-achieved-166-mom-ngo-growth). Those figures are not profit, and they are not a mature marketplace. I am not a founder of Coompass.

The scenario that follows is hypothetical, not a record of a Coompass decision. Additional filters can help one group find relevant opportunities, and they can also force the other group to complete a richer profile before they are visible. Or they can raise the quality of the interactions that happen. Which of those is true is an evidence question. I would look at matching, trust, friction, supply and demand, support, and whether each side is better off. The feature should reflect the current state of the marketplace, not only the marketplace the company eventually hopes to operate.

## Product readiness matters more than roadmap completion

At Amplear the product work is shared, and that is the point of holding COO and CMO responsibilities together. Engineering carries implementation, dependencies and reliability. Design carries usability. Marketing carries positioning and what customers are being told. Commercial development carries purchasing requirements and revenue. Operations carries the dependencies, the capacity and whether the organisation can actually run what has been promised. I will not discuss private finances, unreleased functionality or internal product arguments. The public distinction I am willing to make is between expansion and readiness.

A product can contain several attractive capabilities and still be a poor instrument for the workflow a customer has to complete. The following is an illustration, not a description of Amplear. A team is considering sophisticated matching or an advanced reporting module. The existing product still struggles with accounts, payments, onboarding, support, reliability or measurement. In that condition, the impressive capability is being asked to compensate for an unfinished core. An incomplete essential workflow can limit the value of several otherwise impressive features. How a commercial system stays useful after the presentation is in [Go-to-Market Is an Operating System, Not a Presentation](/articles/go-to-market-is-an-operating-system-not-a-presentation). How I decide which constraint deserves attention before recommending more product is in [What I Look for When Auditing an Early-Stage Technology Business](/articles/what-i-look-for-when-auditing-an-early-stage-technology-business).

## Feature complexity creates relationships

A feature is rarely a closed box. Notifications depend on preferences, events, a way to send the message and permission to send it. Subscription tiers depend on pricing, billing, access, support, analytics and the message that confirms the change. A new marketplace participant depends on profiles, onboarding, search, permissions, matching and reporting. Changing one of those later costs more when the others assume it will stay. I do not think every feature multiplies complexity by a fixed amount. Modular design and tests can contain the damage. The question I use is whether the obligation is still justified, not whether complexity follows an automatic curve.

## Feature debt and the cost of product decisions

Feature debt, as I am using it here, describes the continuing obligations associated with functionality whose value no longer clearly justifies its complexity, maintenance or operational requirements. I did not invent the phrase, and I am not claiming a research instrument. I am distinguishing it from two neighbours.

:::table feature-debt

A feature can be well built and still belong in that third row. The code works. Customers rarely need it, the interface is harder to learn because of it, and every future change has to step around it. Or the opposite can be true: something is rarely used and still essential. Password recovery, account deletion, an emergency control, an accessibility setting, a specialist report, a security control and a regulatory export can all look quiet in an analytics dashboard and still be the reason the product is fit to operate. Low usage is a reason to investigate. It is not a reason to delete. The problem is not the existence of additional functionality. It is the absence of a sufficiently strong reason to continue owning it.

:::figure feature-debt

## The Feature Commitment Framework

Before I will treat a capability as something the product should own, I want seven questions answered in ordinary language. I call this the Feature Commitment Framework. It is a proposed method for this essay, informed by the work above. It is not a score, it was not a historical process at IBC Group or anywhere else, and it is not a substitute for engineering judgement.

The problem has to be describable without the solution hiding inside it. "We need a dashboard" is a solution. "Customers cannot tell whether their campaigns are producing a result they can act on" is a problem that can be tested. Evidence is whatever currently supports the claim that the problem is real and that it matters: conversations, usage, commercial objections, support patterns, operational observation, a written requirement. A single request can justify a conversation. It does not, by itself, justify a quarter of engineering time. The outcome is the improvement the feature is supposed to produce, in activation, task completion, retention, conversion, reliability, accessibility or the cost of operating the product. Shipping the feature is not an outcome.

Alternatives are the honest part. The same problem might be met by improving what exists, simplifying a workflow, changing the documentation or the promise, helping manually for a while, using an integration, or trying a smaller version. Total commitment is the model from earlier: what will be built, maintained, explained and perhaps removed. Strategic fit asks whether the capability belongs to the customer the company is prepared to serve. Review criteria are how the company will know later whether the decision was justified, including who owns the review and when the feature would be changed or retired. A reliability fix and a new revenue surface do not share a success metric.

The decision at the end may be to build, to test, to defer or to decline. A row of encouraging answers is not an instruction to start. A one-line interface correction does not need this apparatus. A security, legal, contractual or accessibility obligation can require the work even when the commercial case is dull. The level of scrutiny should match the size of the commitment.

:::figure feature-framework

If you want to run the seven questions against a live proposal, the form below stays in the browser. It does not approve the feature, and it does not send the answers anywhere.

:::feature-assessment

## A feature should have an evidence requirement

Different decisions deserve different evidence. I keep the types separate so that a conversation is not mistaken for a proof, and a proof of a problem is not mistaken for a proof of a solution.

:::table feature-evidence

These are not rungs on a single ladder. A security fix does not have to win a popularity contest. Repeated requests do not prove that the requested design is the right intervention. The distinction I care about is between evidence that a problem exists and evidence that a specific change will resolve it. Analytics can show that people abandon a step in onboarding. That is friction. It does not say whether the step should disappear, whether the screen should be simpler, whether the company is asking for the wrong information, whether the instructions are bad, or whether something is broken. The problem can be well supported while the solution remains uncertain.

:::quote The problem can be well supported while the solution remains uncertain.

## The Feature Investment Matrix

The second method is a way of matching the response to what is known. The Feature Investment Matrix puts the strength of evidence for the proposed intervention on one axis and the size of the continuing commitment on the other. It is not an impact-versus-effort grid. Impact and the initial build are useful, and they are not the question I am asking. I am asking whether we know the intervention works, and what we will still be responsible for after it ships.

Limited evidence and a limited commitment point to an experiment: a prototype, a temporary version, a manual process or a small customer test. Stronger evidence and a limited commitment may justify building, subject to what the company is already carrying and to risks the grid does not show. Limited evidence and a substantial commitment mean validate first, through research, a commercial or technical test, or a smaller intervention. Stronger evidence and a substantial commitment are a strategic investment. Stronger evidence is not permission. It is a reason to look harder at design, capacity, consequences, opportunity cost, dependencies and ownership.

Mandatory security, legal, contractual and accessibility work can override the matrix. So can a commitment the company has already made. The business does not need to respond to every uncertain opportunity with a full production implementation. It can match its investment to what it currently knows.

:::figure feature-matrix

This is a different question from whether an initiative is ready to be executed, which is the subject of [Why Most Startup Growth Strategies Fail at Execution](/articles/why-most-startup-growth-strategies-fail-at-execution). It is also different from whether the opportunity deserves an organisational commitment at all, which is the operator's decision in [Why Founders Need Operators, Not Just Strategists](/articles/why-founders-need-operators-not-just-strategists). Here the object is a product capability, and the cost is the cost of owning it.

## Validate the problem before validating the feature

The habit I trust is to learn before the product grows. At IBC Group the internal method was "From Slides to Systems - Turning GTM Strategy Into Productized Execution Pages". The public showcase is [From Slides to Systems](https://ibc-growth-system-framework.vercel.app/), and the role is described in [From strategy to systems: driving growth at IBC Group](/work/driving-growth-web3-blockchain). The sequence was to gather the context, synthesise it, write an implementation specification, and only then build a working resource. I am not claiming a productivity gain from it, and I am not claiming that the framework in this essay was used there. The transferable part is the order: purpose and requirements before implementation.

The same order applies to a feature. Identify the problem and what supports it. Define the outcome. Consider another way of getting there. Test the smallest intervention that could teach something. Then decide whether the result justifies a continuing production commitment. A prototype does not have to graduate. An experiment can be useful and still leave no permanent code. A successful test can justify a different solution from the one that was first proposed. An unclear result can justify another look, or a stop. AI is particularly useful when it reduces the cost of learning. Its value becomes less certain when it merely reduces the cost of accumulating functionality.

## What product analytics can and cannot tell us

Usage is a clue and a poor verdict. Low use can mean a feature is unnecessary, or it can mean the feature is a fire exit: password recovery, account deletion, an administrative control, an accessibility option, a rare but required report, a security setting that matters on the day something goes wrong. High use can mean the feature is valuable, or it can mean customers are lost in settings.

:::table feature-analytics

The denominator matters. A capability intended for one subscription plan should not be judged against every registered account. Eligible adoption, as I would use the phrase, is the eligible users who use the capability in a defined period, divided by the eligible users in that same population and period. I will not offer a universal adoption target. I will also not treat a correlation between use and retention as proof that the feature caused the retention. The useful question is whether the capability supports the outcome it was introduced to support.

## The roadmap should reflect business uncertainty

A roadmap that is only a list of features hides the reason the company is spending its capacity. I sort substantial work into four purposes: Protect, Improve, Validate and Extend. Protect is what keeps the product fit to operate: security, reliability, accessibility, necessary maintenance, a dependency that will otherwise fail, a mandatory obligation. Improve is work on value the product already claims: onboarding, a simpler workflow, documentation, a task customers already struggle to finish, friction that should not be there. Validate is work whose output may be learning rather than software: a customer experiment, a prototype, a feasibility check, a pricing test, a different interaction tried with a few people. Extend is a new capability that has earned its place: a use case, an integration, a commercial motion, a workflow, a market-specific need.

These are not budget percentages, and they are not a moral order in which Protect always wins. A feature can sit in more than one category. A company in trouble and a company with a working core should not allocate the same way. The objective is establishing why the work matters, not simply when the team expects to complete it.

:::figure feature-roadmap

## The role of commercial leadership in product prioritisation

Significant product investments are not a private argument between product and engineering, and they are not a list handed over by sales. Engineering can say what is feasible, what will be reliable, and what the technical risk is. Product can say what the customer problem is and what should change. Marketing can say how the market is being described and what customers have been led to expect. Commercial development can say what buyers ask for, what they object to, and which opportunities are real. Operations can say what the organisation can support after the release. Leaving any of those out produces a feature that is buildable and still the wrong commitment.

BEPRO Network is the example I use for technical adoption. Partnerships and commercial development depended on whether developers could reach the infrastructure: documentation, the effort of an integration, the examples, the support. The case is [Scaling protocol adoption through partnerships, not hype](/work/scaling-sales-partnerships-blockchain). I am not adding integration counts or revenue the record does not contain. In that setting, clearer documentation or a worked example could be worth more than another core capability. Würth Portugal taught the commercial version of the same lesson. Digital tools created value when they fitted the way a sales organisation already sold. A cleaner function that nobody would use was not an improvement. The objective is not allowing commercial teams to dictate technical decisions. Nor is it allowing technical possibilities to determine the company's commercial direction.

## Sometimes the right product decision is not to build

Declining a feature is not a missed opportunity by default. The hours, the attention and the coordination would have gone somewhere. They might improve onboarding, fix a reliability problem, spend time with customers, make an existing workflow good enough, test whether anyone can be reached, write the documentation a developer needs, support the customers who are already there, or meet an obligation the company does not get to postpone. Fewer features is not the goal. Some products should be large. The goal is complexity that the customers, the model and the operating capacity can justify.

Founders will see strategic openings. Customers will ask for improvements. Commercial teams will see deals. Engineers will see better technical options. Each of those views deserves a hearing. The decision has to survive contact with the others. Saying no to one proposed feature can represent a decision to say yes to something more important. At Polkamarkets that trade was not theoretical: an investment in one part of the product was an investment not made somewhere else. The public account of the raise is [How we raised $715K in an IDO without relying on hype](/work/how-we-raised-715k-ido). I am not retelling it, and I am not treating it as product-market fit.

## Existing functionality deserves periodic review

Prioritisation does not end at release. The customer's job changes. The positioning changes. The stack changes. A newer capability can make an older one redundant. I would ask, on a cycle that matches the importance of the feature, whether the original problem is still real, whether the capability still addresses it, whether the cost of keeping it is still justified, and whether changing it or folding it into something else would make the product clearer.

The answers are not only keep or delete. A feature can be retained, improved, consolidated, restricted, replaced or retired. Rare use is not a retirement notice. Retirement has its own bill: affected customers, contracts, accessibility, security, data, an alternative path, communication, migration, the dependencies that assumed the feature would stay, and a way back if the removal was wrong. That bill is why the exit deserves a thought when the feature is accepted. The most appropriate time to think about retiring a feature is when the organisation first decides to accept responsibility for it.

## An illustrative feature assessment

Consider an early-stage company selling workplace collaboration software to other businesses. Several customers have asked for an advanced reporting module. The company hopes it will make the product easier to buy. The proposal includes custom dashboards, several export formats, scheduled sends, configurable permissions and automated notifications. Nothing in this example is a decision from Amplear, Coompass, Useless Ads or an IBC client.

:::table feature-example

The problem looks commercially relevant. The conversations do not show that the full module is the necessary response. I would confirm what the customers are actually trying to report and to whom, look at the reports they already have, and test a simpler export or a shareable view. If people can finish the job, the permissions and the automation may never be needed. If they cannot, the continuing commitment can be reconsidered with better evidence. There is no conversion rate or build cost in this example, because I do not have one that would be honest.

## A practical feature decision record

Substantial decisions deserve a record that outlives the meeting. I call the working document a Feature Decision Record. It is a proposed way of keeping the reason a capability was built, tested, deferred or declined. It is not a new approval bureaucracy.

:::table feature-record

The length should match the decision. A label change does not need twelve fields. A new commercial surface, a subscription model or a difficult integration does. The principle is the same one behind From Slides to Systems: the reasoning should still be usable after the conversation that produced it. The product team should be able to understand why a capability exists without reconstructing the conversations that originally led to its development.

## What I would change about the way startups use AI for product development

I would keep two environments distinct, even when the same person and the same tools can cross between them in an afternoon. Exploration exists to reduce uncertainty: prototypes, alternative interfaces, customer experiments, temporary implementations, feasibility tests, a sharper statement of the requirement. Its outputs are learning, evidence, a better requirement, and sometimes a candidate solution. Production exists to deliver something customers will keep depending on. That means reliability, security, accessibility, tests, a design someone else can change, customer expectations, dependencies, support and a named owner.

The fact that exploration produced working software is not a reason to merge it into the product. The decision between the two environments is whether the evidence justifies a continuing commitment. The answers available are to proceed, to investigate further, to change the intervention, or to stop. Not everything produced during exploration should enter the production product.

:::figure feature-environments

Commercial evidence belongs in that decision, visibly, rather than as a hope that the backlog will somehow stay honest. More code is not more customer value. More features are not sharper positioning. A larger application is not a more mature business.

## The best product decisions are often invisible

Some of the most useful product decisions never appear in a release note. A feature is reconsidered before it is started. An existing workflow is repaired instead of extended. An integration waits until a customer commitment justifies it. A corner of the product is made simpler. A speculative build is replaced by a conversation or a small test. Capacity moves towards reliability, or towards finding out whether anyone will use what is already there. If leadership is judged only by the volume of software delivered, those decisions look like absence. They are the commitments the company chose not to make, so that other commitments could be kept.

I have sat on enough sides of this to distrust a single function's version of progress, from founder-led product bets and marketplace development to infrastructure, client implementation, a product I operated myself, and executive responsibility for product and commercial work together. The ability to build something is valuable. The ability to understand when building it would not be the best use of the company's resources is equally important.

## Build what the business can justify owning

A technology company does not win by accumulating the largest number of capabilities. It wins by delivering something its intended customers value, under conditions the business can keep supporting. A feature can earn its place in different ways. It can make the product reliable, secure or accessible. It can make a task easier. It can change whether people adopt or stay. It can make the company cheaper to operate. It can open a market. It can meet an obligation the company does not get to decline. Product leadership is the work of telling those reasons apart, and of refusing the ones that are only the pleasure of seeing the feature exist.

The important question is not simply how quickly a feature can become available. It is what the business will gain from introducing it, what customers will gain from using it and what responsibilities the organisation will accept by keeping it. A feature is not finished when the code is deployed. That is when the business begins owning it. The future of product management may involve considerably more accessible development capabilities. But its most important responsibility remains unchanged. Deciding what deserves to exist.
`.trim(),
};
