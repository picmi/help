# Create and manage Values

Values let your organisation store information once and reuse it in supported parts of PICMI, such as questions, content
blocks and contract templates. Each Value has a name, a type and a value. The name is its key. You can add a description to explain its
purpose.

Values are managed by your organisation and do not change automatically. A Value must have a value, and its key must be
unique within your organisation.

## Who this is for

This article is for organisation and business users who manage reusable workflow information.

## Value types

Choose a type that matches the information you want to store:

| Type          | Use it for            |
|---------------|-----------------------|
| **Text**      | Words or other text   |
| **Number**    | A numeric value       |
| **Yes or no** | A true or false value |
| **Date**      | A calendar date       |

## Create a Value

::: instructions

1. Open **Setup** and select **Values**.
2. Select **Create value**.
3. Enter a unique **Name** for the Value.
4. Select a **Type**: **Text**, **Number**, **Yes or no** or **Date**.
5. Enter the required value. The field changes to match the selected type.
    - For **Date**, enter or select a date.
    - For **Yes or no**, set the **Value** switch to the required state.
6. Optionally, enter a **Description** to explain what the Value is for.
7. Select **Save**.

:::

## Find a Value

::: instructions

1. Open **Setup** > **Values**.
2. Search by key using **Search values**, or select **Type** to filter by Value type.
3. Use **More Filters** to refine the list.
4. Select :::icon view-column-outline::: **Customise Columns** to choose which details appear in the table.

:::

## See where a Value is used

::: instructions

1. Open **Setup** > **Values** and find the Value.
2. In **Usage**, select a usage indicator to expand the row. If the column is hidden, enable **Usage** in **Customise Columns**.
3. Review the linked questions, choices, content blocks and contract templates shown for that Value. Open a linked
   item to check the reference before editing it.

:::

When **Show all** and **Hide all** are available in the **Usage** column, they expand or collapse the rows on the
current page.

## Edit or archive a Value

::: instructions

1. Open **Setup** > **Values**.
2. Find the Value and select its edit icon.
3. Update **Name**, the value or **Description** as needed. **Type** is read-only when editing.
4. To archive the Value, turn on **Archived**.
5. Select **Save** to apply your changes.

:::

A Value used by an inline value cannot be archived. Check **Usage** before changing a Value because the change can
affect the content where it appears. To use a different type, create a new Value and update the inline values that
should use it.

## Use a Value in content

Select [**Inline value**](./inline-values.md) in a question, choice, content block or contract template. Choose
**Fixed value** to display the Value directly. You can also use a Value to make a comparison in a **Dynamic value**,
or use a numeric Value as an input to a **Calculated value**.

Values belong to an organisation. When you [copy a workflow](./copying-workflows.md) to another organisation using
**Add Workflow**, PICMI can copy missing Values and reconnect inline values to the corresponding Values in the
destination. Check the destination Values before using the new workflow.
