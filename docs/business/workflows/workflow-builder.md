# Workflow Builder overview

The Workflow Builder is where you create and maintain the participant journey for an application or onboarding workflow.
It brings together pages, workflow items, and reusable Library Items such as questions, Information, contract templates,
and Content Blocks.

![Workflow design hierarchy](../../img/workflow-design-hierarchy.png)

## Who this is for

This article is for organisation and business users who create or maintain workflows. Understand the business process
you want participants to complete before you begin.

## Open a workflow

::: instructions

1. Go to **Setup** > **Workflows**.
2. Locate the workflow row, click &vellip; (vertical dots) to open the menu.
3. Choose **Edit**, **Preview**, or **Review** mode.

:::

## Builder modes

| Mode        | Use it to                                                                                            |
|-------------|------------------------------------------------------------------------------------------------------|
| **Edit**    | Change the workflow structure, page and item placement, linked Library Items, and progression rules. |
| **Preview** | Check the participant experience on desktop, tablet, and mobile.                                     |
| **Review**  | Inspect the workflow structure and export its contents.                                              |

::: prompt
Use **Review** mode to check the workflow structure. To configure a progression rule with a **Review** outcome,
open [Progressions in Workflow Builder Edit mode](../about-picmi/understanding-progressions.md#configure-progression-rules).
:::

## Workflow structure and reusable content

The workflow controls where content appears. A Library Item controls the reusable content itself.

| Workflow part     | What it does                                                                |
|-------------------|-----------------------------------------------------------------------------|
| **Page**          | Groups related content and gives participants a clear stage in the journey. |
| **Workflow item** | Places a question, Information, contract, or Content Block on a page.       |
| **Library Item**  | Stores reusable content that can be linked to one or more workflows.        |

Workflow item types include **Question**, **Information**, **Contract**, **Page title**, **Heading**, **Image**,
**Video**, and **Data**. Questions, Information, contracts, and Content Blocks are reusable Library resources; the
workflow determines their placement and order.

## Work in the editor on a smaller screen

In **Edit** mode on narrower screens, the editor sections stack vertically. Use **Pages** and **Workflow items** above the editor
to jump between sections. When you edit an item, its editing panel opens below the workflow. Use **Preview** to check the participant layout
in desktop, tablet and mobile frames.

## Check linked opportunities

Review which jobs or proposals use the workflow before making structural changes. The editor header shows linked
opportunities and validation issues. For changes that need a separate workflow, see [Copy a workflow](./copying-workflows.md).

## Validation and issues

Use **Validate** after structural changes and before using the workflow on an opportunity. Validation identifies workflow problems and
shows where they occur. Open the affected page or workflow item to inspect the details, then follow the suggested
resolution.

Validation is separate from **Preview**: Preview checks the participant experience, while validation checks whether the
workflow contains issues that need attention.

## Related articles

- [Understanding workflows](../about-picmi/understanding-workflows.md)
- [Understanding workflow items](../about-picmi/understanding-workflow-items.md)
- [Create and organise workflow pages](./updating-workflows.md)
- [Add and reuse Library Items](./adding-library-items.md)
- [Preview a workflow](./previewing-workflows.md)
- [Review and export a workflow](./reviewing-workflow-contents.md)
- [Validate and troubleshoot workflow issues](./validating-workflows.md)
