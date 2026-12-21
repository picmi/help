# Preview and edit a contract template

Use the current template to edit the document, check its fields against a linked job or proposal, or review older
saved versions.

## Open a contract template

::: instructions

1. Go to **Setup** > **Contract templates**.
2. Find the template row and open the :::icon dots-vertical::: menu.
3. Select **Preview/edit**.
4. Check the template name and confirm that you are viewing **Current** before editing.
5. Edit the document or [insert an inline value](../workflows/inline-values.md) using the :::icon tag-outline::: control
   in the formatting toolbar. Select **Save** when your changes are ready.

:::

## Use the editor toolbar

- The classification badge describes the types of opportunities that use the template. **none** means no
  opportunity type is attached.
- :::icon history::: **Version history** opens the dated list of saved document versions.
- :::icon printer::: **Print** lets you [print the open version or save it as a PDF](./print-a-contract-template.md).
- **Save** saves the edited document as a new **Current** version. The button is available when the current
  document has unsaved changes and its fields are valid.
- :::icon school-outline::: **Tour guide** starts a walkthrough of the contract editor. Use the tour from
  **Current** after the editor loads.
- :::icon help-circle-outline::: **Help** shows a short explanation. Select **Learn more** to open this Help Centre
  article.

## Review or reuse a saved version

::: instructions

1. In the template header, select :::icon history::: **Version history**.
2. Choose a row by its date or version label. **Current** is the most recently saved document. Earlier entries
   appear below it in reverse date order with numbered **Version** labels.
3. Review the document in **Preview**. Earlier versions are read-only.
4. To reuse wording from an earlier version, copy the text you need, return to **Current**, and paste it into the
   document. Check the inserted fields, then select **Save** to create a new **Current** version.

:::

## Preview field values

::: instructions

1. Open **Preview linked listings** in the current template and select a listing. The picker can also appear as
   **Preview linked jobs** or **Preview linked proposals**, depending on how the template is used.
2. Under **Preview fields in document**, select **Preview values** to see what PICMI can resolve in the selected
   context. Select **Field names** to show the chip labels again.
3. To check one chip, open its arrow menu and select **Preview value** or **Show field name** where available.
   To check fields in a list, open **Document fields** and select **Used in document**. Select **Locate** or
   **Locate next** to jump to a field in the document.

:::

The preview uses available organisation and linked opportunity values. Application-specific information may
be unavailable until there is an application. Choosing a listing changes the preview context.

## Check for missing values

::: instructions

1. Select **Check for missing values**. PICMI opens **Check Document Fields** and starts with all linked
   listings, jobs or proposals.
2. To check specific opportunities, choose the **Selected** option under **Check scope**, select the opportunities,
   then select **Run check**.
3. Review the missing and checked counts. Use **Locate** beside a field to find its chip in the document.
   Select **Show passed** to see the fields that have values, where available.
4. If the field belongs in the document, use **Fix at source** where a link is available. If the field is extra,
   use **Locate** to find and remove the chip. Run the check again to verify the result.

:::

::: prompt
**No linked listings to check** can appear alongside **No missing fields found**. PICMI can still check shared
fields, such as sending organisation details and organisation Values. The missing count covers the fields
that were checked. To check listing fields, use a job or proposal linked to the template. Applicant-specific
values require an application.
:::

### Where Fix at source takes you

In the **Fix at source** column, select the source button, then choose **Open** or **Open in new tab**.

| Missing value                   | Source button | What opens                                                                         |
|---------------------------------|---------------|------------------------------------------------------------------------------------|
| A linked job field              | **Job**       | The linked job's edit panel in **Employment** > **Jobs**.                          |
| A linked service proposal field | **Proposal**  | The linked proposal's edit panel in **Services** > **Proposals**.                  |
| A sending organisation field    | **Profile**   | **Setup** > **Business profile** for the sending organisation.                     |
| A reusable organisation Value   | **Value**     | **Setup** > **Values**, with the linked Value selected when PICMI can identify it. |

If a row has no source button, use **Locate** to find the chip and check which value it uses. Applicant-specific
details, such as personal information and answers, need the relevant application.

- [Insert fields](./insert-fields-in-a-contract-template.md)
- [Locate and remove fields](./navigate-inserted-fields-in-a-contract-template.md)
