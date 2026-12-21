---
name: update-picmi-help
description: Update the PICMI Help Centre from v2 code, branch changes, or verified product behaviour. Use for revising task instructions, documenting a release, or checking shared guidance against the public use-picmi guides. Also covers creating a PICMI at a glance one-pager.
---

# Update PICMI Help

Read the Help Centre's [authoring rules](../../../.codex/instructions/help-content.md) and [writing guide](../../../guidelines.md)
before drafting. Keep this authoring skill in the Help Centre. The public API skill teaches agents to use PICMI.

For a PICMI at a glance explainer, follow [Create a one-pager](references/create-one-pager.md) from prompt approval
through image review and built-site verification.

1. Identify the audience, requested scope, and source revision. For branch work, use the comparison in
   [Review a v2 change set](references/review-v2-changes.md). Inspect existing edits, including staged and unstaged
   versions of pages within scope.
2. Find the existing procedure or concept page. Extend it when the reader's goal is the same. Create a new page when
   there is a distinct task or reusable concept, and link it from the sidebar and the relevant journey.
3. Verify each changed instruction. Read the main app for navigation, labels, controls, and responsive variants.
   Read the API for validation, permissions, persistence, and links. Read the API form client when the page describes
   what that client can render or do. Trace the complete path when it crosses these boundaries.
4. Write the task from a known starting point through the visible outcome. Put prerequisites before the steps,
   use bold for visible UI labels, and use the PICMI instruction and icon components. Preserve established headings
   or update incoming links when changing them. Explain behaviours that affect the user's decision at the relevant
   step.
5. Check shared workflow and access guidance in the public `use-picmi` entry point and its companion guides.
   Help Centre pages explain concepts and screen tasks. Agent guides explain how to find the equivalent resources,
   use advertised forms, and verify what the current session is allowed to do.
6. As the final editing pass on a Markdown page with a table, follow the WebStorm formatting step in the
   [authoring rules](../../../.codex/instructions/help-content.md#validation). Review the diff for claim accuracy,
   links, terminology and scope. Run `git diff --check` and `yarn docs:build` from the Help Centre. The build
   regenerates the search index from source pages. Report any steps verified only from source or blocked in the
   available environment.
