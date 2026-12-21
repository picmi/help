# Insert fields in a contract template

A field chip supplies a value from a job, proposal, organisation, application or other available source when PICMI
generates a contract. Use [**Inline value**](../workflows/inline-values.md) in the editor toolbar to insert a fixed, dynamic or
calculated value in the document.

## Read the Document fields pane

- **All fields** shows what you can insert, including fields already in the template. **Used in document** shows
  only fields that already appear in the document.
- Each row shows the field name. **Used once** or **Used 2 times**, for example, counts the chips for that field
  in this document. When a preview value is available, it appears under the name or usage count.
- **Values** groups the fixed [Values your organisation manages](../workflows/values.md). Other categories show
  fields from sources such as a job, proposal or organisation profile.
- Select **Refresh** to reload the available fields and refresh the organisation details and Values used in previews.
- Select :::icon close::: to close the pane. Use the help icons by **Document fields** and **Category** for
  guidance on field actions and filtering.

## Insert a field substitution

::: instructions

1. Open **Setup** > **Contract templates**, then [open the template for editing](./preview-and-edit-a-contract-template.md).
2. Place the cursor where you want the field to appear.
3. Select **Open document fields** and choose **All fields**.
4. Use **Search fields** or **Category** to find the field, then select **Insert** on its row.
5. Check the chip in the document. Select **Save** when you finish editing.

:::

Use **Insert again** from a field's actions menu in **Used in document** to place another occurrence at the cursor.
See [filter fields](./filter-fields-by-group-label-in-a-contract-template.md) or
[locate and remove fields](./navigate-inserted-fields-in-a-contract-template.md).

## Contract field reference

These fields are grouped by their source. The available fields depend on whether the contract is for employment or a
service proposal.

## How job information is used in a contract

Contract templates should contain the fixed wording that applies across jobs. Add a field substitution for information
that changes between jobs or people.

For example, a template can contain fixed wording such as “The employee will work in the role described below”,
followed by the **Description (Job)** substitution. The job description is then supplied by the job rather than typed
again into the contract template.

The job fields below are not added to a contract automatically. They appear in the generated contract only when the
matching substitution chip has been inserted into the template:

| Job information | Contract field             |
|-----------------|----------------------------|
| Job description | **Description (Job)**      |
| Work hours      | **Work Hours**             |
| Job Type Label  | **Opportunity Type Label** |

The contract field list uses **Opportunity Type Label** for the value that may be shown as **Job Type Label** in the job
details. If the template does not contain one of these chips, changing that job field will not add it to the contract.

Avoid entering the same variable information as fixed wording in the template. For example, do not write fixed work
hours in the contract and also insert **Work Hours** unless both statements are intended to agree. Avoid putting dates,
especially a year, in fixed template wording when the date should come from a job or application substitution.

Before sending an invite, review the job details and the contract template together to check that the fixed wording and
the inserted values are complete and do not duplicate or contradict each other.
Use [Preview and edit](preview-and-edit-a-contract-template)
to review the template and [Locate and remove fields](navigate-inserted-fields-in-a-contract-template) to find the chips already used in it.

### Information (Individual)

| **Field**        | **Description**                                 |
|------------------|-------------------------------------------------|
| Given Name       | The person's first names.                       |
| Family Name      | The person's family name.                       |
| Middle Name      | The person's middle name.                       |
| Nickname         | The person's nickname.                          |
| Preferred Name   | The person's preferred name.                    |
| Email            | The person's email address.                     |
| Email (Verified) | Whether the person's email address is verified. |
| Phone            | The person's phone number.                      |
| Phone (Verified) | Whether the person's phone number is verified.  |
| Height           | The person's height in metres.                  |
| Zone             | The person's time zone information.             |
| Locale           | The person's locale.                            |
| Nationality      | The person's nationality.                       |
| Profile          | The person's profile.                           |
| Picture          | The person's picture.                           |
| Website          | The person's website.                           |
| Signature        | The person's electronic signature text.         |

### Listing

These fields are available for employment contracts and describe the job or listing.

