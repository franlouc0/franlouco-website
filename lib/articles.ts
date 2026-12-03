import { communityBeforeTokenArticle } from "./article-community";
import { productLedGrowthArticle } from "./article-plg";
import { startupCmoArticle } from "./article-cmo";
import { growthExecutionArticle } from "./article-execution";
import { gtmOperatingSystemArticle } from "./article-gtm";
import { businessAuditArticle } from "./article-audit";
import { founderOperatorArticle } from "./article-operator";
import { featureCostArticle } from "./article-features";
import { distributionArticle } from "./article-distribution";
import { growthOpsArticle } from "./article-growth-ops";
import { intersectionArticle } from "./article-intersection";
import { cmoToCooArticle } from "./article-cmo-coo";
import { growthFunctionArticle } from "./article-growth-function";
import { marketingInvestmentArticle } from "./article-marketing-investment";
import { partnershipsArticle } from "./article-partnerships";
import { founderToOperatorArticle } from "./article-founder-transition";
import { soloProductArticle } from "./article-solo-product";

export interface Article {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  tags: string[];
  description?: string;
  ogDescription?: string;
  seoTitle?: string;
  ogTitle?: string;
  subtitle?: string;
  category?: string;
  updated?: string;
  language?: string;
  /** Use the shared light and dark header instead of a card image. */
  sharedHeader?: boolean;
}

