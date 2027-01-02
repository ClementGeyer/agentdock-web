# agentdock-web

Start with the request and the relevant code. Check the linked issue or PR for decisions and work already underway. Use [BRIEF.md](BRIEF.md) for product direction. Change it only at Clément’s request.

## Who does what

- **Monitoring** — Grokbot can read GitHub issues, PRs and checks. Report changes, blockers and decisions needed since the last update. A status check never starts work, retries a job or changes labels.
- **Small batches** — Group related feedback into one testable change per issue. Check for duplicates. Keep unrelated fixes separate. When asked to prepare a batch, leave it unqueued. When asked to run it, queue only approved, independent items, up to five at a time. Hold dependent items until prerequisites land.
- **Larger features** — Work directly with Clément in Codex or Claude Desktop. Start from `debug` on a short-lived branch such as `feat/search`. A GitHub issue is optional. Keep this work out of the automated queue.
- **Switching tools** — One implementer at a time. Before taking over queued work, confirm the previous run has ended and the issue has neither `ready` nor `in-progress`. Otherwise the queue can restart Claude. Continue on the existing branch. Leave the branch, decisions, checks run and next step in the issue or PR, or in the local handoff if unpublished. Only pushed work is visible to a remote agent.

## GitHub automation

- Only on explicit approval, apply `ready` as the owner. The lowest numbered ready issue runs first. The queue sets `in-progress` and comments to start Claude. Never put these labels on desktop work. An owner comment beginning with `@claude ` also runs Claude.
- Keep the assigned `claude/issue-N-…` branch and open one PR into `debug` with `Closes #N`. Only queued work can auto-merge after successful checks and resolved threads. Desktop PRs merge manually. For optional Claude review, Clément adds `review-ai` to a PR (remove and reapply to repeat). Samwise and Phil are on demand.
- No automatic retries. If stuck, report the reason. To park the issue, remove `in-progress` before adding `blocked` (this can advance the queue). For a handoff, confirm the previous run ended. To retry a fixed PR, run the auto-merge workflow on `main` with its number. To resume an idle queue, run Next issue on `main`.
- Keep PRs focused. The CI limit into `debug` is 800 changed lines excluding lockfiles and snapshots. Split larger changes or ask Clément for `size-ok`. Only Clément promotes `debug` to `main`.

## Project rules

- Use the installed Next.js version and Vercel. PRs and `debug` get previews. `main` deploys to production. Check the preview before merging. Report missing Vercel variables by name only. Keep secrets out of Git and builds working without them.
- Use [architecture](docs/ARCHITECTURE.md) for technical decisions, [design](docs/DESIGN.md) for visible changes and [marketing](docs/MARKETING.md) for copy or SEO. Read only relevant sections. Update documentation when decisions change. Record new reusable components in the design guide.
- Follow the brief if documents disagree. Keep product, design and marketing decisions with Clément. For an undecided detail, describe any reversible choice in the PR. Never invent metrics, clients or testimonials.
- Add tests for changed behavior. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` for code changes. Keep commands in [README.md](README.md) current.
- If the automation lacks permission to edit workflows, describe the required change and mark the queued issue blocked.
