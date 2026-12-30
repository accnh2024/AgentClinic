---
name: feature-spec
description: Create a feature spec for the next AgentClinic roadmap phase or a named feature. Use for planning a new feature branch and drafting requirements, a task plan, and merge checks. Skip for implementation, status checks, and reviews of existing specs.
---

# Feature spec

## Identify the phase without writing

Read specs/roadmap.md, specs/mission.md and specs/tech-stack.md from the repository root. Inspect the current branch, working tree, history, existing specs, implementation and tests using read-only operations. Avoid commands that generate files or update caches.

Compare roadmap completion checks in order against repository evidence. A dated folder can cover multiple phases and a written plan alone does not establish completion. Propose the earliest unfinished phase unless the user specified another target. Flag uncertain status or overlapping work in the interview.

## Interview before any writes

Always call AskUserQuestion once with three questions grouped in a single request. In Codex use the equivalent request_user_input or request_user_input_async tool when AskUserQuestion is unavailable. If no structured question tool is available, stop and explain the blocker.

Introduce the proposed phase, evidence, branch and directory. Tailor each question to a concrete decision and offer recommendations grounded in the project. Use the following three groups.

1. **Requirements** — Confirm the phase, user outcome, scope and exclusions.
2. **Plan** — Confirm the proposed numbered task groups, sequencing or key technical choice.
3. **Validation** — Confirm the observable success criteria, failure cases and merge checks.

Wait for the user's actual answers to all three groups. A tool acknowledgement, preselected option or timeout does not count. Clarify unresolved blockers with the same tool. Until answered, make no writes, including branch changes, directories, temporary files or drafts on disk.

## Create the agreed spec

Reconcile the answers with the mission and stack. Use the agreed base or current branch and follow the repository naming convention, typically feature/NN-feature-name with a zero-padded phase and lowercase kebab-case slug. Use the local date for specs/YYYY-MM-DD-feature-name/. Check both names for collisions before writing. Preserve unrelated work. If a collision or conflicting change prevents safe creation, ask how to proceed.

Create and switch to the new branch with git switch -c. Only after it succeeds, create the directory and write these three files.

- **requirements.md** — Explain the roadmap phase, context, intended outcome, scope, exclusions, decisions and constraints.
- **plan.md** — Organize work into numbered task groups in dependency order. Give each group actionable checklist items and a verifiable outcome.
- **validation.md** — Translate the roadmap completion check and agreed requirements into reproducible checks with setup, actions and expected results. Include relevant negative cases, automated commands supported by the repo and a merge checklist. Leave future checks unchecked.

Read back the files. Verify each requirement has planned work and a validation check. Confirm the active branch and changed paths. Report the branch, links to the three files and any remaining uncertainties. Stop before implementation, roadmap edits, commits or pushes unless requested.
