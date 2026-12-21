# PICMI Help Content Instructions

These instructions apply to markdown content under `docs/`.

## Before Writing

- Read `guidelines.md` before creating or materially rewriting Help Centre pages.
- Inspect nearby pages in the same section to match terminology, level of detail, and link style.
- Search existing content before adding a new page so you do not duplicate an existing article.
- Decide the audience first: `business` pages are for organisations using PICMI; `jobseeker` pages are for people applying through PICMI.
- When creating FAQs from support prompts or AI explain-window questions, do not include customer names, email
  addresses, organisation names, exact dates, or other customer-specific details. Use the customer's wording as a
  bridge only, then explain the answer through PICMI concepts and link to the relevant solution pages.

## Where Content Belongs

- `docs/business/about-picmi/`: conceptual explanations and product model pages.
- `docs/business/article/`: task pages, operational how-to articles, and reference articles.
- `docs/business/guide/`: longer workflows or process guidance.
- `docs/business/workflows/`: workflow builder, reusable content, questions, documents, and validation.
- `docs/business/integrations/`: integration setup and integration-specific reference.
- `docs/jobseeker/article/`: jobseeker tasks, explanations, and troubleshooting.
- `docs/business/faqs.md` and `docs/jobseeker/faqs.md`: FAQ groups.
- Shared or generic pages can live directly under `docs/` when they are not audience-specific.

## Page Structure

- Use exactly one `#` H1 per page.
- Use `##` for major sections and `###` for subsections.
- Start with a short plain-language introduction when context is needed.
- Prefer concrete user actions over abstract product descriptions in task articles.
- Use tables for field lists, statuses, settings, and comparisons when scanning matters.
- Keep FAQ answers standalone. Do not assume the reader has visited another page first.
- For RAG discoverability, add as many focused FAQ variants as needed to cover the likely customer question shapes,
  including everyday business wording and the matching PICMI terms.

## PICMI Markdown Components

- Use `::: instructions` for step-by-step procedures.
- Use `::: explanation` for business or product concepts that need extra context.
- Use `::: prompt` for short supporting notes, warnings, or reminders.
- Use `::: faq Question text?` for FAQ entries.
- When a container includes another container, use four colons on the outer container:

```markdown
:::: instructions

## Example task

1. Go to **People**.
2. Click :::icon dots-vertical::: to open the menu.

::: prompt
This note supports the task.
:::
::::
```

- Avoid relying on the shortened nested syntax that omits the outer closing marker.

## Icons and UI Terms

- Use inline icons with `:::icon icon-name:::` or `:::icon icon-name Label:::`.
- Prefer icons already listed in `guidelines.md` or already used in nearby pages.
- The icon label is escaped as plain text by the plugin. Put markdown formatting outside the icon syntax when emphasis is needed.
- Bold visible UI labels, buttons, menus, tabs, and field names, for example **Save** or **People**.
- For row actions, use the established pattern: locate the row, click the vertical dots menu, then select the action.
- Prefer PICMI terms already used by nearby pages, such as opportunity, application, participant, organisation, workflow, proposal, and jobseeker.
- For the editor feature, use **Inline value** and the options **Fixed value**, **Dynamic value**, and
  **Calculated value**. Use **Values** for the **Setup** page that manages reusable organisation data. Keep
  implementation terminology in technical references.

## Instructions Style

- External help pages should normally use detailed steps, not compressed internal shorthand.
- Start procedures from a recognisable top-level area such as **People**, **Employment** > **Jobs**, **Services** > **Proposals**, or **Setup**.
- Use numbered steps for ordered actions. Start with a verb and describe one visible action per step.
- State the role, permission, or record state before a procedure when it affects whether the controls appear.
- Use **Setup** > **Workflows** for a navigation path. Use the same verified control label wherever a task is linked.
- End procedures with the result the reader can check. Explain differences by role or screen size only when they
  change how the reader completes the task.
- Use bullets under a step for options, fields, or explanations.
- Keep prompt blocks short, usually one to three sentences.
- Do not add screenshots unless specifically requested.

## Navigation

- New business pages that should appear in the sidebar must be added to `docs/.vitepress/sidebarBusiness.ts`.
- New jobseeker pages that should appear in the sidebar must be added to `docs/.vitepress/sidebarJobseeker.ts`.
- Only update `docs/.vitepress/nav.ts` for top-level audience or site navigation changes.
- Sidebar links should omit `.md` and start with `/`, for example `/business/workflows/questions`.

## Validation

- After the last content edit to a Markdown page that contains a table, run WebStorm's MCP `reformat_file` on that
  page. Use the configured WebStorm MCP connection and check the tool schema. In WebStorm 2026.2, pass the open
  project's root as `projectPath` and the document's project-relative path in the `files` array. Use the project's
  Markdown code style with **Format tables** enabled.
- If the MCP formatter is unavailable, align the pipes and column widths in the tables you changed. Preserve cell
  content, alignment markers, and surrounding Markdown.
- Review the formatting diff before running the build. Keep table whitespace changes and preserve unrelated
  prose, links, and PICMI Markdown containers.
- Run `yarn docs:build` after content, sidebar, component, plugin, or VitePress config changes when practical.
- If the build fails because of pre-existing unrelated content, report the failure and the relevant lines.
- Do not edit `docs/.vitepress/dist/` to fix build output. Fix the source markdown, component, plugin, or config instead.
