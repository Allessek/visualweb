---
name: feedback-images-are-style-reference
description: "When the user sends images in chat, treat them as style/mood reference by default, not literal content to place as-is or side-by-side."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 57551550-8f2a-4452-8969-36a9c21e0949
  modified: 2026-10-07T16:27:25.447Z
---

When the user pastes one or more images into the conversation, do not default to placing them side-by-side (e.g. in a grid/row) on a page or document. Only arrange multiple sent images next to each other if the user explicitly says so.

**Why:** The user explained directly ("chci abys viděl jaký mam styl k tomuto webu a podle toho jednal") — images they send are usually meant to communicate a *style/aesthetic direction* for Claude to understand and apply broadly, not literal assets to drop in as-is. Treating them as direct placement instructions misreads the intent. This directly reinforces [[visualweb-framework]]'s existing rule that reference images are the primary way to anchor visual direction (compensating for lack of built-in visual taste) — the user is restating it after seeing it ignored in practice.

**How to apply:** When images arrive with no explicit placement instruction, ask (or infer from context) whether they're (a) a style/mood reference to inform broader design decisions, or (b) specific assets meant for a specific slot. Default toward (a) unless the user's wording clearly requests (b). Never auto-arrange multiple sent images side-by-side/in a grid unless told to. Surfaced on the Polovina kafe website project (Oct 2026) when 4 coffee stock photos were sent as style reference and got placed as literal e-shop grid images instead.
