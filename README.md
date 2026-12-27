# Empresa de bolsillo · Pocket Company

**A 3D office where a team of AI agents looks for product ideas, tries to knock them down, builds the ones that survive and asks a person before doing anything that matters.**

[Leer en español](README.es.md)

![The office with the whole team in](capturas/office.png)

> The office pictures are staged demo scenes that show the full team. The panel picture comes from demo mode, with simulated agents and an on-screen notice.

## What it is

25 agents share one office, each with a role: research, rivals, numbers, quality, development, testing, code review, sales. When one walks to another desk with a folder, that is a real handover between agents. When several sit down in the meeting room, several of them are reporting to the same person. If someone is not needed, they go home, and the lead agent phones them when a job comes up.

![A meeting](capturas/meeting.png)

## How a round works

```mermaid
flowchart LR
  A[Research<br>real complaints and prices] --> B[Rivals<br>who already solves it]
  B --> C[Quality<br>tries to reject it]
  C --> D{Score<br>worked out by code}
  D -- fails --> E[Archived with the reason]
  D -- passes --> F[Your inbox]
  F -- you approve --> G[Build, test, review]
  G --> H[Ready for you to publish]
```

Most ideas die on the way. That is the point.

## Decisions I would make again

- **The model rates, the program decides.** Scores, sums and limits are plain code. A link that was never opened does not count as evidence.
- **Changes have to earn their place.** A code fix is tested in a real environment, not in the model's imagination, and undone if it breaks something that worked.
- **The right model for each job.** Repetitive work goes to a local model or free services. The stronger models handle judgement and code.
- **Money is booked before it is spent.** Agents work at the same time, so each task reserves its worst case first.
- **A person has the last word.** Publishing, paying, sending messages and creating accounts always wait for approval.

## The office

The whole scene is drawn with a small WebGL engine written for this project: furniture, plants, characters, clothes, lighting and shadows are generated in code. There are no 3D model files and no npm dependencies in the app.

![Project room and lead office](capturas/projects.png)

![The panel in demo mode](capturas/panel.png)

## Pieces of code

Three ideas from the project, simplified so they run on their own with Node 24:

| File | What it shows |
|---|---|
| [evidence-score.mjs](snippets/evidence-score.mjs) | A score that ignores sources nobody opened |
| [undo-if-worse.mjs](snippets/undo-if-worse.mjs) | Agent edits that only stay if the tests improve |
| [budget.mjs](snippets/budget.mjs) | A spending limit that holds with several agents at once |

```
node snippets/evidence-score.mjs
```

## Where it stands

It runs on my own computer and it is a work in progress.

This repository is a showcase. The full source is not included.

## Rights

© 2026. The text, pictures and code here can be read and linked to. No licence is granted to reuse them.
