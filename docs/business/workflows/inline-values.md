# Insert inline values

An inline value supplies part of the text in a question, choice, content block or contract template. Choose the type
based on what you want PICMI to display.

For a visual overview, see the [Inline values one-pager](../about-picmi/picmi-at-a-glance.md#inline-values).

| Type                 | Use it to                                                                                | Example                                                                         |
|----------------------|------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------|
| **Fixed value**      | Insert a value from one source, such as an organisation Value or an available job field. | Show the induction location stored in [Values](./values.md).                    |
| **Dynamic value**    | Compare a value and display one of two results.                                          | Show a reminder about parking when a **Parking available** Value is set to Yes. |
| **Calculated value** | Work out a number using available numeric fields and numbers you enter.                  | Multiply a **Daily induction hours** Value by 2 for a two-day induction.        |

A **Fixed value** uses the value of the selected source when PICMI prepares the content. If the source changes,
the result can change the next time PICMI prepares it.

## Where you can use inline values

| Where you are editing | Supported text                                      |
|-----------------------|-----------------------------------------------------|
| Question              | **Prompt** or **Hint prompt on a question**         |
| Choice                | **Option**, the displayed choice label              |
| Content block         | **Title** or **Additional details** where available |
| Contract template     | Document text                                       |

The available sources depend on what you are editing. For example, the contract editor can offer fields that
depend on a linked job or proposal. Create a reusable organisation Value in **Setup** > **Values** before you
try to select it in the editor.

## Open the inline value controls

::: instructions

1. Open **Setup** and select **Questions**, **Content blocks** or **Contract templates**. Open the item you want to
   edit. For a choice, open its question and edit the choice.
2. Place the cursor where you want the result to appear.
3. Select :::icon tag-outline::: **Inline value** in the editor toolbar.
4. In **Insert inline value**, select one of the following types.

:::

### Fixed value

::: instructions

1. Select **Fixed value**.
2. Under **Choose a value**, select the field or organisation Value to insert.
3. Select **Insert**. Check that the chip appears in the intended position, then save your changes.

:::

### Dynamic value

::: instructions

1. Select **Dynamic value**.
2. Under **Compare this value**, select the field or organisation Value to check.
3. Select a **Comparison** and enter or select the **To value**.
4. Under **Value type**, choose **Text**, **Number** or **Date** for the result.
5. Enter **When true** and **When false**. PICMI uses the first result when the comparison matches and the second
   when it does not.
6. Select **Insert** and save your changes.

:::

For the parking example, choose **Parking available**, compare it with Yes and choose **Text** for the result.
Enter the parking instructions under **When true** and the alternative arrival instructions under **When false**.

### Calculated value

::: instructions

1. Select **Calculated value**.
2. For each input, choose **Field Value** to select an available numeric field or Value, or choose **Number** to
   enter a number directly.
3. Between inputs, choose an **Operation** from **Add**, **Subtract**, **Multiply** and **Divide**. Select **Add value**
   if the calculation needs another input.
4. Select **Insert** and save your changes.

:::

For the two-day induction example, choose the **Daily induction hours** Value as the first input, choose **Multiply**,
and enter **2** as the second input.

## Check how the value will appear

::: instructions

1. In the Workflow Builder, select [**Validate**](./validating-workflows.md) to check the configuration. Open
   [**Preview**](./previewing-workflows.md) to review the surrounding wording.
2. For a contract template, select a linked job or proposal and choose
   [**Preview values**](../article/preview-and-edit-a-contract-template.md#preview-field-values).
3. Check that the expected text, number or date appears. For a dynamic value, check both outcomes where you have
   suitable preview data. If a source is missing, check that it is available in the selected workflow or contract
   context and has a value.

:::
