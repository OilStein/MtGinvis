# Keep each agent task on its own Git branch

Status: ready-for-agent

## Problem Statement

When I ask an agent to start a second task, I want to review its changes independently. If it starts on the previous task's branch, the diff can include work I haven't approved. I also need to decide when changes enter main and when they reach a remote.

## Solution

Before making the first implementation edit for each task, the agent creates and switches to a new branch from main. The branch name identifies the issue and distinguishes features from bug fixes. Work stays on that branch unless I explicitly authorize a merge or push.

## User Stories

1. As a maintainer, I want a new branch for each task, so that I can review one change at a time.
2. As a maintainer, I want the branch in place before the first edit, so that even an interrupted task has a clear home.
3. As a reviewer, I want every task to start at the tip of main, so that unfinished work from an earlier task stays out of the diff.
4. As a reviewer, I want feature branches to use the feature prefix, so that I can identify new functionality in the branch list.
5. As a reviewer, I want bug fixes to use the fix prefix, so that I can find corrective work quickly.
6. As a maintainer, I want the issue slug in the branch name, so that I can trace a change back to its ticket.
7. As a maintainer, I want any implementation commits to stay off main, so that I can review them before integration.
8. As a maintainer, I want to authorize a merge explicitly, so that finishing a task leaves me in control of integration.
9. As a maintainer, I want to authorize a push explicitly, so that local work stays private until I choose to publish it.
10. As a maintainer, I want to approve a branch push independently of a merge, so that I can share work for review while keeping main unchanged.
11. As a maintainer, I want to approve a local merge independently of a push, so that I can inspect the integrated result before publication.

## Implementation Decisions

- Keep the workflow in the repository's existing agent instructions. Apply it to each new implementation task, including tasks started while another branch is checked out.
- Use the local main tip as the starting commit. Create and check out the task branch before editing.
- Use `feature/<issue-slug>` for features and `fix/<issue-slug>` for bugs. For example, the recognition prototype ticket maps to `feature/ocr-prototype`.
- Never commit directly to main. An approved merge is a separate operation.
- Require explicit user approval for each merge or push. A request to implement, test or commit a change grants neither permission. A request that explicitly covers both operations can authorize both.

## Testing Decisions

Use one acceptance test boundary, the Git state visible to a maintainer after giving the agent a task. Exercise the repository instructions in a disposable repository with a local test remote. Check branch names, starting commits, diffs and remote references. The agent's wording and choice of Git commands are irrelevant.

| Scenario | Expected observation |
| --- | --- |
| Start the recognition prototype from main | Before the first edit, the active branch is `feature/ocr-prototype` at the recorded main tip. |
| Start a bug ticket with slug `duplicate-scan` from a clean feature branch with an unmerged commit | The new branch is `fix/duplicate-scan` at the main tip. Its diff excludes the earlier feature. |
| Commit a task without merge or push approval | Only the task branch advances. Local main and the test remote stay unchanged. |
| Approve only a push of the task branch | The remote task branch matches the local task commit. Both main references stay unchanged. |
| Approve only a local merge into main | Local main contains the task commit. All remote references stay unchanged. |

The inventory release ticket provides a precedent for checking observable outcomes from a known starting state. There is no existing automated Git workflow suite. These scenarios can be checked manually.

## Out of Scope

Git hooks, hosted branch protection, pull request automation, changes to the inventory application and changes to the existing ticket sequence.

## Further Notes

The four workflow rules are already present in the working copy of the agent instructions. This spec records the intended behavior and how to verify it. It grants no merge or push approval.
