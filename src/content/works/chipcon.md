---
title: ChipCon 2.0 Proposal
category: case-study
summary: Leveraging UI/UX design to enhance the usability of ChipCon, thereby driving business success by securing the proposal.
card: ../../assets/works/chipcon/card.png
cardAlt: ChipCon application shown on a laptop
hero: ../../assets/works/chipcon/hero.png
heroAlt: Three ChipCon screens (onboarding, register configuration and help) displayed across a desktop monitor
highlights:
  items:
    - Onboarding reduced to minutes
    - No manual training needed
    - Winning sales
    - UI/UX impact on future projects
facts:
  - label: Role
    value: UI/UX Designer
  - label: Industry
    value: Semiconductor
  - label: Duration
    value: 3 Weeks
disclaimer: Due to a non-disclosure agreement with the client, all content, UI elements, and confidential data have been replaced with placeholders and dummy data.
featured: true
order: 1
---

## Goals

### Business goal

- To secure a considerable budget through this proposal.
- Help increase sales for the client.

### Project goal

- Improve the system architecture and user experience.
- Make the application scalable for the future.

## Discovery

### What is currently happening?

The main users of the application are test engineers who work in various other organisations. Since we worked as a service partner, we were not able to do extensive research as we had minimal exposure to the users. But we were able to meet a handful of users and also got help from various stakeholders to gather more insights.

![User journey map across setting up a project, configurations and register operations, with customer thoughts, feelings and improvement areas](../../assets/works/chipcon/journey-map.png)

## Define

### What do we need for the proposal?

From the discussions with users and stakeholders, conducting usability testing, we were able to uncover a list of problems and pain points. Working sessions were conducted with the stakeholders to organise the problems, helping us prioritise our efforts.

![Affinity map grouping pain points into DIO, Onboarding, Session and simulation, Information Architecture, Usability and Interface Config](../../assets/works/chipcon/affinity-map.png)

## Problem definition

### 1. Onboarding

- 3 to 5 hours of training

Onboarding and getting started with the application is difficult and takes more time and effort.

### 2. Information architecture

- Unconventional workflows
- Unrelated configuration in a single page
- Not intuitive

Information is spread randomly, making things confusing.

### 3. UX writing

Headings and labels are not clear enough for the user to understand what is or will happen.

## Ideation

### How are we going to do it?

From the discussions with users and stakeholders, conducting usability testing, we were able to uncover a list of problems and pain points. Working sessions were conducted with the stakeholders to group the problems, helping us prioritise our efforts.

### 1. Onboarding

_Onboarding and getting started with the application is difficult and takes more time and effort._

There's no dedicated onboarding flow, so a client representative currently has to demo the application to every new user. Adding an onboarding flow with GIFs or videos in a carousel to showcase features and usage can eliminate the need for manual training.

![Onboarding carousel: hand-drawn sketch alongside low-fidelity wireframes of the welcome and setup steps](../../assets/works/chipcon/onboarding-sketches.png)

![Final onboarding carousel step, "Configure DIOs", with a video preview and Previous, Skip and Next controls](../../assets/works/chipcon/onboarding-carousel.png)

The application lacks empty states. When a new project launches, it opens with default configurations, leaving users confused about where to start and how to navigate the app. To address this, empty states with intuitive messages and clear CTAs were introduced, guiding users on where to start and how to navigate.

![Empty state sketches and wireframes for the register map and interface configuration pages](../../assets/works/chipcon/empty-state-sketches.png)

![Final empty state for Register & DIO Maps prompting the user to upload a register map file](../../assets/works/chipcon/empty-state.png)

### 2. Information architecture

_Information is spread randomly, making things confusing._

Information was scattered across various pages, making it difficult to navigate. A proper information architecture was implemented, grouping global operations together, adding a new page for DIO configuration, and moving the protocol register map to the register map page, among other improvements.

![Revised information architecture: Landing Page, Project, then Register Map, Interface, DIOs and Quick Debug, with a global Status Bar](../../assets/works/chipcon/information-architecture.png)

![Sketch of moving DIO configuration out of interface config into its own page with a configuration popup](../../assets/works/chipcon/dio-sketches.png)

![Final DIO Configuration page listing pins, instruments, I/O types and functions](../../assets/works/chipcon/dio-configuration.png)

### 3. UX writing

_Headings and labels are not clear enough for the user to understand what is or will happen._

The application had popups with misleading headings, unclear error messages, and vague CTA labels.

Headings, CTA labels, error messages, and other content were refined for clarity, improving the overall intuitiveness of the application.

## Delivery

### How did the proposal go?

We presented our approach to enhancing the UX and system design, supported by compelling data. The proposal was successful, resulting in budget approval. The improvements made to the UX were crucial in securing the proposal.

### What next?

There is always scope for improvement. As the primary focus was on the proposal, some solutions have not been fully validated for optimal usability. Conducting usability testing presents an opportunity to refine the design further, and these enhancements will be addressed in the ChipCon 2.0 delivery phase.

### Predicted impact

- Reduced onboarding time from 3 to 5 hours to a matter of minutes.
- No need for a person to teach the application.
- Better UX writing providing clarity for the user.
- Revenue for the company.

The clients recognised the importance of UI/UX design and the profound impact a designer can have on the success of a project.

## Learnings

### Working effectively with stakeholders

Working effectively with stakeholders is essential to designing a successful software solution, especially when dealing with B2B clients, where numerous constraints often come into play.

### Enterprise and consumer UX are not too different

Consumer UX is deeply ingrained in everyone's mental model. Don't shy away from using some of its best practices in enterprise too!
