# Copy a workflow

Copy a workflow when you need a separate set of pages and rules based on existing setup. Check which library items
the copy uses before editing a question, content block or contract template.

## Choose how to copy

| Situation                                                                                          | What to use                                                                                                                                                                                                     |
|----------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Start from an existing workflow in your organisation                                               | From **Setup** > **Workflows**, select **Add Workflow** and choose the source workflow. The new workflow can share library items with the original.                                                             |
| Start from an available template or workflow in another organisation on the same PICMI environment | Select **Add Workflow** and select an available source. PICMI copies or reuses destination library items and reconnects supported references.                                                                   |
| Transfer between environments                                                                      | Where the workflow transfer controls are available, use **Download to file** in the source and drop the exported file in the destination workflow list. Recheck the destination's item references and settings. |

**Add from existing workflow** creates another workflow from a source PICMI can access. This is also called cloning.
Workflow transfer uses an exported copy. If you drop a workflow file back into an organisation that already has that
workflow, PICMI can update the
existing workflow. To make a separate copy in the same organisation, use **Add Workflow**.

## Check the copy

::: instructions

1. In the destination organisation, open **Setup** > **Workflows** and open the new workflow.
2. Inspect the pages, questions, content blocks, contract templates and progression rules. In the same organisation,
   check for shared library items before editing them. A change to a shared item can affect both workflows.
3. For a copy across organisations, open **Setup** > **Values** in the destination. For a server-side clone, PICMI
   reuses an existing destination Value with the same key and copies a referenced Value when that key is missing.
   A matching archived Value can be restored during the copy. A same-key Value with a different type blocks the
   copy. Check the matching Value's content before using the new workflow.
4. Select **Validate**, then check **Preview**. Resolve missing or unexpected references before assigning the workflow
   to a job or proposal.

:::

For copying only the document text, see [Duplicate a contract template](../article/duplicate-a-contract-template.md).