export const articles: Record<string, Article> = {
  "from-founder-to-operator-what-changes-when-you-become-responsible-for-execution": founderToOperatorArticle,
  "what-building-and-monetising-a-solo-product-taught-me": soloProductArticle,
  "why-partnerships-should-be-a-product-strategy": partnershipsArticle,
  "your-startup-probably-doesnt-need-more-marketing": marketingInvestmentArticle,
  "building-a-growth-function-from-zero": growthFunctionArticle,
  "from-cmo-to-coo-connecting-strategy-with-business-execution": cmoToCooArticle,
  "the-intersection-of-marketing-and-operations-in-early-stage-startups": intersectionArticle,
  "how-ai-is-changing-the-operating-model-of-growth-teams": growthOpsArticle,
  "ai-made-building-easier-distribution-is-still-hard": distributionArticle,
  "the-hidden-cost-of-building-features-nobody-needs": featureCostArticle,
  "why-founders-need-operators-not-just-strategists": founderOperatorArticle,
  "what-i-look-for-when-auditing-an-early-stage-technology-business": businessAuditArticle,
  "go-to-market-is-an-operating-system-not-a-presentation": gtmOperatingSystemArticle,
  "why-most-startup-growth-strategies-fail-at-execution": growthExecutionArticle,
  "what-a-startup-actually-needs-from-a-cmo": startupCmoArticle,
  "product-led-growth-for-web3-teams": productLedGrowthArticle,
  "building-community-before-the-token": communityBeforeTokenArticle,
  "treat-the-raise-like-a-product-launch": {
    id: "treat-the-raise-like-a-product-launch",
    title: "Treat the raise like a product launch",
    date: "2024-01-15",
    author: "Francisco Lourenço",
    tags: ["Growth", "Polkamarkets", "Launch Judgement", "Founders", "Web3 Teams"],
    content: `
In early 2021, crypto launches were loud. A lot of noise. A lot of promises. A lot of shortcuts. At Polkamarkets, we did the opposite.

As CMO and Co-Founder, I led the go-to-market and launch execution of our Initial Decentralized Offering (IDO) in February 2021, where we raised $715K, built a 100K+ community in two months, and kicked off a protocol that would later reach a 120x post-IDO ATH. We were six people, early, with no reputation, building decentralized prediction markets. Before the public raise we had about $625K from VCs and angels. We launched on Ethereum and later reached Moonbeam, Moonriver, and Polygon.

We did not rely on hype. We relied on clarity, speed, and systems: incredible UX and UI, a vision for the future of prediction markets, and a clear mission to be number one in the space.

## The biggest constraint was time

The hardest part was not money, team size, or even credibility. It was time. Product, investors, community, partnerships, and the market were all moving at once. There was no room for slow decisions, so we made one call early that shaped everything else.

**Treat the IDO like a product launch, not a marketing stunt.**

## We aligned with a story that already existed

We did not invent a narrative. At the time, Vitalik Buterin was publicly pointing to prediction markets as a key primitive for the future of information and coordination. That was not hype. That was signal. Our job was to make it concrete: what was live now, what would come later, and how Polkamarkets fit.

**If you cannot explain your product in one calm paragraph, you are not ready to raise from the public.**

## Marketing and product were the same job

I owned the launch end to end. Go-to-market, positioning, education, KOLs, partnerships, and community were one scope, not a handoff between departments. That separation kills early launches. You have to move fast and iterate fast.

## Community was the product

Most Web3 communities are loud but shallow. Ours was built with intention. In less than two months we reached more than 100,000 people across Twitter and Telegram, not by spamming, but with a clear welcome, frequent honest updates, and education instead of promotion. Questions were treated as signals, not annoyances. People did not feel sold to. They felt included.

## The numbers were adoption signals

The launch raised $715K and drew more than $80M in open interest in the first week. Those were not vanity metrics. They were signs that people understood the product well enough to use it.

## Hype was the wrong tool

Hype works when you want attention. We wanted conviction. So we explained the product in plain language, made participation simple, and answered the hard questions early instead of hiding them.

We never avoided questions like:

- Why does this need a token?
- What is live today?
- What are the risks?
- What happens after the IDO?

Serious people ask serious questions. You want those people in the community.

## The hardest part was keeping track

The growth was intense. Things were breaking, scaling, and changing daily. There were moments when 24 hours was not enough. What held it together was clear ownership, a few simple processes, and ruthless prioritization. Calm execution beats panic every time.

## What I would do differently

Looking back, a few improvements stand out:

- Invest even more in the main launch page. It becomes the center of gravity.
- Ship a short "IDO explained in 90 seconds" video earlier.
- Improve follow-up for users who showed intent but did not convert.

Launches are messy. The goal is not perfection. The goal is control, and the ability to move fast.

## A launch is a system

This IDO worked because narrative, education, community, and distribution were one system. Not a moment. Not a trend. Not a campaign. That mindset has shaped how I approach product, growth, and launches ever since. A raise can create attention. It does not, by itself, create a reason to keep using the product. I go further on that distinction in [Product-led growth for Web3 teams](/articles/product-led-growth-for-web3-teams). The question of what a startup should expect from a marketing executive, before it hires one, is in [What a Startup Actually Needs From a CMO](/articles/what-a-startup-actually-needs-from-a-cmo).

If you are building a protocol, a prediction market, or any product that needs trust before adoption, this is the work: calm strategy, fast execution, and clear thinking under pressure. That is the work I enjoy, and the work I am open to collaborating on.
    `.trim(),
  },
  "how-i-decide-if-idea-is-worth-building": {
    id: "how-i-decide-if-idea-is-worth-building",
    title: "How I decide if an idea is worth building",
    date: "2025-01-16",
    author: "Francisco Lourenço",
    tags: ["Product", "Cross roles", "Judgment", "Builders"],
    content: `
I see a lot of smart people burn time on ideas that should have died early. Not because the ideas were stupid. But because nobody slowed down enough to ask the right questions.

After years working across product, growth, Web3 launches, prediction markets, and mentoring founders, I follow one simple rule:

Kill ideas fast, or commit hard.

THere is how I decide if an idea deserves two weeks of my life. Or zero.

It is the same process I use with founders, teams, and collaborators.

## The mindset that saves time

Most people start with features.

I start with reality.

Three things I assume to be true:

- Nobody owes you attention.
- Most problems are not painful enough to pay for.
- Even a "simple" MVP is expensive in time and energy.

So the bar is not "interesting idea". The bar is "this is worth building now, and I can ship it fast".

## My 10-minute filter

Before I get excited, an idea has to pass this quick check.

### 1) Who is the person?

Not "users".

A real person:

- a founder launching a token
- a trader who needs speed
- a product lead under pressure
- a team that must report or decide

If I cannot name the person, I stop.

### 2) What is the exact moment of pain?

Not "they want better tools".

A moment:

- "I have to decide today and I do not trust my data."
- "This task wastes two hours every week."
- "I lose money if I miss this signal."
- "I cannot prove impact when asked."

If there is no clear moment, it is usually a nice-to-have.

### 3) What do they do today instead?

This is where most ideas fail.

If the answer is:

- Excel
- Telegram
- Notion
- a manual workaround
- an existing tool they tolerate

Good. That means the job exists.

If the answer is "nothing", I get cautious. Sometimes that means no demand.

### 4) Why now?

There must be a trigger:

- market shift
- regulation
- ecosystem growth
- new tech lowering cost or friction
- a clear timing window

If there is no "why now", the idea will struggle.

## The scorecard I actually use

After the quick filter, I score the idea on four things. Each from 0 to 5.

If it does not reach at least 14, I pause or kill it.

### 1) Pain and urgency

Is it painful?

Is it frequent?

Does it block action?

Urgency matters more than market size early on.

### 2) Reach and distribution

Can I reach these people?

Do I already know where they hang out?

Can I get early users without paid ads?

A great idea with no distribution path is a side project.

### 3) Clear difference

Not "we are better".

Better how?

- faster
- simpler
- fewer steps
- more reliable
- less risky

If the difference is vague, it will be ignored or copied.

### 4) Ability to ship in 2 weeks

This one is personal and strict:

- Can I ship a v1 in two weeks max?
- Can it deliver real value on day one?
- Can it run without constant babysitting?

If the answer is no, I rethink scope.

## The one-sentence test

Before building anything, I write one sentence:

For [person], who needs [job], this helps them [outcome] by [how].

If that sentence feels forced or generic, the idea is not ready.

This also keeps messaging clean and honest. Good for users. Good for SEO.

## How I test demand without wasting months

I avoid long "validation phases". I prefer fast tests with real cost.

### Test 1. The 15-message test

I reach out to around 15 people who match the persona.

I ask:

- Are you dealing with this right now?
- How do you solve it today?
- What would make you switch?

If fewer than five feel strong pain, I pause.

### Test 2. Fake-door landing page

A simple page:

- clear promise
- three bullets
- one action: join waitlist or request access

I share it in targeted places. Not everywhere.

Weak conversion means weak message or weak demand.

### Test 3. Concierge MVP

No code. Real outcome.

I manually deliver the result to a few users. This shows:

- what they truly want
- what they ignore
- what they might pay for

If people will not commit time or effort here, they will not use the product later.

## Real ideas I killed early

Two examples:

- An AI meal planner
- An AI-powered ADHD planner

Both were interesting. Both had heavy competition. And honestly, I was exploring more than committing.

That was enough reason to stop.

Killing ideas early is a skill, not a failure.

## One idea I committed to (details withheld)

One project I fully committed to is still in stealth.

What mattered was not the idea itself. It was this:

- clear pain
- clear user
- clear distribution path
- ability to ship fast

That combination is rare. When it appears, I act.

## The switching cost question

This is the most important one:

Why would someone switch from what they use today?

"Better UX" is rarely enough.

Switching happens when you reduce:

- time
- effort
- risk
- uncertainty
- cost

If you cannot explain the switching trigger, building is premature.

## Red flags I respect

I have learned to listen to these signals:

- The idea needs perfect user behavior
- The value only exists in future features
- Nobody owns the problem internally
- Scope explodes immediately
- Every conversation adds more features

These are early warnings.

## When I say yes

I greenlight an idea when I can say yes to all of these:

- I can name the person and the painful moment.
- I can explain why now.
- I know how to reach users in the first 30 days.
- I can ship a v1 in two weeks.
- There is a clear reason to switch.
- Early users are willing to commit something real. Time, effort, or money.

If one is missing, I do not rush.

## How this reflects how I work

This is how I approach product and growth:

- fast, but not careless
- experimental, but structured
- focused on outcomes, not noise

I enjoy working with founders and teams who want to test ideas properly, ship quickly, and learn fast.

Prediction markets are a passion. But I am curious by nature and open to almost any digital experiment if the problem is real.
    `.trim(),
  },
  "when-web3-makes-sense-and-when-it-does-not": {
    id: "when-web3-makes-sense-and-when-it-does-not",
    title: "When Web3 makes sense, and when it does not",
    date: "2025-01-16",
    author: "Francisco Lourenço",
    tags: ["Web3", "Cross roles", "Strategic maturity", "General audience"],
    content: `
Web3 is not a silver bullet.
It is also not a scam by default.

It is a tool.

After years building and launching products in Web3, working with founders, investors, and teams, I have learned one thing the hard way:

Web3 only makes sense when it removes a problem that cannot be removed otherwise.

This article is my practical filter. No ideology. No hype. Just experience.

## Start with the problem, not the chain

Most teams get this wrong.

They start with:

- the chain
- the token
- the architecture

Then they go hunting for a problem.

That order almost always fails.

The order that works is:

- Real problem
- Real constraint
- System design
- Technology choice

Web3 should appear last. Not first.

If your pitch starts with "we are building on blockchain", you are already losing half the room.

## When Web3 clearly makes sense

There are cases where Web3 is not just useful, it is the right call.

### 1) When trust is low by default

Web3 shines when participants do not trust each other and cannot rely on a central referee.

This is exactly why it worked for prediction markets.

In systems like Polkamarkets:

- users do not know each other
- value is directly at stake
- rules must be enforced consistently
- outcomes must be verifiable

Removing the blockchain here breaks the system.

That is the signal you are looking for.

### 2) When incentives and ownership matter

Web3 works when users are not just consumers, but participants.

Protocols, networks, and marketplaces benefit from shared ownership because:

- participation creates value
- incentives are aligned
- governance is part of the system

At Polkamarkets, the token was not decoration. It was part of how the protocol functioned and scaled.

When ownership matters, Web3 can unlock growth that Web2 cannot.

### 3) When transparency is a feature, not a risk

Some systems need to be inspectable.

Not trusted. Inspectable.

Examples:

- settlement logic
- value flows
- market outcomes
- rule enforcement

In these cases, transparency reduces friction instead of adding it.

Web3 is useful when visibility builds confidence, not when it scares users away.

### 4) When composability is strategic

Web3 allows systems to plug into each other in ways that are hard to replicate in Web2.

This matters when:

- others can build on top of you
- integrations are core to growth
- ecosystems beat standalone apps

If your product benefits from being part of a broader system, Web3 can be a real advantage.

## When Web3 does not make sense

This part is just as important.

### 1) When it adds friction to simple workflows

If users want:

- speed
- simplicity
- zero setup

Web3 often makes things worse.

Wallets, gas fees, signatures, bridges. These are real costs.

If the upside is not obvious to the user, they will not tolerate the friction.

### 2) When the user does not care

Most users do not care about decentralization.

They care about outcomes.

If Web3 is the main thing users need to understand, adoption will be slow.

The best Web3 products hide the complexity. If you cannot do that yet, think twice.

### 3) When the industry is not ready

This is where experience matters.

At Coompass, we started with a blockchain-first approach in corporate volunteering and ESG.

On paper, it made sense:

- traceability
- proof of impact
- transparency

In reality, the industry was not ready.

The audience was:

- non-technical
- risk-averse
- unfamiliar with wallets or tokens

Web3 became a blocker, not an enabler.

So we made the right call and shifted to Web2.

That decision unlocked adoption.

Knowing when to remove Web3 is just as important as knowing when to use it.

### 4) When the token has no real job

A token needs a reason to exist.

Good reasons:

- security
- coordination
- governance
- access to scarce resources

Weak reasons:

- fundraising
- marketing
- copying other projects

If you cannot explain the token in one calm paragraph, it probably should not exist.

## The question I always ask

Before committing to Web3, I ask one question:

What breaks if we remove the blockchain?

If the answer is "not much", Web3 is likely unnecessary.

If the answer is "the system collapses", Web3 might be the right choice.

This single question has saved me months of wasted work.

## How I decide in practice

I lean toward Web3 when:

- trust is low
- coordination is hard
- ownership matters
- transparency is required
- ecosystems matter more than features

I avoid Web3 when:

- workflows must be fast and simple
- users are non-technical
- regulation dominates the product
- a database solves the problem just fine

This is not ideology. It is product judgment.

## What Web3 taught me beyond crypto

Even when Web3 is not the final solution, it teaches valuable lessons:

- design incentives, not just interfaces
- assume adversarial behavior
- think in systems, not features
- default to transparency where possible

I apply these lessons everywhere, even in Web2 products.

## Why this matters for founders and investors

If you work with me, this is what you get:

- no blind Web3 evangelism
- no knee-jerk rejection either
- honest tradeoff discussions
- product-first decisions

Polkamarkets worked because Web3 was essential.

Coompass improved when Web3 was removed.

Both decisions were correct.

## The short version

Web3 is not the goal.

Solving the right problem is.

When Web3 helps you do that better than anything else, use it.

When it does not, walk away.

That judgment is what I bring to the table.
    `.trim(),
  },
  "imagining-ai-powered-fundraising-nonprofits": {
    id: "imagining-ai-powered-fundraising-nonprofits",
    title: "Imagining AI-powered fundraising products for nonprofits",
    date: "2025-01-27",
    author: "Francisco Lourenço",
    tags: ["AI", "Social impact", "Nonprofits", "Fundraising", "Design", "Product"],
    content: `
Over the last few weeks I have been using AI as a creative tool, not only to generate visuals, but to explore how design, branding, and storytelling can serve real social impact. The result is built around one question: **what if everyday objects could become a sustainable fundraising engine for humanitarian causes?**

I used AI to reimagine simple things: a mug, a flashlight, a backpack, a notebook. Each one rethought with care, strong materials, and a visual language inspired by the values of the Portuguese Red Cross. Not as luxury for show. As objects people would actually want to own and use.

## Why start with objects?

People give when it means something to them and they stay connected when the cause has a place in their life. A product that sits in your daily routine does both. The bottle you take to work can fund emergency response; the blanket on the couch can support disaster relief; the notebook in your bag can tie into community programs. Small objects, real use, and a constant, gentle reminder. That is how one-time donations turn into ongoing support.

## What changed when I used AI to explore the idea

I could move from a blank page to a coherent set of product concepts in minutes instead of weeks. Visual branding and collection feel became possible without heavy production costs. I could test story-driven design tied to real missions before committing to physical production. This is not about replacing designers. It is about lowering the barrier to test ideas that can later become real, and with the right partners, these concepts could move from digital to physical.

## A fundraising model that can scale

Imagine a Portuguese Red Cross product line: emergency-ready everyday tools, thoughtfully designed household items, travel gear tied to humanitarian action, limited collections linked to specific causes. Each product would create awareness, generate recurring support, build a real connection to the brand, and tell a clear story of impact. The same idea works locally in Portugal and wherever humanitarian aid is needed.

## Beyond donations: building community

This approach does not only raise money. It turns supporters into ambassadors. It brings younger audiences closer to social causes. It uses a modern design language that stays relevant. Most of all, it makes helping feel part of daily life. People do not just give; they participate.

## Why I built this

I work at the intersection of technology, branding, and social impact. This project is my way of showing that AI can prototype meaningful ideas quickly, that creativity can support humanitarian work, and that design can be a force for good, not only for marketing. These visuals are not final products. They are conversation starters, and proof that new fundraising paths are possible.

## The bigger idea

If a handful of AI-generated concepts can open this many possibilities, imagine what focused teams, real materials, and real production could achieve. The same model could support NGOs, disaster relief, community projects, and education initiatives. Design, technology, and purpose can go much further together.
    `.trim(),
  },
};

/** First registered article. The registry is ordered newest first. */
export function getLatestArticle(): Article | undefined {
  return Object.values(articles)[0];
}

export function getArticleById(id: string): Article | undefined {
  return articles[id];
}

/**
 * Get all article IDs (slugs)
 */
export function getAllArticleIds(): string[] {
  return Object.keys(articles);
}
