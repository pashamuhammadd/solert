# Solert — Grant Proposal

## Summary

Solert is an AI-powered Telegram assistant that gives Solana wallet holders real-time,
plain-language intelligence about their on-chain activity — replacing raw transaction
notifications with contextualized alerts, spam-token detection, and daily activity summaries.

## Problem

Solana's transaction volume and token velocity (including frequent spam-token airdrops) make raw
wallet notifications noisy and low-signal. Existing tools notify; they don't explain. Users are
left to manually cross-reference block explorers to understand what actually happened and whether
it matters.

## Proposed Solution

A Telegram-native assistant that:

1. Monitors user-registered Solana wallets for SOL and SPL token activity in real time (via
   Helius RPC).
2. Resolves token metadata and applies spam/suspicious-token heuristics before surfacing an
   alert.
3. Uses an LLM (OpenAI or Claude) to generate a short, accurate, natural-language summary of what
   happened.
4. Delivers the result instantly to Telegram, plus a daily digest of aggregate wallet activity.

## Why this is agentic-engineering-relevant

Solert's AI layer is not decorative — the summarization and spam-classification steps are the
product's core value proposition, not a UI wrapper around a database. The system also
demonstrates practical agentic patterns worth documenting for the grant program: provider-agnostic
model integration (`packages/ai` supports both OpenAI and Claude behind one interface),
structured event-to-summary pipelines, and a monorepo architecture designed to let AI-driven
features (spam detection, whale tracking, smart-money signals) be added incrementally without
re-architecting the system.

## Current Status

**Phase 1 (Project Foundation)** — complete as of this document's `progress-log.md` entry.
Monorepo scaffolding, documentation, and tooling are in place; no business logic is implemented
yet. See [`milestones.md`](./milestones.md) for the phased delivery plan and
[`progress-log.md`](./progress-log.md) for a running log of work completed.

## Team

Solo founder/engineer build, using an agentic engineering workflow (Claude-assisted
architecture, scaffolding, and implementation) — itself a relevant data point for a grant program
evaluating agentic engineering practices.

## Ask

_To be completed once grant program requirements (funding amount, use of funds, timeline) are
finalized._
