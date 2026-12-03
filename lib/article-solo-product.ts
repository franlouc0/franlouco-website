import type { Article } from "./articles";

export const soloProductArticle: Article = {
  id: "what-building-and-monetising-a-solo-product-taught-me",
  title: "What Building and Monetising a Solo Product Taught Me",
  seoTitle: "What Building and Monetising a Solo Product Taught Me",
  ogTitle: "What Building and Monetising a Solo Product Taught Me",
  subtitle:
    "What happens when one person becomes responsible for product development, positioning, distribution, pricing, customer experience and the commercial consequences of every decision.",
  description:
    "Lessons from building and monetising an independent software product, covering founder attention, customer evidence, operating economics and sustainability.",
  ogDescription:
    "First-hand entrepreneurial lessons from Useless Ads, AI-assisted development, monetisation and the economics of operating a solo product.",
  date: "2026-12-03",
  author: "Francisco Lourenço",
  category: "Entrepreneurship & Independent Product Development",
  language: "en-GB",
  tags: [
    "Entrepreneurship",
    "Solo Founders",
    "Independent Product Development",
    "Software Monetisation",
    "Founder Economics",
    "AI-Assisted Development",
    "Commercial Validation",
    "Product Strategy",
    "Business Sustainability",
    "Founder Responsibilities",
  ],
  content: `
There is something particularly revealing about building a product that nobody asked you to build, introducing it to the market and asking people to pay for it.

There is no established customer base waiting for the next release. There may be no engineering team, no separate commercial function and no customer-support department. The person who decided the product should exist is also the person who has to connect it to a market, explain it, charge for it, keep it working and live with the answer.

I have spent most of my career inside organisations where those responsibilities were distributed. At [Polkamarkets](/work/how-we-raised-715k-ido), from 2021 to 2023, I was co-founder and CMO. Marketing, product, partnerships and community still depended on other people doing their own work. At Amplear I hold COO and CMO responsibilities together, which widens the seat without making one person the entire company. The contrast that matters for this essay is not a job title. It is what happens when the organisation disappears and the responsibilities remain.

[Useless Ads](/work/i-built-an-advertising-platform-that-promises-nothing) is the example I can show without borrowing someone else's company. It is an independently developed advertising product with a deliberately unconventional proposition: a small public board where a placement starts at $0.99 a week and the product does not promise a return. The public product is at [uselessads.site](https://uselessads.site/). The product was intentionally small.

The commercial experiment was real.

By late November 2026, about six weeks into that public experiment, I was reporting approximately €140 in cumulative revenue and approximately €15 in monthly recurring revenue. Those figures are historical, dated and founder-reported. They are approximate. They are not an audit, not a profit, and not a statement of what the product collects in any later month. Monthly recurring revenue is not the cash collected during a calendar month. The dollar price is a different fact from the euro receipts, and I am not converting one into the other.

What the figures establish is limited, and that limitation is the point. A product was conceived, built, made public, and sold. Some people paid. A small amount of recurring commercial activity was reported. They do not establish product-market fit, a repeatable way of finding customers, profitability, or a business that can carry a founder's time. The commercial experiment was real. The commercial scale was modest.

The value of doing it anyway is the direct relationship between a decision, the resource it consumes and the consequence that follows. In a larger company those three can be separated by weeks and by other people's work. Alone, they sit in the same week.

:::quote Every decision competes for the same underlying resource. The founder's attention.

## Building something independently changes the nature of responsibility

In a company, a pricing question can move from a founder to a commercial lead, then to finance, then back as a recommendation. A support ticket can belong to a queue. A technical fault can belong to the person who is on call. None of that removes the decision. It changes who has to hold it, and it creates a record of the handoff.

Alone, the sequence collapses. The founder identifies the problem, decides whether it matters, implements a response, watches what happens and then owns whatever that response committed the product to do next. A price change is not a slide. It is a change to what a stranger is asked to pay, and to what the founder must then deliver. A support reply is not a brand exercise. It is a promise about a specific customer's situation. A technical fix is not finished when the code runs on a laptop. It is finished, if it is finished at all, when the public behaviour matches what the customer was entitled to expect.

That concentration is also the freedom people mean when they talk about building independently. There is no committee between the observation and the change. There is also no spare capacity hiding in another department. I am not offering a theory of heroic generalism. I am describing a constraint. The same person cannot be in the support thread, the payment dashboard and a distribution experiment with equal attention at the same moment.

The methodologies later in this essay are ways of looking at that constraint. They were not a management system I installed at a previous employer. They are a way of reading an independent product after the fact, and a way a reader can examine their own.

## The product is only one part of what you are building

A personal project can be software that the author uses, breaks and rewrites. The obligation is mostly to the author's own standards. The moment a stranger pays, the relationship changes. Even a very small amount of revenue changes that relationship.

The payment does not have to be large before the list of duties becomes real. The purchase information has to be accurate. The payment has to be taken properly. The functionality that was described has to be there. The customer has a reasonable expectation of what they bought. Something has to keep running. Someone has to answer when it does not. Recurring billing, if that is the arrangement, has to start, renew and stop in a way the customer can understand. A failure has to be handled rather than hoped away. People who already paid do not disappear because the founder has a better idea on Thursday.

A small payment does not create a proportionally smaller duty to deliver the service that was sold. Fifty cents does not buy a fifty-cent version of honesty about what the placement is. It buys the placement that was described, at the price that was stated, for the period that was agreed.

Useless Ads made that distinction hard to dodge, because the positioning was a joke and the checkout was not. The board promised nothing about an advertiser's return. That was the point of the product. It did not promise nothing about taking the money, showing the placement, or knowing the difference between a paid spot, a prepaid term and a complimentary one. The concept could remain satirical.

The commercial responsibilities could not.

:::quote The concept could remain satirical. The commercial responsibilities could not.

The development history, the stack and the launch experiments are in the case study. I will not retell them. What belongs here is the operating fact. Once the product accepted money, I was no longer only building software. I was operating a very small commercial service.

## The Solo Product Operating Model

The Solo Product Operating Model describes six fundamental operating functions that an independent technology founder needs to account for, regardless of whether those functions are performed manually, supported by software or partially delegated.

They are responsibilities, not departments. A founder does not need six hires, six tools or six equal shares of the week. Some of the work can be automated. Some of it can sit with a payment provider, a host or an email service. The functions still have to be accounted for, because ignoring one of them does not remove it. It only means the founder discovers it when a customer does.

### 1. Product and technical delivery

This is the work of developing and maintaining the functionality that was promised. It includes the product itself, the infrastructure it sits on, the integrations it depends on, whether it stays reliable, and what happens when it fails. Shipping the first version does not close the function. A placement that cannot be shown, or a login that fails after a payment, is still this function.

### 2. Market understanding and distribution

This is the work of knowing whether the product is relevant to anyone, and of creating a way for those people to encounter it. Positioning, customer understanding, the words used in public, an audience and the experiments used to reach people all sit here. Building the product does not perform this work. I have written separately about why easier building does not settle distribution, in [AI Made Building Easier. Distribution Is Still Hard.](/articles/ai-made-building-easier-distribution-is-still-hard). The point here is narrower. Distribution is one of six responsibilities competing for the same person.

### 3. Monetisation and financial management

This is the work of turning a reason to pay into an actual commercial arrangement, and of understanding what that arrangement costs to run. Price, how payment is taken, how receipts are read, direct operating costs, refunds and recurring commitments belong here. A price can be a positioning choice and a financial choice at the same time. Those are not the same analysis.

### 4. Customer experience and service obligations

This is the work of maintaining the service and the support that customers were entitled to expect. Onboarding, the information a customer can see, replies, availability, fixing a specific problem and the gap between what was implied and what was delivered all live here. A satirical product does not get an exemption. It gets a narrower promise, which then has to be kept.

### 5. Risk and operating continuity

This is the work of knowing what could interrupt appropriate operation. Technical dependencies, security, how information is handled, whether payments keep working, how the service recovers, whether the founder can be absent, and which obligations continue anyway. A product can be small and still have a bad day. The question is whether that day has been imagined before it arrives.

### 6. Learning and strategic decisions

This is the work of reading the evidence and choosing the next commitment. Commercial behaviour, what the product has actually shown, which hypotheses are still open, whether the financial contribution fits the objective, what resources remain, and whether the right move is to continue, change or stop. This function is easy to postpone, because the other five feel more urgent. Postponing it is itself a decision to keep the current arrangement.

A solo business is therefore not necessarily a simple business.

It is a business in which organisational responsibility is highly concentrated.

:::figure sp-operating

The model does not say the founder must perform every task by hand. It says the founder remains the person who has to understand the arrangement. Delegating a payment to a processor does not delegate the question of what a failed payment means for a customer who expected a placement to go live.

## The founder's attention is a finite operating resource

Independence lets the founder choose which activity receives the next hour. It does not create additional hours. Product improvement, a conversation with a potential customer, a distribution experiment, a payment that needs checking, a support reply, a receipt that needs recording and a proper look at whether any of this should continue are all capable of being useful. They cannot all be first.

The practical question is not whether an activity could create some value. Almost anything can. The question is whether it is an appropriate use of the attention that is actually free, given what the product has already promised and what the founder still does not know.

That is opportunity cost in operating language, not in a textbook. An hour spent polishing a screen that already works is an hour not spent finding out why the last three visitors did not pay. An hour spent on a new channel is an hour not spent on a customer who has already paid and is waiting. I am not interested in a generic argument about focus. I am interested in the fact that the categories of work inside one product argue with each other.

In a company I can ask another function to carry one of those hours. The trade still exists. It is just less visible, because the cost lands in someone else's week. Alone, the trade is the calendar.

## The Founder Attention Allocation Framework

The Founder Attention Allocation Framework identifies five competing uses of a solo founder's available operating time, allowing resource decisions to reflect the actual condition of the business.

### 1. Protect

Protect is the work required to keep existing commitments and to stop avoidable disruption. A broken placement, a payment that did not complete, a customer who cannot get what they paid for. If this category is empty, either the product is genuinely quiet or the founder is not looking.

### 2. Learn

Learn is the work intended to reduce a specific uncertainty. A conversation, a look at who actually paid, a cancellation, a question about why someone bought. Learning is not the same as building another feature in the hope that the uncertainty will leave.

### 3. Acquire

Acquire is the work intended to create relevant commercial opportunities. Outreach, a distribution experiment, a partnership, a public explanation of the offer. Activity in this category is not evidence that a mechanism exists. It is an attempt to find out.

### 4. Improve

Improve is the work intended to make the product more useful or to remove operating effort that is not earning its place. A clearer first step, a maintenance task that keeps failing, an automation that genuinely removes a repeated hour. Improvement that adds a promise also adds a future Protect obligation. That connection is the subject of [The Hidden Cost of Building Features Nobody Needs](/articles/the-hidden-cost-of-building-features-nobody-needs). I will not repeat that method here. The question in this essay is whether the whole operating arrangement still fits one person.

### 5. Decide

Decide is the work of choosing the direction. A commercial review, a look at resources, a decision about scope, a decision about whether to continue. It is easy to treat this as what happens after the real work. It is part of the real work, because the other four categories will fill the week if nothing chooses among them.

:::figure sp-attention

Consider a hypothetical founder with ten hours in a week, and an illustrative split of two hours to protect, three to learn, three to acquire, one to improve and one to decide. The total is ten. Nothing is left unnamed. I am not recommending those shares. I am showing what it means to spend the entire stated capacity. An unexpected support problem then has to displace something that was already counted as planned.

A second illustration, still not a recommendation, keeps two of the ten hours unallocated. The point of the spare time is not virtue. It is room for the work that the plan did not know about. There is no correct percentage of slack. There is only the recognition that a plan which uses every hour has already decided that interruptions will be unpaid overtime or a broken promise.

:::figure sp-allocation

:::founder-attention-planner

The planner that follows lets a reader change the hours. It does not suggest a better split. Full allocation is not a productivity score.

## AI made independence more practical, but not every responsibility easier

I built Useless Ads with AI-assisted development. Cursor was the environment I worked in. The application used ordinary commercial infrastructure for the product, the data, the payments, the email and the hosting. The case study names that stack. I am not going to walk through it again, and I am not going to claim a percentage of time saved. I did not measure one. I am not claiming the generated code was safe because a model produced it, or that I skipped review.

What I can say from the work itself is narrower. The tools increased my practical ability to implement software without hiring an engineering team for this experiment. They did not take the product. Generating an implementation, understanding what it does, reviewing the decisions inside it, keeping it working, answering a customer, recovering from a failure and accepting the commercial consequence are different acts. A model can assist the first. It does not perform the last.

The tool may reduce the effort required to introduce a capability. It does not assume responsibility for that capability afterwards.

The person using AI to increase development capacity is also the person responsible for managing the functionality that has been created.

That is a different argument from the one about distribution, and a different argument from the one about how a growth team might reorganise its workflow. Those are in the essays on [distribution](/articles/ai-made-building-easier-distribution-is-still-hard) and on [how AI changes a growth team's operating model](/articles/how-ai-is-changing-the-operating-model-of-growth-teams). Here the subject is the individual who now has more surface area to maintain because implementation became cheaper.

A feature that used to be unrealistic for one person can become realistic in an afternoon. The afternoon is not the cost that matters. The cost that matters is every later afternoon on which that feature can fail, confuse a customer or require an explanation. Cheaper building raises the number of commitments a single founder can accidentally accept.

## Product simplicity is an operating strategy

A simple interface is a customer experience. It is not a description of the operating load.

Take two hypothetical products, neither of which is Useless Ads classified into a box. The first is a downloadable digital resource. Someone pays, the file is delivered, and the founder holds the payment record and the delivery. The continuing duty is real and mostly bounded. The second is a low-priced subscription that sells access to a defined commercial placement. The interface can be just as plain. The duties are not. Recurring billing, expiry, cancellation, whether the service is up, whether the placement is the one that was sold, and a way to help the customer when one of those fails.

Both products can look quiet on a homepage. The difference is not necessarily visible on the homepage.

It becomes visible through the promises the business has made.

:::quote The product may be easy to build while remaining difficult to operate independently.

I learned a version of this while keeping Useless Ads deliberately small. Fifty spots is a small catalogue. A weekly price of $0.99 is a small transaction. The product still had to know who had paid, which spot existed, whether a placement was a subscription, a prepaid term or a complimentary spot, and what a public counter was actually counting. Technical simplicity of the offer and operational simplicity of the service were not the same property. I am not putting the product in a quadrant. I do not have a measured map of my hours against each duty, and I will not invent one.

## The Product Simplicity-Commitment Matrix

The Product Simplicity-Commitment Matrix compares delivery and technical complexity with continuing founder commitment to examine whether a product's operating requirements are appropriate for independent operation.

The horizontal axis is delivery and technical complexity, low on the left and high on the right. The vertical axis is continuing founder commitment, low at the bottom and high at the top. The four conditions are a way of asking a question, not a ranking of good and bad products.

Low complexity and low continuing commitment is a limited operating commitment. The principal question is whether anyone actually wants it. High complexity and low continuing commitment is a technical investment with limited routine effort. The question is whether the technology can stay reliable without constant founder intervention. Low complexity and high continuing commitment is operationally demanding simplicity. The question is whether the recurring duties outweigh the apparent simplicity. High complexity and high continuing commitment is a resource-intensive product. The question is whether the expertise, the money and the availability can be maintained.

None of the four is automatically the commercial winner. A demanding product can be worth the load if the value and the founder's purpose support it. A light product can be easy to run and still have no demand. Where the evidence is too thin to place a product, the honest state is unclassified. That is the state I am leaving Useless Ads in. The matrix is qualitative. It has no numerical thresholds, and it does not certify viability.

:::figure sp-matrix

## Charging money changes the quality of the evidence

A compliment, a repost, a place on a waiting list and a few minutes spent clicking through a product are all information. They are not the same information as a payment. A genuine payment establishes that, under the conditions of that moment, a customer was willing to exchange money for the proposition. It does not establish why.

On a product like Useless Ads, several motivations are possible. Someone might have wanted the placement as advertising. Someone might have been curious. Someone might have enjoyed the joke, wanted to participate, wanted to support an independent project, or wanted to try a commercial experiment of their own. I can list those as possibilities. I cannot assign them to the people who paid. I do not have documented evidence of their reasons, and the case study is explicit that I am not going to guess.

The distinction still matters for what a founder is allowed to conclude. A purchase made for the joke and a purchase made because the placement is useful can look identical in a revenue total. They do not imply the same thing about next month. Interest can be wide. Payment can be narrow. Recurring payment can be an instruction the customer has not recently reconsidered.

## The Monetisation Evidence Ladder

The Monetisation Evidence Ladder distinguishes seven forms of commercial evidence, helping founders understand what customer behaviour establishes and which commercial hypotheses remain unresolved.

Expressed interest means a relevant person indicates that the concept may be useful. It does not establish what they do with the product. Meaningful engagement means a relevant action inside the product. It does not establish willingness to pay. An initial payment is a real transaction. It does not establish that the person will pay again. Delivered customer value requires evidence about the service and, separately where it exists, about the benefit the customer was meant to receive. Delivery is not the same sentence as benefit. A repeat purchase or a voluntary renewal is a further commercial decision. An automatic renewal is evidence of a billing arrangement, not by itself evidence of a fresh preference. Repeatable acquisition means relevant paying customers arrive through a mechanism the founder can identify and use again. It does not establish that the economics are sustainable. Sustainable commercial contribution means the receipts, the costs, the acquisition and the founder's continuing commitments fit the objective. It does not establish that the product can scale.

These are forms of evidence, not a compulsory ladder the business must climb, and not a score. A product sold once, with no subscription, does not fail a renewal test it never set. A later observation does not silently prove every earlier one. A founder can have payments and still lack a clear account of value. A founder can have a repeatable channel and still be spending more founder time than the objective can justify.

Interest is not payment.

Payment is not continuing demand.

Continuing demand is not necessarily sustainable economics.

:::figure sp-ladder

:::quote Interest is not payment. Payment is not continuing demand. Continuing demand is not necessarily sustainable economics.

## What Useless Ads actually established

Read against that ladder, the historical experiment supports a restrained account.

Genuine commercial transactions occurred, so initial payment is established. The case study records product behaviour in the same late-November window, including advertisement views and clicks. Those are engagement evidence. They are not unique visitors, and they are not the advertisers' customers. I am not promoting them into demand.

Delivered customer value is not established merely because a placement could be shown. Showing the placement is delivery of the narrow service. Whether an advertiser received the benefit they hoped for is a separate claim, and I do not have it. Recurring revenue was reported. That is not the same as a demonstrated preference to continue. I am not treating an automatic renewal, or a recurring total, as proof that customers deliberated and chose to stay. Repeatable acquisition is not established. Sustainable commercial contribution is not established.

The revenue snapshot stays where it belongs. Approximately €140 cumulative. Approximately €15 in monthly recurring revenue. Late November 2026. Founder-reported. Approximate. Historical. Not current. Not profit. Not a customer-lifetime figure, not an acquisition cost, and not a retention rate. Occupied spots in that period are not a count of paying subscribers. Complimentary placements are not subscriptions. One-time placements are not recurring customers. The directory's capacity is not demand. I am not assigning the product a level, a percentage of completion or a failed stage. The experiment was not obliged to finish a sequence.

:::figure sp-evidence

On 3 December 2026 the public site still presented Useless Ads as available, including the $0.99 weekly offer. I am not replacing the November snapshot with whatever the board showed on the day I checked, and I am not treating availability as a commercial result. Availability can change. This essay is about the dated experience.

## Low pricing does not necessarily create a low-friction business

The historical starting price, $0.99 per week, lowers the amount of money a customer puts at risk. It does not remove the need to notice the product, understand the proposition, trust the transaction, have something worth placing, or get through checkout. From the founder's side, support, maintenance, fixed infrastructure, payment administration and the duty to deliver do not shrink in proportion to the price.

I am not calculating a Useless Ads margin. I am not inventing a processing fee. A low price is not evidence that the product is a bad idea, and a high price is not evidence that the operations are serious. Sustainability depends on the whole arrangement: what is promised, what it costs to keep, what the founder is trying to learn, and whether the receipts and the time belong in the same plan. The case study already notes that a cheap subscription can make fixed frictions look large. That observation is enough. It is not a profit-and-loss account.

## Revenue is a commercial signal, not a complete business result

A revenue milestone is a signal that money moved. It is not a description of the business. Compare two hypothetical products, with invented numbers and no connection to Useless Ads. One brings in more cash each month and consumes a large share of the founder's week. The other brings in less and, once it is running, asks for very little. Which one is more attractive depends on the direct costs, the time, the reason the founder is doing it, the obligations already accepted, the other opportunities on the table and what the founder actually wants. A model that ignores purpose will scold a learning project for failing to be a company.

The absence of a salary expense in the company's accounts does not mean that operating the product consumes no economic resources.

If the founder is the operator and is not paying themselves, the accounts can look quieter than the week. That quiet is not free capacity. It is unpriced capacity. Founders may still choose to run a product for learning, for the pleasure of the craft, or for the professional experience. A financial model should not pretend that every hour must earn the same return. It should make the time visible when the question being asked is economic.

:::quote The absence of a salary expense in the company's accounts does not mean that operating the product consumes no economic resources.

## The Solo Product Sustainability Model

The Solo Product Sustainability Model examines three distinct conditions of independent product operation: cash operating contribution, time-adjusted economic contribution and available founder capacity.

Cash operating contribution asks whether customer cash receipts cover the cash operating payments the reader has chosen to enter. Those can include payment processing, costs that move with volume, direct delivery, fixed software and infrastructure, and other operating payments the reader attributes to the product. The result is not accounting profit. It ignores tax, the treatment of refunds unless the reader has already handled them consistently, and anything the reader did not type in.

Time-adjusted economic contribution subtracts an illustrative value of the founder's operating time from that cash result. The hourly amount is an assumption. It is not automatically a salary, an invoice, a cash payment or a wage the founder could earn somewhere else. If a real salary or contractor payment is already inside the fixed cash costs, valuing the same hours again would count them twice. The hourly figure should represent time that is not already in the cash assumptions, or an extra economic requirement the founder has chosen to test. The model will not silently do that judgement.

Continuing operating capacity compares available hours with required hours. A positive cash result does not mean the hours exist. A negative time-adjusted result does not mean the founder must stop. The original purpose still matters.

The worked example that follows is hypothetical. It is not Useless Ads. Receipts are €400 in a month. The variable operating payment rate is 8 percent, so variable payments are €32. Fixed payments are €50. Cash operating payments are €82. Cash operating contribution is €318. Twelve founder hours at an illustrative €40 are €480. Time-adjusted contribution is -€162. Available hours are 20. Twelve operating hours represent 60 percent of the entered capacity, leaving eight hours, or 40 percent, available. The cash break-even under those assumptions is about €54.35. The time-adjusted break-even is about €576.09. Those are three different sentences. The product, in the example, covers its entered cash costs, does not cover the selected value of time, and still fits inside the stated hours.

:::figure sp-sustainability

:::figure sp-breakdown

:::figure sp-capacity

In symbols, for a month, cash operating contribution is receipts times one minus the variable rate, minus fixed payments. Time-adjusted contribution subtracts hours times the chosen hourly value. When the variable rate is below 100 percent, cash break-even receipts are the fixed payments divided by one minus the variable rate. Time-adjusted break-even adds the time value to the fixed payments before that division. If the variable rate is 100 percent and anything remains to be covered, no increase in receipts gets there. If both the rate is 100 percent and nothing remains to be covered, contribution stays at zero at every level of receipts, and zero is not a growth target.

:::solo-sustainability-calculator

The calculator uses the same relationships. It will not tell anyone to continue, to hire, or to shut a product down.

## Understanding the sensitivity of solo product economics

Under the default assumptions, contribution can improve if receipts rise, if the variable payments fall, if the fixed payments fall, or if the founder hours that are not actually required are reduced. The last of those is not a suggestion to thin out support until customers notice. Operating effort cannot honestly be cut below what the promises require. The sensitivity tables hold service quality, retention and demand constant. They are not predicting those effects. They are showing the arithmetic if nothing else moves.

At €0 of receipts the example loses the €50 of fixed payments in cash, and €530 once the time value is included. At €600 the cash contribution is €502 and the time-adjusted contribution turns slightly positive, at €22. At €1,000 the two figures are €870 and €390. I am not attaching probabilities to those points. They are not a forecast for any product, including mine.

The same arithmetic across founder hours is less comfortable, which is why it is useful. At €400 and four hours, time-adjusted contribution is positive. At €400 and eight hours it is already about zero. At twenty hours it is deeply negative, even though the cash contribution has not changed, because the hourly value does not affect cash. Reducing hours in the table improves the economic line and says nothing about whether the product would survive the reduction.

:::figure sp-revenue

:::figure sp-time

## Automation changes the economics only when it changes the commitment

Suppose a repeated task takes four hours a month, and an automation brings it down to one. The recovered capacity is three hours. That is the result that matters. It is not cash unless a cash payment was actually avoided. The automation can also add a software bill, a maintenance task, a new dependency, a new way to fail and a need to supervise the thing that was supposed to save the time. Those costs belong in the same decision.

There is a difference between building something the customer sees and building something that makes the operation smaller. Payment notices, subscription status, a cleaner first step, a record of what was sold, a monitor that tells the founder something broke, a short note of how to recover: each can be worth doing when it removes a repeated commitment. I am not claiming that each of those was built for Useless Ads. Some operational machinery existed because the product charged money. The case study is the place for that inventory. The principle here is the test. If the founder hours do not fall, and no cash cost is avoided, the automation has not yet changed the economics. It has changed the tooling.

## A product should be able to tolerate the founder's absence

The Seven-Day Founder Absence Test is a hypothetical review, not an instruction to leave a live service alone for a week. The question is what would continue if the founder could not actively manage the product for seven days. Can existing customers still use what they were promised? Can a purchase or a renewal be handled properly? Can a customer find the information that belongs to their purchase? Can a serious failure be seen and dealt with? Does any existing commitment need the founder immediately? Can normal operation be restored when the founder returns?

Some products should depend on the founder. A service that is the founder's judgement, sold as such, fails the test on purpose. The point of asking is to know the dependency, not to pretend every independent product must run unattended. Seven days is not a service standard. I have not certified Useless Ads against this test, and I will not imply that a week of absence has been proven safe.

:::figure sp-absence

## Not every product needs to become a startup

An independent product can be trying to do different things. It can be a way to learn, a creative experiment, a way to develop a technical capability, a commercial test, a source of supplementary income, a small business the founder intends to keep, or the start of a larger company. Those purposes do not share a definition of success.

A learning experiment can succeed with no recurring revenue. A side income can be deliberately capped. A commercial test can end when its question has an answer. A product can keep serving the customers it has without acquiring a hiring plan. Treating growth as the only adult outcome makes every limited product look like a failure of nerve.

Growth is one possible outcome.

It is not the only legitimate outcome.

:::quote Growth is one possible outcome. It is not the only legitimate outcome.

The operator question in a company, who owns a decision and who can actually carry it out, is a different essay: [Why Founders Need Operators, Not Just Strategists](/articles/why-founders-need-operators-not-just-strategists). The widening of an executive seat is another: [From CMO to COO: Connecting Strategy With Business Execution](/articles/from-cmo-to-coo-connecting-strategy-with-business-execution). I am not repeating those arguments. I am saying that the independent case makes the same scarce resource obvious, because there is nobody else in the building.

## The Experiment-to-Business Decision Framework

The Experiment-to-Business Decision Framework examines whether the evidence, remaining uncertainty and continuing commitments of an independent product justify maintaining, developing, expanding or concluding the initiative.

Five considerations come before the choice. What was the product supposed to establish? What has actually been demonstrated? Which open questions would change the next decision? What further time, money, technical work and customer obligations would continuing require? What is the appropriate commitment now?

Six outcomes are legitimate. Conclude the experiment, once the learning purpose has been met, and deal properly with anyone already owed something. Maintain the product inside a defined scope and a defined amount of time. Run another commercial experiment against one unresolved hypothesis, with a limit. Develop the product further when the evidence supports that specific investment. Evaluate whether the opportunity and the operating load justify more organisational capability. Discontinue or transfer the commercial operation, while dealing with the obligations that already exist.

Expansion is not the preferred ending. A negative time-adjusted contribution is not an automatic instruction to close. A positive one is not an automatic instruction to hire. The purpose and the evidence remain in the decision. I have not used this framework to announce a closure, a sale or a new phase of Useless Ads. No such decision is being published here.

:::figure sp-decision

## The difference between persistence and an open-ended commitment

Some products deserve more time because a real question is still open and the cost of answering it is understood. That is different from continuing because stopping would feel like admitting the earlier months were wasted. The useful questions are plain. What are we trying to learn? What resources fit that learning? What result would justify another cycle? What result would justify a change? What result would justify stopping?

I am not offering a speech about grit. Persistence without a question is just an open-ended commitment. An open-ended commitment consumes the founder's attention, which is the resource every other decision was already competing for. If I reach a conclusion about Useless Ads later, it will have to be specific enough to publish honestly. This essay is not that conclusion.

## The Solo Product Viability Assessment

The Solo Product Viability Assessment is a qualitative entrepreneurial decision methodology for examining whether the evidence, operating economics and continuing founder commitments of an independent product remain appropriate to its intended objective.

It asks seven questions. Is there credible evidence of customer value? What has actually been shown about willingness to pay and about behaviour after the first payment? Does the founder understand how the relevant people encounter the product? Are the financial requirements of continuing understood? Can the founder supply the time, skill and resources? Can existing commitments be maintained? Does continuing still serve the purpose?

Each question can be left unassessed, marked sufficiently supported, marked partly supported, or marked as an important unresolved issue. Those words are the reader's judgement. They are not a score, and they are not my verification. The assessment does not add them up into a viability number. It does not recommend continuing or stopping. A learning project is not failed by the absence of a repeatable sales channel. A proposal to build a company is not accepted because the reader ticked every box.

The record it produces is a Solo Product Continuation Brief: the purpose, the evidence, the open questions, the reader's decision, the limit on the next commitment, and the obligations that would have to be handled if the product were maintained, transferred or closed. It is a working note. It does not authorise anything.

:::solo-viability-assessment

How a company should decide whether the next commercial investment is marketing at all is a neighbouring question, answered with a different instrument in [Your Startup Probably Doesn't Need More Marketing](/articles/your-startup-probably-doesnt-need-more-marketing). The economics here are about continuing to operate as one person, not about the marginal return of another campaign.

## What independent entrepreneurship has changed in my executive perspective

Doing the work myself changed the way I read proposals in larger settings. Five distinctions travel back into that work.

Being able to build something is not a reason to build it. Customer enthusiasm and customer payment answer different questions, and I am less willing to let the first stand in for the second. Activity inside a team needs to be read by what it changes for a customer or for the operation, not by how busy it looks. Extra implementation capacity, including capacity that comes from AI, does not repeal the limit on time. And a business does not become more serious because its internal machinery or its feature list grows. A deliberately limited scope can be the more responsible design.

I hold those as judgements informed by having been the person who could not hand the consequence to another function. They are not a claim that a solo product qualifies someone to run a company, and they are not a claim that company experience is a substitute for having sold and supported one's own product. Each shows a different failure mode. The company can hide a weak decision inside a full calendar. The solo product can hide a weak decision inside the fact that the software exists.

## The value of an experiment is not limited to its revenue

Useless Ads established that I could conceive a product, implement it independently with AI-assisted development, put commercial functionality in place and obtain genuine paying customers. It also established the limits of what those facts mean. Both belong in the account. Learning is not a rhetorical refund for a commercial bet that was never designed to teach anything. The fair question is whether the experiment produced the evidence or the experience it was meant to produce.

Commercial success, professional learning, technical capability, customer evidence and strategic judgement are different outcomes. I will not collapse them into a story about a small advertising company that found its market. It did not. I will not collapse them into a story about a failed startup either. The experiment was not required to become one.

## Building independently is an opportunity to make better decisions

The distinctions in this essay are a way of refusing the flattering reading. Not every interesting idea requires a product. Not every product requires a subscription. Not every paying customer establishes continuing demand. Not every commercially functioning experiment needs to become a company. And not every independent business needs to become a larger organisation.

I would rather understand the economics of a small product than exaggerate the commercial significance of its first payments.

I would rather operate a deliberately limited product than acquire obligations that no longer serve its original purpose.

And I would rather conclude an experiment with a useful understanding of its limitations than continue investing simply to avoid acknowledging them.

Because building a product independently demonstrates what one person can create.

Operating it sustainably demonstrates what that person can continue delivering.

And knowing the difference is one of the most valuable things entrepreneurship can teach.
`.trim(),
};
