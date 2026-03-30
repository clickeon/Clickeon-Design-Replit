# Coding Best Practices

Best practices and tips for working with Claude Code on this project, sourced from [Boris Cherny's 15 tips (March 30, 2026)](https://x.com/bcherny/status/2038454336355999749).

---

## Project Context

This is a **fintech marketing web application** (Clickeon Design) built with:
- **Frontend**: React 19, Vite, TypeScript, Radix UI, Tailwind CSS
- **Backend**: Express.js 5, Node.js
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Dark fintech theme with glassmorphism (see `branding_guide.md`)

---

## Claude Code Tips & Best Practices

### 1. Give Claude a Way to Verify Output

The most important tip: **give Claude a way to verify its output.** Once Claude can see results, it will iterate until they're great.

- Use the **Chrome extension** for frontend work so Claude can see the rendered UI
- Use the **Desktop app** to auto-start and test web servers in a built-in browser
- Think of it like asking someone to build a website without a browser — the result won't look good

### 2. Use Hooks for Deterministic Logic

Use hooks to run logic as part of the agent lifecycle:

- **`SessionStart`** — Dynamically load context each time you start Claude
- **`PreToolUse`** — Log every bash command the model runs
- **`PermissionRequest`** — Route permission prompts for approval
- **`Stop`** — Poke Claude to keep going whenever it stops

### 3. Use `/loop` and `/schedule` for Automation

Schedule Claude to run automatically at set intervals (up to a week):

```
/loop 5m /babysit          — auto-address code review, auto-rebase, shepherd PRs
/loop 30m /slack-feedback   — auto-create PRs for Slack feedback
/loop 1h /pr-pruner         — close stale/unnecessary PRs
```

Turn workflows into **skills + loops** for powerful automation.

### 4. Use Git Worktrees for Parallel Work

Claude Code has deep support for git worktrees — essential for parallel work in the same repo.

- Use `claude -w` to start a new session in a worktree
- Use the **"worktree" checkbox** in the Desktop app
- For non-git VCS, use the `WorktreeCreate` hook for custom logic

### 5. Use `/batch` to Fan Out Large Changesets

`/batch` interviews you, then fans out work to as many worktree agents as needed (dozens, hundreds, thousands).

- Great for large code migrations and parallelizable work
- Each worktree agent works independently on its own copy

### 6. Move Sessions Between Devices

- **`/teleport`** or `claude --teleport` — Pull a cloud session down to your local terminal
- **`/remote-control`** — Control a local session from phone/web
- Enable "Remote Control for all sessions" in `/config`

### 7. Fork Your Session

Two ways to fork:

1. Run `/branch` from your session
2. From CLI: `claude --resume <session-id> --fork-session`

`/branch` creates a branched conversation — resume the original with `claude -r <original-session-id>`.

### 8. Use `/btw` for Side Queries

Ask quick questions without interrupting the agent's current task:

```
/btw what's the hex for our primary cyan color?
```

### 9. Use `--bare` for Faster SDK Startup (Up to 10x)

For non-interactive/SDK usage, skip auto-loading CLAUDE.md, settings, and MCPs:

```bash
claude -p "summarize this codebase" \
    --output-format=stream-json \
    --verbose \
    --bare
```

Explicitly specify what to load via `--system-prompt`, `--mcp-config`, `--settings`.

### 10. Use `--add-dir` for Multi-Repo Work

When working across multiple repositories:

```bash
claude --add-dir /path/to/other-repo
```

Or add `"additionalDirectories"` to your team's `settings.json` to always load additional folders.

### 11. Use `--agent` for Custom Agents

Define custom agents in `.claude/agents/`, then run:

```bash
claude --agent=<agent-name>
```

Agents can have restricted tools, custom descriptions, and specific models — great for read-only agents, specialized review agents, or domain-specific tools.

### 12. Use `/voice` for Voice Input

Enable voice input for hands-free coding:

- Run `/voice` in CLI, then hold space bar to speak
- Press the voice button on Desktop
- Enable dictation in iOS settings

---

## Source

[15 Hidden & Under-Utilized Features in Claude Code — Boris Cherny (@bcherny), March 30, 2026](https://x.com/bcherny/status/2038454336355999749)
