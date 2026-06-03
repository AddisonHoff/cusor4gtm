# Context Dump

Then the product is not “Cursor for outbound” in the literal interface sense. Cursor is the mental model for the intelligence layer. The actual product should feel closer to **Shopify for outbound**: connect accounts, answer a few questions, and the system gives you a working machine.

The user should never need to build a Clay table, configure a workflow graph, or manually copy leads between tools.

# **The product**

## **Autonomous Outbound OS**

A web app that sits above the company’s existing GTM stack.

The user connects:

* Lead sources: Apollo, Clay, Sales Navigator exports, CRM  
* Enrichment sources: Clay, Apollo, People Data Labs, BuiltWith, job boards, news sources  
* Sequencers: Instantly, Smartlead  
* Inbox: Gmail, Outlook  
* CRM: HubSpot, Attio, Salesforce  
* Internal context: website, docs, case studies, call transcripts  
* Optional signals: website visitors, job changes, hiring, funding, technology usage, product launches

Then the platform runs outbound campaigns through those tools without forcing the user to understand the plumbing.

This is technically feasible as an orchestration layer. Smartlead’s API supports automated campaign management, lead management, account rotation, analytics, and real-time webhooks for events such as replies, bounces, unsubscribes, and sends. Instantly’s API exposes campaigns, leads, analytics, OAuth, and webhooks. Clay supports integrations and enrichment execution with connected accounts. Apollo supports prospect filtering, enrichment, buying-intent data, and saved searches. ([SmartLead API](https://api.smartlead.ai/introduction?utm_source=chatgpt.com))

The problem is not whether the integrations can be connected. The problem is hiding the complexity.

---

# **What the customer experiences**

## **Step 1: Connect your stack**

The first screen is almost empty.

Set up your outbound engine

Lead data

\[ Connect Apollo \]   \[ Connect Clay \]

Sending

\[ Connect Instantly \]   \[ Connect Smartlead \]

CRM

\[ Connect HubSpot \]   \[ Connect Salesforce \]   \[ Connect Attio \]

Inbox

\[ Connect Gmail \]   \[ Connect Outlook \]

Company context

\[ Import website \]   \[ Upload sales docs \]   \[ Connect call transcripts \]

\[ Continue \]

Under each integration:

✓ Connected

Last synced: 3 minutes ago

Permissions: read leads, create campaigns, read replies

No Zapier. No webhook configuration. No API documentation. No visible workflow builder.

---

## **Step 2: Describe the business**

The platform starts with a conversational onboarding form:

What do you sell?

Who typically buys it?

What is a good customer worth?

What proof points can we use?

What markets do you want to test?

How many emails can we safely send per day?

The AI scans the website and pre-fills the answers.

Example:

We reviewed your website.

It looks like you sell:

A dexterous robotic hand for robotics companies and manufacturing automation teams.

Likely buyers:

\- VP of Robotics

\- Director of Automation

\- Advanced Manufacturing Lead

\- Robotics Engineering Manager

Possible use cases:

\- Dexterous manipulation

\- Robotic workcells

\- Humanoid robotics

\- Research platforms

Is this accurate?

\[ Edit \]   \[ Looks right \]

The user should correct the AI, not write a strategy document.

---

## **Step 3: Receive recommended plays**

The home screen is not an analytics dashboard. It is a queue of decisions.

Good morning. Here are the highest-leverage actions.

Recommended play

Pharma manufacturing expansions

Why this is promising

Companies building new manufacturing lines are actively making automation

decisions. That creates a credible reason to reach out now.

Audience

146 companies

312 relevant contacts

Signal

Facility expansion or automation initiative announced within 180 days

Message angle

“Is dexterous handling already part of the automation plan for the new facility?”

Estimated test cost

$31 enrichment

80 prospects

4 days

\[ Review campaign \]   \[ Launch test \]

Below that:

Other plays worth testing

Warehouse robotics integrators

Confidence: Medium

Humanoid robotics companies with new funding

Confidence: Medium

Generic manufacturing automation teams

Confidence: Low — audience is too broad

The product does not merely generate possibilities. It ranks them and explains the tradeoff.

---

# **The core object: a Play**

The product needs one central abstraction. Not tables. Not workflows. Not campaigns.

A **Play**.

A play bundles everything required to test a GTM hypothesis:

Audience

\+ trigger signal

\+ buyer persona

\+ qualification rules

\+ enrichment recipe

\+ messaging angle

\+ sequence

\+ sending limits

\+ success criteria

\+ learning history

The user sees a simple card:

PLAY: Pharma Expansion

Status

Testing

Hypothesis

Companies opening new pharma manufacturing facilities are more likely to need

dexterous robotic automation.

Target accounts

US pharma manufacturers with a recent facility expansion signal

Contacts

Automation, robotics, and manufacturing engineering leaders

Qualification rules

✓ Expansion announced within 180 days

✓ Relevant manufacturing process identified

✓ At least one verified buyer email

✗ Exclude pure software companies

✗ Exclude companies already contacted in the past 90 days

Current results

80 prospects contacted

7 replies

4 positive replies

2 meetings booked

Recommendation

Scale to 250 additional prospects

\[ Review leads \]   \[ View messages \]   \[ Approve scale-up \]

Underneath the hood, the platform may have created Apollo searches, requested Clay enrichments, generated research fields, pushed leads into Smartlead, and subscribed to reply webhooks.

The user does not need to know that.

---

# **The main interface**

There should be five tabs.

## **1\. Home**

A daily operating screen.

Today

3 decisions need your approval

2 campaigns are running normally

1 play should be paused

7 replies need human follow-up

AI recommendations

\[Approve\] Scale Pharma Expansion from 80 → 250 prospects

\[Review\] Rewrite Warehouse Robotics email step 1

\[Approve\] Test Director of Operations as a second persona

\[Pause\] Generic AI Agencies play — poor fit quality

This is the product.

The customer opens the app, approves or rejects a few decisions, and leaves.

## **2\. Plays**

A library of GTM hypotheses:

Active

Pharma expansions                 5.0% positive reply rate

Warehouse robotics integrators    Collecting data

Humanoid robotics funding         Ready for review

Paused

Generic manufacturing             Too broad

AI transformation leaders         Weak persona fit

Drafts

Medical-device manufacturers      Needs proof-point approval

## **3\. Inbox**

A unified reply feed:

Positive

Referral

Not now

Wrong person

Objection

Unsubscribe

Automated reply

The AI drafts responses but does not blindly send high-stakes replies.

Example:

Reply received

“Looping in Sarah, who owns automation for the new site.”

Classification

Referral — high intent

Recommended response

Thanks, John. Sarah, appreciate you taking a look. We work with robotics teams

that need more dexterous handling inside automated workflows. Would it make

sense to compare notes on the new facility?

\[ Edit \]   \[ Send \]

## **4\. Learnings**

The institutional memory:

What is working

✓ Facility expansion signals outperform generic company-fit targeting

✓ Directors of Automation outperform innovation leaders

✓ Concrete workflow references outperform broad productivity language

✓ First-touch emails under 90 words perform best

What is not working

✗ Generic personalization based on company mission statements

✗ Contacting CEOs at companies above 1,000 employees

✗ Asking for 30-minute meetings in the first email

## **5\. Integrations**

A clean settings screen showing connected systems and sync health.

---

# **The magic moment**

The most important feature is the first fifteen minutes after integrations are connected.

The user should see:

We reviewed your company, connected systems, and previous campaigns.

Here is what we found:

\- Your best-performing emails mention a specific operational problem.

\- You have been targeting companies that fit your ICP, but most lack a reason to act now.

\- 38% of your enrichment spend is going toward leads that fail basic qualification.

\- One persona has received 412 emails without generating a positive reply.

I built three improved plays.

Recommended first test:

Target companies with an active expansion signal and contact automation leaders,

not innovation teams.

\[ Review play \]

That feels like a senior operator audited the company overnight.

A blank dashboard does not.

---

# **Ease of use: the hard rule**

Anything resembling this should be hidden by default:

IF employee\_count \> 100

AND industry IN \[...\]

AND recent\_news contains \[...\]

THEN run enrichment cascade

THEN find contact

THEN verify email

THEN push to sequence

That is implementation detail.

The user should type:

Find manufacturing companies that recently announced a new facility and reach

out to the person responsible for automation.

Then the system translates it into a visible, editable plan:

I will:

1\. Search for US manufacturing companies with expansion announcements in the

   last 180 days.

2\. Exclude companies below 100 employees.

3\. Find automation and robotics leaders.

4\. Verify emails.

5\. Research the new facility.

6\. Draft a 3-step sequence.

7\. Launch an 80-prospect test after approval.

Estimated enrichment cost: $28–$42.

\[ Edit plan \]   \[ Approve \]

Clay is powerful because it gives users granular control over integrations and enrichment execution. Apollo similarly exposes filters, buying intent, and enrichment. Your platform should use that machinery while removing the need for the customer to operate it manually. ([Clay University](https://university.clay.com/docs/enrichments?utm_source=chatgpt.com))

---

# **Automation levels**

Do not make full autonomy the default. Most companies will not trust it.

Use four levels:

| Mode | What the AI does |
| ----- | ----- |
| Copilot | Recommends actions only |
| Approvals | Executes after one-click approval |
| Guardrails | Automatically executes within explicit limits |
| Autopilot | Runs approved playbooks and escalates exceptions |

A new user starts in **Approvals**.

After the platform earns trust:

Allow this play to:

✓ Add up to 100 new contacts per week

✓ Spend up to $50 per week on enrichment

✓ Pause losing variants automatically

✓ Move winning variants to 200 sends per day

✗ Launch new messaging angles without approval

That is credible autonomy.

---

# **The platform architecture**

Keep the front end simple. The backend can be sophisticated.

                      OUTBOUND OS

                    Company GTM Memory

                              │

            ┌─────────────────┼──────────────────┐

            │                 │                  │

      Strategy Agent     Experiment Agent     Learning Agent

            │                 │                  │

            └─────────────────┼──────────────────┘

                              │

                   Integration Orchestrator

                              │

        ┌────────────┬────────┼────────┬─────────────┐

        │            │        │        │             │

      Apollo       Clay    Instantly Smartlead   CRM \+ Inbox

   lead source  enrichment sequencer sequencer    context

The intelligence layer contains:

* A persistent company memory  
* An account qualification agent  
* A signal discovery agent  
* A messaging agent  
* An experiment manager  
* A reply classifier  
* A deliverability guardrail layer  
* A learning engine  
* An approval system  
* A budget manager

The moat is not the connectors alone. Connectors will become commodity.

The moat is the accumulated dataset:

For this product

sold to this persona

within this industry

using this trigger

with this proof point

and this message structure

the campaign produced this outcome

Over time, the platform builds a map of what actually works.

---

# **MVP versus platform vision**

You are right that the eventual product is a platform.

But do not build the entire platform first.

## **MVP: one complete loop**

Support:

* Apollo  
* Smartlead or Instantly  
* Gmail  
* HubSpot  
* Website ingestion  
* CSV import and export

Deliver:

* Integration onboarding  
* Company context generation  
* Play recommendations  
* Lead sourcing  
* Qualification  
* Email drafting  
* Human approval  
* Campaign creation  
* Reply ingestion  
* Reply classification  
* Performance summaries  
* Scale, pause, or rewrite recommendations

## **Phase 2: richer orchestration**

Add:

* Clay  
* Salesforce  
* Attio  
* Outlook  
* Website visitor signals  
* Job-change signals  
* Hiring and funding signals  
* News monitoring  
* Shared team inbox  
* Play templates  
* Autopilot rules

## **Phase 3: platform**

Add:

* Customer-defined data providers  
* Custom agents  
* Industry playbooks  
* Benchmarking across anonymized campaign outcomes  
* Marketplace of signals and enrichment recipes  
* Multi-channel execution  
* Agency and multi-client workspaces

---

# **The one-sentence pitch**

Connect your sales tools, tell us what you sell, and the AI continuously finds the best outbound opportunities, launches targeted experiments, and improves your campaigns based on real replies.

Even tighter:

Your autonomous outbound operator.

---

# **What not to do**

Do not market it as “AI-powered sales engagement.” That language is dead.

Do not lead with personalization. Everyone claims personalization.

Do not build a visual automation canvas as the main interface. That recreates the complexity you are supposed to remove.

Do not make users define their ICP from scratch. Infer it and let them edit.

Do not optimize for open rates. Optimize for positive replies, meetings, and pipeline.

Do not start with every integration. Build the cleanest possible experience around one lead source and one sequencer, then expand.

The minimum mind-blowing version is a polished web app where a user connects Apollo and Smartlead, enters a company URL, and receives a launch-ready outbound play with qualified leads, a reason each lead was selected, messages, a test budget, and a clear approval button. After replies arrive, the app tells them exactly what it learned and what to do next.

The idea is good, but the obvious version is already crowded.

Clay now markets an end-to-end outbound system with first- and third-party data, intent signals, AI research agents, workflow orchestration, a native sequencer, and natural-language workflow building. Apollo also combines prospecting, enrichment, intent data, sequences, analytics, and AI-assisted execution. Instantly and Smartlead expose APIs and webhooks for campaigns, leads, replies, deliverability, and analytics. ([Clay](https://www.clay.com/use-cases/outbound?utm_source=chatgpt.com))

So do **not** build another database, another Clay clone, or another sequencer.

Build the missing layer:

# **Cursor for Outbound**

An opinionated AI operator that connects to the tools a company already uses, understands the business, creates outbound plays, launches controlled experiments, reads the results, and continuously proposes improvements.

The value proposition:

Give it a product, a target market, and a sending budget. It figures out who to contact, why now, what angle to use, what data is worth buying, which campaigns deserve more volume, and what to change next.

Not “AI writes emails.”

Not “connect your tools with workflows.”

It is a **closed-loop campaign operating system**.

---

# **The Cursor analogy**

| Cursor | Outbound product |
| ----- | ----- |
| Codebase | Company GTM context |
| Repo indexing | Website, CRM, past campaigns, calls, case studies, competitor pages |
| Composer agent | Outbound strategist |
| Terminal and APIs | Clay, Apollo, Smartlead, Instantly, CRM |
| Code diff | Proposed campaign change |
| Unit tests | Controlled campaign experiments |
| Linter | Deliverability and quality guardrails |
| Git history | Institutional memory of what worked |
| Deploy | Launch approved campaign |
| Error logs | Replies, bounces, objections, unsubscribes, booked meetings |

The product should feel like the user hired a competent GTM engineer who never forgets anything and does not waste enrichment credits.

---

# **The smallest product that feels magical**

## **User input**

The initial onboarding should take ten minutes.

The user provides:

* Website  
* Product description  
* Average contract value  
* Existing customer examples  
* Target geography  
* Sending capacity  
* Apollo or Clay credentials  
* Smartlead or Instantly credentials

Then the AI returns a **campaign plan**, not an empty dashboard.

Example:

I identified three plausible plays for PSYONIC.

**Play 1: Pharma manufacturing expansion**  
Target: pharma companies announcing new biologics, GMP, or fill-finish capacity.  
Buyer: automation engineering, advanced manufacturing, robotics.  
Signal: facility expansion or automation initiative in the past 180 days.  
Angle: add dexterity to existing robotic cells without replacing the arm.  
Estimated list size: 312 accounts.  
Data cost: $41.  
Recommended test: 60 contacts across three message variants.

**Play 2: Humanoid robotics integrators**  
Target: companies deploying humanoids or general-purpose robotic platforms.  
Buyer: robotics engineering leadership.  
Signal: new deployment, funding, pilot, or hiring activity.  
Estimated list size: 94 accounts.

I recommend launching Play 1 first because the signal is stronger and the account pool is large enough to test.

That output is already valuable before a single email is sent.

---

# **The core workflow**

## **1\. Understand the company**

The system crawls the company website, product pages, case studies, sales collateral, CRM notes, and previous campaigns.

It creates a living **GTM context graph**:

* Product capabilities  
* Use cases  
* Customer proof  
* Relevant industries  
* Buyer personas  
* Problems solved  
* Objections  
* Competitors  
* Claims that are safe to make  
* Claims requiring approval  
* Past campaign performance

This is the equivalent of Cursor indexing the repo.

## **2\. Generate outbound plays**

A play is not merely a list.

A play is:

ICP \+ trigger \+ persona \+ hypothesis \+ enrichment plan \+ message \+ sequence \+ budget \+ success criterion

Example:

ICP:

US pharmaceutical companies with new manufacturing investments

Trigger:

Facility expansion, biologics capacity, GMP automation, or robotic cell deployment

Persona:

VP Automation, Director of Robotics, Advanced Manufacturing Lead

Hypothesis:

These companies have an immediate need for dexterous end-effectors inside robotic workcells

Research required:

Recent facility announcement

Relevant production process

Existing robot platform where available

Message:

Reference the specific expansion and tie PSYONIC to a plausible handling task

Experiment:

50 accounts, 2 contacts per account, 3 variants

Winning threshold:

Positive reply rate \> 3%

The AI should actively refuse weak plays:

I do not recommend launching this. The ICP is too broad, the trigger is generic, and the message would become indistinguishable from spam.

That is part of the product. Most outbound platforms make it too easy to send bad campaigns.

## **3\. Pull only the data needed**

Clay is powerful partly because it can combine many data sources and AI research agents, while Apollo supports filters, buying intent, saved searches, enrichment, and AI-assisted list building. ([Clay](https://www.clay.com/?utm_source=chatgpt.com))

Your layer decides **what data is worth pulling**.

Instead of creating a 40-column Clay table by hand:

To test this hypothesis, I only need company domain, headcount, manufacturing expansion signal, facility location, buyer role, verified email, and one sentence of account-specific research. Estimated enrichment spend: $27.

This is the credit-efficiency wedge.

The agent should use a cascade:

1. Apply cheap filters.  
2. Reject obvious bad fits.  
3. Pull expensive signals only for likely matches.  
4. Find contacts only after the account qualifies.  
5. Run AI research only when the signal supports a credible message.  
6. Send only after the lead passes quality checks.

## **4\. Draft and launch controlled experiments**

The system creates the campaigns inside Smartlead or Instantly through their APIs. Smartlead’s API supports campaign creation, lead management, sequences, sending accounts, analytics, and real-time webhooks. Instantly’s API and webhooks cover leads, campaigns, replies, analytics, and deliverability-related resources. ([SmartLead Help Center](https://helpcenter.smartlead.ai/en/articles/125-full-api-documentation?utm_source=chatgpt.com))

Each experiment has:

* A finite sample size  
* A defined audience  
* One variable being tested  
* A success threshold  
* A maximum downside  
* A review point before scaling

The user sees a diff:

Campaign: Pharma Expansion — Automation Leaders

\- Generic first line about operational efficiency

\+ Reference the specific announced manufacturing expansion

\- CTA: Worth a quick call?

\+ CTA: Is dexterous handling inside the new line already on your roadmap?

Expected impact:

Higher relevance and easier qualification.

Risk:

Smaller eligible account pool.

Action:

Approve change for the next 80 sends.

The system never silently rewrites everything and blasts 10,000 emails.

## **5\. Learn from outcomes**

Replies are more important than opens.

The AI classifies replies:

* Positive interest  
* Referral to correct person  
* Already solving this  
* Timing issue  
* Budget objection  
* Wrong persona  
* Wrong company  
* Negative sentiment  
* Unsubscribe  
* Automated response

Then it updates the playbook:

The “new facility” signal is working. Five of seven positive replies came from companies with announced greenfield facilities. Existing-facility modernization is underperforming. Narrow the next batch accordingly.

Apollo explicitly frames modern outbound around intent-triggered sequences rather than static list uploads, including signals such as funding, hiring, job changes, and technology installs. Clay similarly presents funding, hiring, web visits, and CRM data as signals that can be combined into an intent picture. ([Clay](https://www.clay.com/use-cases/outbound?utm_source=chatgpt.com))

Your product turns that concept into an autonomous operating loop.

---

# **The interface**

Do not build a giant CRM.

Use four screens.

## **1\. Command Center**

This is the home screen.

What should we do today?

Recommended actions

1\. Scale Pharma Expansion from 80 → 240 sends

   Positive reply rate: 4.8%

   Confidence: High

   Reason: Strong performance concentrated in greenfield facility signals

   \[Review\] \[Approve\]

2\. Pause Robotics Integrators — Variant B

   Positive replies: 0 / 73

   Reason: Message focuses on product features rather than deployment pain

   \[Review proposed rewrite\]

3\. Investigate objection pattern

   6 replies asked whether the hand integrates with UR or KUKA arms

   Recommendation: add compatibility language to the sequence

   \[Create experiment\]

At the bottom:

Ask anything:

"Find another 200 accounts similar to the companies replying positively."

"Why is the pharma campaign outperforming aerospace?"

"Draft a new play for warehouse robotics integrators."

## **2\. Plays**

A folder of active hypotheses:

▶ Pharma Expansion

  ▶ Greenfield Facilities

  ▶ Biologics and Fill-Finish

  ▷ Existing Facility Modernization

▶ Aerospace Manufacturing

  ▶ Aircraft Production Ramp

  ▷ Composite Manufacturing

▶ Humanoid Robotics

  ▷ New Funding

  ▷ Public Deployment Announcements

Every play shows:

* Why it exists  
* Targeting logic  
* Data sources  
* Campaign copy  
* Lead count  
* Data cost  
* Sends  
* Positive replies  
* Booked meetings  
* Agent recommendations  
* Change history

## **3\. Review Queue**

Human approval for high-consequence actions:

Awaiting approval

\[ \] Launch a 60-lead test

\[ \] Increase daily volume from 100 to 250

\[ \] Purchase $86 of enrichment data

\[ \] Add a new signal provider

\[ \] Rewrite email step 1

\[ \] Pause an underperforming play

This is essential. The job is not autonomous spam. It is fast, supervised execution.

## **4\. Learnings**

This becomes the durable asset.

Validated insights

✓ Facility-expansion announcements outperform generic hiring signals

✓ Automation directors reply more often than innovation leaders

✓ Mentioning a concrete handling task increases positive replies

✓ Asking about existing UR/KUKA cells creates higher-quality conversations

Rejected assumptions

✗ General “robotics initiative” signals are too weak

✗ Broad AI transformation messaging produces vague interest

✗ Humanoid-related personalization is less effective than workcell-specific copy

The learnings compound across campaigns.

---

# **What makes it meaningfully different**

Clay is a flexible workbench. That is its strength and its weakness. It gives users enormous power, but users still need to know what tables to build, what data to buy, what hypotheses to test, and how to interpret results. Clay is already pushing toward agents and workflow orchestration, so competing horizontally would be stupid. ([Clay](https://www.clay.com/use-cases/outbound?utm_source=chatgpt.com))

Your wedge is:

**The system makes outbound strategy executable.**

It should answer:

* Which ICP should we test first?  
* Which signals indicate actual urgency?  
* Which enrichment fields are worth paying for?  
* What message can we credibly send?  
* Why are people replying?  
* What should change next?  
* Should we scale, rewrite, narrow, or kill this play?

That is the difference between a workflow builder and an operator.

---

# **The ruthless MVP**

Do not build every connector.

Do not build LinkedIn automation.

Do not build your own lead database.

Do not build warm-up infrastructure.

Do not build a CRM.

Do not build a generic agent marketplace.

Build one opinionated loop:

Company URL

   ↓

AI proposes one outbound play

   ↓

Apollo search produces accounts and contacts

   ↓

AI qualifies accounts using web research

   ↓

AI drafts personalized email

   ↓

Human approves campaign

   ↓

Smartlead launches a 50–100 lead test

   ↓

Webhooks pull replies and campaign analytics

   ↓

AI classifies replies

   ↓

AI recommends scale / narrow / rewrite / kill

Start with **Apollo \+ Smartlead** because the boundary is clean: Apollo provides the initial account and contact pool; Smartlead provides the sending layer and exposes the core campaign, sequence, analytics, inbox, and webhook functions required for the loop. ([Apollo Knowledge](https://knowledge.apollo.io/hc/en-us?utm_source=chatgpt.com))

Add Clay later as the power-user enrichment backend, not as a prerequisite.

---

# **The first impressive demo**

The demo should be painfully simple.

Type:

We sell a robotic hand to manufacturing automation teams.

Find a good outbound opportunity.

The system responds:

I found a strong initial play.

Opportunity:

Pharmaceutical companies announcing new biologics or GMP manufacturing capacity.

Why:

New manufacturing lines create a window where automation tooling decisions are still being made.

Your hand can be positioned as a dexterous end-effector for vial, cassette, instrument, and piece-level handling.

I found:

184 matching accounts

39 high-confidence recent expansion signals

87 relevant automation leaders with verified emails

Estimated cost:

$18.70 in enrichment

Recommended test:

30 accounts

2 contacts per account

3 message variants

60 total prospects

I drafted the campaign and highlighted 4 claims that require your approval.

\[Review campaign\]

Then, after the campaign has data:

Your campaign has enough data for a decision.

Result:

Variant C is winning with a 5.2% positive reply rate.

Why:

It references the specific facility expansion and proposes one concrete handling task.

Recommended action:

Pause variants A and B.

Add 120 matched accounts.

Increase volume gradually from 60 to 180 prospects.

\[Review changes\]

That is mind-blowing because it closes the loop.

---

# **The correct next move**

Do not turn this into a new startup yet.

Build it as an internal harness for one real outbound motion. Your current PSYONIC-style account-specific manufacturing outreach is an ideal test because it requires signals, research, persona selection, tailored messaging, and continuous learning. Generic cold email will not prove the product.

The first success criterion is not revenue and not a polished UI:

Starting from a company URL and a product description, the system independently proposes one credible campaign, produces 50 qualified prospects, drafts account-specific messages, launches after approval, classifies replies, and recommends the next experiment with a clear explanation.

When that works, you have the core. Everything else is decoration.

# **An Autoresearch Harness for Outbound**

It continuously discovers, tests, and improves **data-backed outbound plays**.

The system does not merely surface leads. It shows you the underlying thesis:

I found a segment of companies with a specific, measurable condition.  
That condition creates a plausible business problem.  
Here is the public evidence.  
Here is the insight we can give them.  
Here is the exact list logic.  
Here is the message that falls naturally out of the list.  
Here is the bounded experiment we should run.  
Here is what the results taught us.

That is dramatically more useful than:

Here are 300 high-intent leads. Trust the algorithm.

---

# **The core insight: the play is the product**

Jordan Crawford’s framework is the correct foundation. He argues that process matters more than prompts, that a cohesive segment should be defined by meaningful data rather than superficial firmographics, and that “the list is the message.” In his restaurant example, the segment is defined using observable conditions such as delivery-platform presence, menu-price deltas, and review volume. The data both qualifies the company and creates the substance of the outreach. ([GTMnow](https://gtmnow.com/gtm-133-build-your-ai-outbound-machine-with-chatgpt-jordan-crawford/))

Your product makes that methodology executable.

A **play** is the atomic unit:

Segment  
\+ observable condition  
\+ relevant data sources  
\+ qualification rules  
\+ quantified insight  
\+ buyer persona  
\+ message  
\+ sequence  
\+ experiment design  
\+ results  
\+ learnings

The list is not a pile of contacts.

The list is a set of companies for whom one specific message is true.

---

# **Your actual differentiator**

## **Existing tools help users execute workflows**

Clay is extremely capable. It gives users access to more than 100 data sources, AI agents, enrichment workflows, territory planning, intent-based outreach flows, and AI-powered outbound campaigns. Its strength is flexibility: users can turn many growth ideas into workflows and iterate on experiments. ([Clay](https://www.clay.com/))

That means you should not compete with Clay as a data-enrichment spreadsheet.

## **Your product should improve the user’s GTM reasoning**

The differentiator is:

**A transparent, opinionated research environment that generates and compounds proprietary outbound insights.**

Clay asks:

What workflow do you want to build?

Your system asks:

What unusually valuable thing can we infer about a tightly defined set of prospects using available public data, and how can we validate whether that inference earns conversations?

That is a different abstraction layer.

It sits above Clay, Apollo, web research, internal datasets, and sequencers.

---

# **The Cursor analogy becomes cleaner**

Cursor does not hide the codebase and promise to magically ship software. It lets the user inspect the files, review diffs, run commands, constrain the agent, and revert bad changes.

Your outbound product should work the same way.

| Cursor | Outbound autoresearch harness |
| ----- | ----- |
| Repository | GTM workspace |
| Files | Plays, datasets, queries, messages, experiments |
| Codebase context | Product, customer, market, and historical campaign context |
| Agent plan | Proposed outbound thesis |
| Code diff | Proposed change to list logic, enrichment, or copy |
| Terminal | Data-source and sequencer actions |
| Unit test | Small campaign experiment |
| Benchmark | Positive reply rate and qualified pipeline |
| Git history | Play evolution and experiment log |
| Revert | Discard failed hypothesis |
| Merge | Promote validated play |
| Fork branch | Try a new segment or insight |

The user remains in control. The agent becomes more useful because it can act inside a constrained environment.

---

# **Apply Karpathy’s autoresearch pattern literally**

Karpathy’s autoresearch repository uses a deliberately small loop: an agent modifies one editable training file, runs a fixed five-minute experiment, measures a validation metric, keeps improvements, discards regressions, and repeats. The environment and evaluation utilities remain fixed so results are comparable. ([GitHub](https://github.com/karpathy/autoresearch))

Translate that into outbound.

## **Fixed environment**

Do not allow the agent to mutate everything simultaneously.

Lock:

* Sending domains  
* Maximum daily send volume  
* Email validation requirements  
* Suppression lists  
* Geographic limits  
* Compliance rules  
* CRM attribution rules  
* Maximum enrichment spend per trial  
* Required human approvals  
* Baseline deliverability thresholds

## **Editable play file**

The agent may modify:

* Segment definition  
* Account filters  
* Trigger selection  
* Data sources  
* Research questions  
* Persona priority  
* Quantification formula  
* Insight framing  
* Email copy  
* CTA  
* Sequence timing  
* Follow-up logic

## **Fixed trial budget**

Each experiment gets a limited budget:

Trial size: 60 prospects  
Maximum enrichment cost: $35  
Maximum sends: 120  
Maximum duration: 7 days  
One primary variable changed  
Human approval required before launch

## **Evaluation**

This is where you need more discipline than most AI outbound products.

Do **not** optimize blindly for reply rate. That will produce gimmicky subject lines, misleading copy, and low-quality conversations.

Use a weighted score:

Play score \=  
  qualified positive replies  
\+ meetings booked  
\+ opportunities created  
\+ referrals to correct buyer  
\- bounces  
\- unsubscribes  
\- hostile replies  
\- false-positive accounts  
\- low-fit meetings  
\- enrichment cost

The best experiment is not the campaign that generates the most responses. It is the campaign that creates the most qualified pipeline per dollar and per send while preserving sender reputation.

---

# **The interface: a GTM research IDE**

Do not design this as a dashboard with charts everywhere.

Design it like an IDE.

## **Left sidebar: workspace**

COMPANY CONTEXT  
  product.md  
  customers.md  
  positioning.md  
  claims.md  
  competitors.md

DATA SOURCES  
  apollo  
  clay  
  crm  
  website  
  news  
  jobs  
  reviews  
  custom\_apis

PLAYS  
  pharma-facility-expansion  
  robotics-new-deployment  
  warehouse-labor-pressure  
  ecommerce-margin-leakage

EXPERIMENTS  
  running  
  awaiting-review  
  completed  
  rejected

LEARNINGS  
  validated-insights.md  
  failed-hypotheses.md  
  objection-patterns.md

## **Main editor: inspect the play**

play: pharma-facility-expansion

hypothesis:  
  Pharmaceutical companies announcing new manufacturing capacity  
  are making automation-tooling decisions before the line goes live.

segment:  
  geography: United States  
  industry:  
    \- pharmaceuticals  
    \- biotechnology  
  required\_signal:  
    \- new facility  
    \- manufacturing expansion  
    \- fill-finish capacity  
    \- biologics production  
  signal\_recency\_days: 365

persona\_priority:  
  \- VP Automation  
  \- Director of Manufacturing Engineering  
  \- Robotics Lead

research:  
  \- announced investment amount  
  \- facility location  
  \- expected production process  
  \- automation language in announcement  
  \- relevant job postings

insight:  
  Connect the expansion announcement to a plausible dexterous-handling  
  bottleneck inside the new facility.

message:  
  Use one concrete account-specific observation.  
  Avoid generic congratulations.  
  Ask whether the handling workflow is already specified.

trial:  
  accounts: 30  
  contacts\_per\_account: 2  
  variants: 2  
  maximum\_sends: 120

## **Right sidebar: agent**

I found a potential improvement.

Current targeting:  
Any pharmaceutical manufacturing expansion.

Observed pattern:  
4 of 5 positive replies came from projects mentioning fill-finish,  
packaging, or laboratory automation.

Proposed change:  
Require at least one process-level automation signal.

Expected effect:  
Smaller list, higher message specificity, lower research cost.

Estimated eligible accounts:  
184 → 71

\[Review diff\] \[Run trial\] \[Reject\]

That is the product.

---

# **The most important UX rule**

The agent must expose its reasoning as editable artifacts.

Do not show:

Lead score: 87  
Intent: High

Show:

Qualified because:  
\- Announced a $140M sterile manufacturing expansion 83 days ago  
\- Hiring a Senior Automation Engineer  
\- Job description mentions robotic material handling  
\- New facility is scheduled to begin production next year

Relevant insight:  
Automation architecture is likely still being specified.

Confidence:  
Medium-high

Evidence:  
\[announcement\] \[job posting\] \[company page\]

A user can verify that.

A user can correct it.

A user can teach the system.

That is how trust compounds.

---

# **The campaign types should be data products**

The most valuable campaigns will not begin with common triggers such as “raised money,” “hiring,” or “visited website.”

Those signals are inputs, not insights.

The system should generate micro-data-products.

## **Weak campaign**

You recently raised a Series B.  
Are you looking to improve sales efficiency?

## **Better campaign**

You added 19 enterprise AEs in the past six months,  
but your careers page shows only two sales-ops hires.

That ratio usually creates routing and research bottlenecks  
before it creates pipeline leverage.

## **Better still**

We mapped the account-research burden created by your current  
enterprise expansion.

Based on your rep growth, segment mix, and territory structure,  
your sales team is likely spending roughly 260–410 hours per month  
manually preparing accounts before outreach.

I put together the assumptions. Worth sending over?

The email is useful because the system created a small proprietary analysis.

Jordan Crawford describes the target as an email valuable enough that the recipient would pay to receive it, and emphasizes beginning with an insight rather than automating generic outreach. ([GTMnow](https://gtmnow.com/gtm-133-build-your-ai-outbound-machine-with-chatgpt-jordan-crawford/))

That should be the standard.

---

# **The self-improvement loop**

The product should run two loops.

## **Loop 1: improve an existing play**

Observe results  
→ classify replies  
→ inspect false positives  
→ identify common traits among winners and losers  
→ propose one bounded modification  
→ run trial  
→ compare against baseline  
→ keep or revert  
→ write learning to memory

Example:

Experiment 17

Change:  
Added requirement that the facility announcement mention sterile,  
fill-finish, packaging, or laboratory automation.

Baseline:  
2.8% qualified positive reply rate

Variant:  
5.1% qualified positive reply rate

Result:  
KEEP

Learning:  
Process-level automation language is a stronger predictor than  
facility expansion alone.

## **Loop 2: discover new plays**

Inspect product and customer context  
→ identify observable buyer problems  
→ locate available public data  
→ define segment  
→ calculate insight  
→ estimate list size and data cost  
→ create trial campaign  
→ rank against active plays

Example:

Candidate play:  
Hospitals with high orthopedic procedure volume and limited  
prosthetics-provider density within driving distance.

Why this may matter:  
Potential referral and access gap.

Available data:  
CMS procedure data  
NPI taxonomy  
Provider locations  
Travel-time calculations

Estimated accounts:  
126

Recommendation:  
Explore further before launching.  
The buyer and commercial motion are not yet clear.

The system should be willing to say a clever dataset is commercially useless.

---

# **The internal memory is a moat**

The system’s value should compound into a company-specific **GTM research corpus**:

What signals predict pain?  
Which public datasets are useful?  
Which combinations of conditions define good segments?  
Which personas engage?  
Which claims resonate?  
Which assumptions were disproven?  
Which enrichment steps waste money?  
Which objections recur?  
Which insights create meetings?

Most outbound platforms accumulate contact records.

Your product accumulates **market understanding**.

That is substantially more defensible.

---

# **Keep the first version constrained**

Do not build autonomous campaign generation across every possible use case.

Build the harness around one narrow workflow:

Company context  
→ agent proposes data-backed segment  
→ user edits segment logic  
→ agent gathers evidence  
→ agent produces qualified list  
→ agent drafts message derived from the data  
→ user approves 50–100 prospect test  
→ sequencer launches  
→ replies are classified  
→ agent proposes the next modification  
→ user approves keep or revert

For the first version, support:

* One lead source: Apollo  
* One flexible enrichment backend: Clay or direct APIs  
* One sequencer: Smartlead  
* Web research  
* CSV import  
* Reply classification  
* Experiment history  
* Editable play files  
* Manual approval before every launch and scale-up

Nothing else.

---

# **The positioning**

Avoid “AI SDR.” That category is poisoned.

Avoid “autonomous outbound.” It sounds like spam.

Avoid “intent data platform.” It sounds vague.

Use:

**The research and experimentation layer for outbound.**

Or:

**Cursor for data-backed outbound campaigns.**

The strongest one-sentence explanation:

It is an autoresearch harness for outbound: it finds narrowly defined segments using unique data, turns the data into an insight-led message, launches controlled experiments through your existing stack, and compounds every result into a better playbook.

That is the product worth building.

# Distill

A user signs up, connects their lead sources, sequencer, CRM, and inbox, then defines a **verifiable win condition** such as a booked meeting, product signup, or completed purchase. 

The system ingests their website, past outreach, customer data, and campaign history to build context. 

From the main outbound workspace, the user ideates with an agent: explore available datasets, narrow into a specific signal, inspect the resulting account list, and turn the signal into a message where **the list is the message**.

For example: “Let’s look at DOT transit permits for crane operators.” The agent finds 500 companies in the New York area with a Liebherr LTM 11200-9.1 but no recent transit permit and proposes: **“Your Liebherr LTM 11200-9.1 idle? It looks like your crane doesn’t have a DOT transit permit on file.”** 

The user reviews the logic, approves a bounded test, and the system launches it through the existing sequencer. It then measures which leads convert against the win condition, analyzes what traits distinguish winners from losers, and proposes the next list, signal, or message improvement.

DATA SOURCES

Built-in  
Apollo  
Clay  
CRM  
Sequencer  
Website research  
News and web  
Job postings  
Technology stack  
Reviews  
Funding  
Hiring signals

Custom  
Upload CSV  
Connect API  
Connect MCP server  
Add webhook  
Connect database  
Add scraper

# UI/Interface

# **App Layout**

## **1\. Sign Up / Workspace Setup**

Create workspace, add company name, website, product description, target market, average deal size, and sending limits.

## **2\. Connect Integrations**

Connect the existing stack:

* Apollo or Clay for lead sourcing  
* Smartlead or Instantly for sending  
* CRM for pipeline outcomes  
* Inbox and calendar for replies and meetings  
* Custom sources: CSV, API, webhook, database, MCP server

Each source shows available fields, refresh status, and permissions.

## **3\. Define Win Condition**

Choose the outcome the system should optimize for:

* Qualified meeting booked  
* Product signup  
* Purchase completed  
* Opportunity created  
* Revenue generated  
* Custom CRM stage

The user defines what counts, where the data comes from, and the attribution window.

## **4\. Company Context**

The system analyzes the company website, CRM, past campaigns, customer examples, sales collateral, replies, and objections.

Output:

* Product and positioning summary  
* Ideal customer profiles  
* Buyer personas  
* Existing proof points  
* Safe claims  
* Past campaign learnings  
* Missing context to fill in

## **5\. Outbound Workspace**

The main conversational interface.

The user ideates with the agent:

Let’s target crane operators.

What data sources do we have?

Zoom in on DOT transit permits.

Show companies near New York with expensive cranes but no recent permit activity.

The agent proposes datasets, filters, segments, and messages.

## **6\. Data Explorer**

Inspect and combine signals visually.

Example:

Equipment registry  
\+ DOT transit permits  
\+ Apollo company data  
\+ geography

Build filters such as:

Crane model \= Liebherr LTM 11200-9.1  
No permit activity in last 180 days  
Within 100 miles of New York City  
Company has verified operations contact

## **7\. Lead List**

Review every account and why it qualifies.

Each row includes:

* Company  
* Contact  
* Trigger  
* Signal evidence  
* Source links  
* Confidence  
* Personalization variables  
* Inclusion reason

No opaque lead scores.

## **8\. Message Builder**

Turn the list logic into the outreach.

Example:

Subject: Liebherr idle?

Your Liebherr LTM 11200-9.1 doesn’t appear to have a recent transit permit on file.

Is it currently sitting idle?

The system proposes variants, CTAs, and follow-ups tied directly to the signal.

## **9\. Experiment Review**

Before launch, show:

* Segment definition  
* Lead count  
* Data sources  
* Estimated enrichment cost  
* Message variants  
* Send volume  
* Duration  
* Success threshold  
* Deliverability risk

User approves a bounded test.

## **10\. Campaign Monitor**

Track live performance:

* Sends  
* Deliveries  
* Replies  
* Positive replies  
* Meetings  
* Purchases or signups  
* Cost per win  
* False positives  
* Negative sentiment  
* Best-performing segment traits

## **11\. Autoresearch Loop**

The agent analyzes winners and losers, then proposes one controlled improvement at a time.

Example:

Observation:  
Companies with cranes above 800 tons reply 2.4x more often.

Proposed change:  
Restrict the next test to 800+ ton cranes.

Expected effect:  
Smaller list, higher meeting rate.

\[Run trial\] \[Edit\] \[Reject\]

## **12\. Play Library**

Save validated campaign recipes.

Each play contains:

ICP  
\+ data sources  
\+ filters  
\+ trigger  
\+ message  
\+ sequence  
\+ experiment history  
\+ results  
\+ learnings

## **13\. Learnings**

A permanent GTM memory layer:

* Signals that predict demand  
* Segments that convert  
* Personas that respond  
* Claims that work  
* Data sources worth paying for  
* Failed hypotheses  
* Objection patterns  
* Recommended next experiments

---

# **Navigation**

Home  
Outbound Workspace  
Data Sources  
Lead Lists  
Campaigns  
Experiments  
Plays  
Learnings  
Settings

The core loop is:

Connect data  
→ define win condition  
→ ideate with agent  
→ build signal-backed list  
→ generate message from the list logic  
→ launch controlled test  
→ measure verified outcome  
→ keep or revert  
→ improve automatically

# Stack

## Idk langchain

[https://docs.copilotkit.ai/langgraph-python](https://docs.copilotkit.ai/langgraph-python)

This for frontend?? 

## Fork Vercel’s open-source Chatbot repo:

## vercel/chatbot

## It already includes:

* ## Next.js App Router

* ## AI SDK chat streaming

* ## Tool-call UI patterns

* ## Auth

* ## Postgres persistence

* ## File storage

* ## shadcn/ui components

## That saves you from rebuilding the basic chat product shell.

## Then replace its normal “send a prompt directly to an LLM” backend with calls to the Claude Managed Agents Sessions API.

## What each piece does

## Vercel Chatbot repo

## → starting frontend and chat UX

## 

## Vercel AI SDK

## → stream agent events into the UI

## → render messages, tool calls, approvals, and artifacts

## → not the actual autonomous agent runtime

## 

## Claude Managed Agents API

## → create workspace agent

## → create sandboxed session

## → mount files

## → run code

## → call MCP tools

## → stream events

## → resume session later

## 

## Supabase

## → users, workspaces, integrations, plays, experiments, outcomes, learnings

## 

## Supabase Storage

## → CSV uploads, generated lead lists, reports, workspace files

## The Vercel AI SDK is useful because it provides TypeScript abstractions for streaming, structured outputs, chat UI, and tool calls across model providers.

## Architecture

## Next.js app on Vercel

##   ↓

## Supabase Auth \+ Postgres

##   ↓

## API route: create or resume workspace session

##   ↓

## Claude Managed Agents API

##   ↓

## Anthropic-hosted sandbox

##   ↓

## MCP / API tools:

## Apollo

## Smartlead

## CSV analysis

## custom APIs

## CRM

## What to build first

## 1\. Fork vercel/chatbot

## 2\. Swap database layer to Supabase or keep Postgres initially

## 3\. Add workspace table

## 4\. Add CSV upload

## 5\. Add “create managed agent session” API route

## 6\. Stream managed-agent events into chat

## 7\. Add one Apollo search tool

## 8\. Add one Smartlead campaign-draft tool

## 9\. Save generated play files and lead lists

## 10\. Add approval button before launch

## 

## **MVP Tech Stack**

* **Vercel** — host the Next.js web app, API routes, and frontend.  
* **Next.js \+ TypeScript** — build the product UI: onboarding, integrations, workspace chat, data explorer, lead lists, experiments, and campaign review. Vercel supports direct Next.js deployment and preview environments from Git. ([Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs?utm_source=chatgpt.com))  
* **Supabase Postgres** — durable source of truth for workspaces, users, integrations, datasets, plays, experiments, outcomes, and learnings.  
* **Supabase Auth** — login, organizations, and workspace permissions.  
* **Supabase Storage** — uploaded CSVs, generated lead lists, reports, and workspace context files. Supabase bundles Postgres, Auth, Storage, Realtime, and APIs. ([Supabase](https://supabase.com/docs?utm_source=chatgpt.com))

CloudFlare \- [https://developers.cloudflare.com/sandbox/tutorials/openai-agents/](https://developers.cloudflare.com/sandbox/tutorials/openai-agents/)

* **Claude Managed Agents** — the hosted agent runtime. Spawn stateful sessions that can inspect files, write code, run analysis, call tools, and maintain event history without you managing containers. Use one main session per workspace plus temporary task sessions for heavier jobs. ([Claude API Docs](https://docs.anthropic.com/claude/reference/getting-started-with-the-api?utm_source=chatgpt.com))  
* **MCP servers** — standardized connector layer for Apollo, Clay, Smartlead or Instantly, HubSpot, custom APIs, and proprietary datasets. MCP is the “USB-C port” between the agent and external tools. ([Claude API Docs](https://docs.anthropic.com/en/docs/mcp?utm_source=chatgpt.com))  
* **Direct API adapters** — use simple TypeScript integrations for the first connectors instead of over-engineering MCP immediately:  
  * Apollo: companies and contacts  
  * Smartlead or Instantly: campaign drafts, launches, replies, and metrics  
  * HubSpot: outcomes and CRM stage changes  
  * Generic REST API: custom signal sources  
* **Webhooks** — receive sequencer replies, calendar bookings, signups, purchases, and CRM-stage changes. These close the autoresearch loop.  
* **Stripe** — billing and usage limits.  
* **PostHog** — product analytics and session replay.  
* **Sentry** — errors and agent-run failures.

## **Add later only when necessary**

* **Trigger.dev** — scheduled jobs and workflow orchestration when you need recurring campaign evaluations, retries, concurrency limits, or delayed tasks outside the managed agent session.  
* **E2B** — only if Claude Managed Agents’ sandbox becomes too restrictive for custom packages, scrapers, or unusual compute.  
* **pgvector or a separate vector database** — only after plain Postgres retrieval becomes insufficient.  
* **Clay integration** — after CSV upload, Apollo, and a sequencer work reliably.

## **Build order**

Next.js on Vercel

→ Supabase Auth \+ Postgres \+ Storage

→ Claude Managed Agents

→ CSV upload

→ Apollo

→ Smartlead or Instantly

→ webhook-based outcome tracking

→ experiment and learning loop

→ custom API connector

→ MCP connectors

The first usable version needs only:

Vercel

Supabase

Claude Managed Agents

Apollo

Smartlead or Instantly

CSV upload

Everything else is optional until the core loop works.