| **Field**                     | **Description**                                                           |
|-------------------------------|---------------------------------------------------------------------------|
| Title                         | The job title.                                                            |
| Description (Job)             | The main job description.                                                 |
| Date Posted (Listing)         | The date the listing was posted.                                          |
| Valid Through (Listing)       | The date the listing is valid through.                                    |
| Work Hours                    | The job's general work hours.                                             |
| Remuneration                  | The job's pay rate or remuneration.                                       |
| Street Address                | The job's street address.                                                 |
| Location (Additional Details) | Additional location details for the job.                                  |
| Start                         | The job start date.                                                       |
| End                           | The job end date.                                                         |
| Summary (Start & End)         | The job's summary of start and end dates or conditions.                   |
| Opportunity Type Label        | The opportunity type label.                                               |
| Incentive Compensation        | Incentive compensation details for the job.                               |
| Benefits                      | Benefits provided for the job.                                            |
| Special Commitments           | Special commitments for the job.                                          |
| Top up to hourly rate         | Whether the employee's earnings should be topped up to their hourly rate. |
| Weekly minimum earnings       | The minimum weekly earnings agreed for the employee.                      |

For Tātou, **Top up to hourly rate** and **Weekly minimum earnings** can use the job values or the person's [personal
overrides](creating-individual-employment-conditions.md#fields-that-can-be-overridden). A personal override takes
precedence over the job setting, and the job setting takes precedence over the [Tātou integration
setting](../integrations/tatou.md#configuration-settings). For more information, see [Job
settings](opportunity-create.md#job-settings).

Adding **End** requires an end date for every job whose workflow uses this template. See
[the missing contract field FAQ](../faqs.md#why-is-a-field-missing-from-a-contract) for an end date example and steps
to check affected jobs.

### Organisation (Sending)

These fields describe the organisation sending the contract.

| **Field**            | **Description**                                       |
|----------------------|-------------------------------------------------------|
| Name                 | The sending organisation's name.                      |
| Description          | The sending organisation's description.               |
| Email                | The sending organisation's email address.             |
| Email Verified       | Whether the sending organisation's email is verified. |
| Phone                | The sending organisation's phone number.              |
| Phone Verified       | Whether the sending organisation's phone is verified. |
| Zone Info            | The sending organisation's time zone information.     |
| Locale               | The sending organisation's locale.                    |
| Profile              | The sending organisation's profile.                   |
| Picture              | The sending organisation's picture.                   |
| Website              | The sending organisation's website.                   |
| Authorised Signature | The sending organisation's authorised signature.      |

### External Identifier

| **Field**           | **Description**                           |
|---------------------|-------------------------------------------|
| External Identifier | An external identifier provided by PICMI. |

### Organisation (Receiving)

These fields describe the organisation receiving the contract, where applicable.

| **Field**            | **Description**                                         |
|----------------------|---------------------------------------------------------|
| Name                 | The receiving organisation's name.                      |
| Description          | The receiving organisation's description.               |
| Email                | The receiving organisation's email address.             |
| Email Verified       | Whether the receiving organisation's email is verified. |
| Phone                | The receiving organisation's phone number.              |
| Phone Verified       | Whether the receiving organisation's phone is verified. |
| Zone Info            | The receiving organisation's time zone information.     |
| Locale               | The receiving organisation's locale.                    |
| Profile              | The receiving organisation's profile.                   |
| Picture              | The receiving organisation's picture.                   |
| Website              | The receiving organisation's website.                   |
| Authorised Signature | The receiving organisation's authorised signature.      |

:::: instructions

## Find a field chip

1. Use the field group chips at the top to move between sections
2. Use the search field to narrow the available chips
3. Click the chip once you have found the correct field

This helps when a section contains many available fields.
::::

:::: instructions

## Check selected chips in the list

1. Review the chips shown as selected in each field group
2. Click a chip in the list to clear its selection if needed

Clearing a chip from the list does not remove it from the contract text.

::: prompt
To remove a chip from the contract itself, click to the right of the chip in the text and delete it from there.
:::
::::
