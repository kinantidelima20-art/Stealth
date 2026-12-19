# GLOSSARY

Domain vocabulary for Stealth. Terms here name seams and modules; use them in
code, tests, and reviews instead of generic names like "handler" or "service".

## Reply Generation

The lifecycle of one assistant response in the Agent chat: a user message is
accepted, a streaming assistant message is created with a pickup lease, a
queued worker streams provider tokens into the stream log and the database,
and the run ends in a terminal state (`done`, `error`, or `cancelled`). Owned
by the `services/agent` module; the HTTP handlers, the queue job, and the
orphan-recovery tick are thin callers of it.

## Stream Log

Append-only event log for one streaming reply (Redis list in production,
in-process memory under the sync queue). The lease, staleness rule, and
terminal-state payloads live with the Reply Generation module, not with the
callers.
