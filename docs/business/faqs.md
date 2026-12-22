# Frequently Asked Questions (FAQs)

<button @click="toggleExpandAll">{{ expandAll ? 'Collapse All' : 'Expand All' }}</button>

## General Questions

::: faq Why don't the Invoices report and People page show the same number of accepted applications?

The **Invoices** report counts employment applications that had a first-time transition into **Accepted** during the
selected invoice period, using the organisation's time zone. It then checks the application's complete acceptance
history to decide whether it is billable. An application accepted again after being reissued is included in that
period's accepted total, but is non-billable if it has more than one genuine acceptance.

The **People** page filters applications by their current status, and its **Last Status Changed** filter finds when
that status was most recently applied. These may not be billable that we see in invoices. For example, an application accepted during the month may now have another status, while an application that
is currently **Accepted** may have been accepted before the month. So filtering People for **Accepted** and a month
is often unlikely to match the Invoices report. The invoice report's billable calculation is based on acceptance history,
not the current status shown in People.

See [how the Invoices report selects applications and calculates billable totals](article/invoices.md#understand-the-summary-cards),
[search for people and their applications using status and date filters](article/searching-for-people.md), and
[how search filters work](article/search.md).
:::

::: faq What is PICMI?
PICMI is an opportunity and engagement platform. It helps organisations manage opportunities, intake, applications,
placements, and ongoing participation across employment and services contexts.

Opportunities can include jobs, service engagements, programme participation, and workforce allocations.
:::

::: faq How does the straight-through hiring process work?
PICMI supports straight-through engagement decisions. When a participant meets the predefined criteria for an
opportunity, PICMI can progress them directly to the relevant agreement stage (for example, employment or service
agreement).
:::

::: faq What should I do if I can't log into my account?
If you're having trouble logging in, first make sure you're using the correct email. If you've forgotten your password,
click the "Forgot Password" link on the login page to reset it.
:::

::: faq Who do I contact for technical support?
For technical issues, please reach out to our support team via
the <a href="https://www.picmi.io/contact-us" target="_blank">Contact Us</a> or send an email
to <a href="mailto:help@picmi.com" target="_blank">help@picmi.io</a>
:::

::: faq How do I force a refresh my view?
When there are times when you really want to ensure that everything is up-to-date, you have two options: use PICMI's *
*hard refresh**, **update old information** or the browser's **disable cache**.
See [refresh data](article/update-old-information.md)
:::

:::faq How can I write better emails to help us help you faster?
See our [guide on writing emails to help us diagnose the issue](../how-write-emails.md)
:::

## Users

::: faq Can a business user also apply for opportunities using the same email address?

No. PICMI treats an account as either an **organisation/business user** or an **individual/participant user**. The same
email address cannot normally be used to create a separate participant account if it already belongs to a business user.

If an invitation is sent to an email address that PICMI identifies as a business user, it may show an error such as:

`Cannot change user type to 'individual'. No worker found for user`

This means PICMI found an existing business account for that email address and could not use it as an individual
applicant. It does not necessarily mean the person is deliberately inviting themselves.

Choose the option that matches the situation:

* **The person is a genuine applicant:** invite an email address that is not already associated with their business
  account. If the organisation’s email system supports sub-aliases, an alias that delivers to the same inbox can be used
  as a separate PICMI participant account.

* **You are testing the applicant
  experience:** [create a provisional user](article/provisional-user.md#add-a-single-user) and use the access details to
  test the application. This avoids reusing a business user account.

* **The person has no suitable email address:** use a [provisional user](article/provisional-user.md). After creation,
  provide the applicant with the access details where applicable.

For the standard process, see [Sending invites](article/opportunity-send-invite.md).
:::

::: faq What’s the difference between a user with an email and one with provisional access?
A provisional user is temporary and only valid for one application. They receive both a key and a code from the
business, unlike regular users who sign in with an email and password or email and code.
:::

::: faq Can I turn someone with an email login into a provisional user?
Yes, if someone forgets their email password, using a provisional user allows them to continue using PICMI for a single
application.
:::

::: faq Can the jobseeker/worker switch a provisional user to an email-based login?
Yes. Once a provisional user enters a valid, deliverable email address on their profile, they can use email-based
access and receive PICMI emails. This gives them full access and communication across multiple applications.
See [using email-based access for provisional users](article/provisional-user.md#after-creating-provisional-users).
:::

::: faq What happens to a provisional user's applications when they switch to email-based access?
The existing person and their applications remain associated with the same account. The person does not need to be
created again, and their previous application history is not lost.
:::

::: faq Can the business still see the provisional user's old access details after conversion?
Not necessarily. After the person switches to email-based access, the old provisional access details may no longer be
shown as the person's current access information. If you need to retain those details for your records, note them
before the conversion.
:::

::: faq Can I make an email question optional in a workflow?
No. A regular **Email** question is always required in the question or workflow settings. The email
address used for a participant's email-based account is different: it is required for email-based access. But the email
can be changed in the profile.
:::

## Emails

::: faq What is an email sub-alias?
A sub-alias email is a version of an email address that includes an extra part before the "@" symbol. It’s also called
an "email alias", "plus address", or "tagged email". An email with a sub-alias arrives in the **same email inbox**.

Here are some example of sub-alias email for `hone.smith@example.com`

* `hone.smith+08-2024@example.com`
* `hone.smith+jobseeker@example.com`
* `hone.smith+employer@example.com`
* `hone.smith+picmi-job@example.com`
  :::

::: faq What if someone has no email?
PICMI can provide access with a provisional user.
see [invites](article/opportunity-send-invite.md#opportunity-send-invite)
:::

:::: faq I can't find emails from PICMI, what to do?
Rarely is the email NOT delivered, but it isn't always to your inbox because we send emails from a service provider
rather than from a person. See [finding emails](../email-not-found)

::: prompt
[Provisional users](article/provisional-user.md) do not receive emails!
:::
::::

::: faq Do applicants receive a signed contract in their confirmation email?
No, applicants do not receive a signed contract in their confirmation email. They are already
in PICMI and can download the contract.
:::

## Invites

:::: faq How can I see who has received an invite?
Go to **People** and filter the applications by the relevant **Job** and **Invited** status. The **Invited** status
shows people who have been invited but have not started the application. People who have started are shown as **In
Progress** instead.

This is an application status, not a read receipt for the email. If an email could not be delivered, PICMI reports a
delivery failure;
see [what to do when the invite has delivery status notification failure](#what-can-i-do-when-the-invite-has-delivery-status-notification-failure).
If the jobseeker cannot find the email, ask them to check their Junk folder; see [what to do when the person does not
receive an invite email](#what-should-do-when-the-person-i-have-invited-doesnt-receive-an-email).
You can also use **Customise Columns** in **People** to show the **Status Message**, which may include a known delivery
error. See [view status message](article/status-message.md#view-status-message) for the steps.

See [searching for people and their application](article/searching-for-people.md) and
[application statuses](about-picmi/applications.md#application-status).
::::

::: faq What subject line should a jobseeker look for in a PICMI invite email?
Job invitations have a subject like `[business name] has a job waiting for you at PICMI!`. Ask the jobseeker to search
their email for `PICMI` or `waiting`. The email is usually sent from `hello@picmi.io`. If they still cannot find it,
see [finding emails](../email-not-found).
:::

:::: faq If I send the same invite more than once, will the person get more than one contract to sign?
No. Sending an invite again for the same person and job reuses the existing application, so it does not create a
second application or contract. If the application is still **Invited**, PICMI sends the invitation notification
again. If the person has already started or progressed the application, PICMI keeps the existing status and does not
send a new invitation.

If the contract or agreement terms need to be reviewed again,
use [Reissue](about-picmi/applications.md#reopen-and-reissue)
intentionally. Reissue is different from sending the same invite again and can return the application to the
participant-facing agreement process.

See [sending invites](article/opportunity-send-invite.md#service-proposal-invites-how-name-and-email-are-interpreted)
for the existing-application rules.
::::

::: faq Why did Check Configuration appear when I tried to send invites?
PICMI checks the opportunity before sending invites so people are not invited into an application that cannot later
produce a contract or send required integration data. Fix any failed rows, then send the invite again.

See [Check Configuration and field validation](article/checking-application-configuration).
:::

:::: faq How do I cancel a job invite for people?
Change their application status with the [Cancel action](article/changing-application-status).

::: prompt
Need to learn about [application statuses](about-picmi/applications.md#application-status)?
:::
::::

:::: faq Can I send one invitation that lets someone choose between two jobs?
Not at the moment. Each invitation creates an application for a specific job or role. That application is linked to
the job's available positions, so PICMI can track how many people you are recruiting for each role.

For now, you can either:

* invite the person to both jobs and ask them to choose one. When they have chosen, [cancel the duplicate
  application](article/changing-application-status); or
* ask which job they prefer first, then invite them to that job.

This means the person cannot choose between jobs within a single invitation. PICMI is aware that this would be a more
straightforward process and is considering ways to support it while keeping recruitment numbers accurate.
::::

:::: faq Can I invite a jobseeker to a job if they already have an invite to a job?
If the jobseeker has already accepted the invite to a job, you cannot invite them again as they have already accepted
the application. see [application statuses](about-picmi/applications.md#application-status)

To remedy this:

* You can only invite them to a new job that they have not already accepted

::: prompt
Once a jobseeker accepts an application, that invite is no longer available for changes.
:::
::::

:::: faq I invited a jobseeker to two jobs, but one job is now closed. What should I do next?
You need to change the status of the application from _invited_ to _cancelled_.
see [application statuses](about-picmi/applications.md#application-status)

To remedy this:

* Add a [status message](article/status-message) when updating the application: "Job closed"
* [Update](article/changing-application-status) the application status accordingly

::: prompt
Once a job is closed, it's important to clearly mark the status to prevent confusion.
see [job statuses](article/opportunity-status)
:::
::::

:::: faq What can I do when the invite bounced as no such user?
No email address found usually is because there is a typo in the email address.

To remedy this:

* Try and confirm where the email address error has occurred—often it is just one character added incorrectly
* Cancel the application with a status message: "No such email"
* [Invite](article/opportunity-send-invite#send-invites) using the correct email address

::: prompt
An application cannot be moved to another email address—this is helpful to detect ongoing errors
:::
::::

:::: faq What can I do when the invite has delivery status notification failure?
There are various errors that may be reported:

* `Requested mail action aborted, mailbox not found`
* `Unknown mail server`
* `The email account that you tried to reach does not exist`
* `Recipient not found`
* `Account or domain may not exist, they may be blacklisted`
* `The recipient's inbox is out of storage space`

To remedy this:

* Try and confirm where the email address error has occurred—these errors are usually after the '@' part of the email
* Cancel the application with a status message: "Error in email address"
* [Invite](article/opportunity-send-invite#send-invites) using the correct email address

::: prompt
An application cannot be moved to another email address—this is helpful to detect ongoing errors
:::
::::

:::: faq What should do when the person I have invited doesn't receive an email?
The main problem is that emails do get filtered in JUNK folders and are hard to find. Sending them again won't help the
person
find their email. We don't recommend to cancel and then reissue as it does not help.
The person can still access the application by signing in with the same email address you used for the invite. They can
request a one-time code or reset and save a new password, then select the application from their list to continue. See
[sign-in instructions](../jobseeker/article/sign-in.md#if-you-cannot-find-your-invite-email)
and [finding emails](../email-not-found)
for instructions.

::: prompt
[Bounced emails are NOT delivered](#what-can-i-do-when-the-invite-has-delivery-status-notification-failure) but are
notified and should be cancelled
:::
::::

:::: faq I cancelled an invite and tried to send it again, but PICMI says the person application is already completed.
What should I do?
An invite creates an application for that person against the job. Cancelling the invite changes the application status,
but it does not remove the application. Because the application still exists, sending another invite to the same person
for the same job is not the right action.

Use **Reopen** if the application should be returned to the previous status. However, if the person only needs a new
email or link, the better action is to send a **shared status message** on the existing application. This sends a
notification with a link back into PICMI and keeps the application history clear.

::: prompt
Cancelling will not solve a missing email or missing link problem. See
[status messages](article/status-message.md) and
[what to do when a person does not receive an invite email](#what-should-do-when-the-person-i-have-invited-doesnt-receive-an-email).
:::
::::

::: faq Are there restrictions on emails that can be used when sending invites?
PICMI puts no restrictions on the email addresses used
:::

::: faq The individual emailed back after an invitation explaining, how did they get the email address?
The person invited can email you back because the `reply-to` in the email itself is set to the email address of your
organisation
:::

:::: faq The individual emailed back after an invitation explaining, can I hold the position? What should I do?
Given you want to keep them, [change a status message](article/status-message#change-status-message-on-application) to
their application so that you can track it.

::: prompt
You are unable to reserve a position for a specific application. If there is a restriction on positions, then if all
positions are filled, add one to the maximum in [opportunity controls](article/opportunity-controls).
Alternatively, reduce the number
by one until the person is ready to apply.
:::
::::

## Applications

::: faq Can a business see an applicant's answers or uploaded documents before the application is accepted?
Generally, no. Before acceptance, a business can see which questions the applicant has answered, but cannot see the
answer details or uploaded files. The exception is an answer with a **Review** rule set in
[Progressions](about-picmi/understanding-progressions.md); the applicant has consented to that answer being available
for review. At acceptance, the applicant explicitly consents to their answers being available to the business. After
acceptance, view answers and files in **People** > the application > **Contract and details**. See
[Contract and personal details](article/contract-and-personal-details.md).
:::

::: faq Where can a business view an accepted applicant's answers and uploaded files?
Go to **People**, open the application row's menu, and select **Contract and details**. Answers are under **Personal
Details** and uploaded documents are under **Personal Files**. These details are available after the applicant accepts.
Before acceptance, the business sees question progress but not answer details or files, except for an answer with a
**Review** rule in [Progressions](about-picmi/understanding-progressions.md), which the applicant has consented to share
for review. See [Contract and personal details](article/contract-and-personal-details.md).
:::

::: faq How do I view and manage applications?
Once you've posted a job, you can manage applications by navigating to the <b>People</b> page. Here, you'll be able to
review peoples' applications.
:::

::: faq I can't find an application that I'm sure exists, what happened?
It is likely that the [search filter](article/search.md) has the wrong status included. Change
your [search criteria in People](article/searching-for-people.md)
:::

:::faq What should I do if a person reports that they don't have the correct pay rate? (and have personal overrides)
First check the <b>Personal Overrides</b> in the <b>People</b> page to confirm that the rate is correct. If it is:

1. Instruct the person to use Update Contract above the contract in the application workflow.
2. If there is still a problem, instruct them to
   use [update to the latest information](../jobseeker/article/update-old-information.md) instructions in the Help
   Centre.
3. If the person still has issues, contact PICMI.
   :::

:::: faq What should I do if a person reports they can't complete an application?
Check the <b>application status</b> in the <b>People</b> page and then determine if the person is (and confirm that they
also see this):

1. not able to **apply** because of the sign in problems (see [user account](about-picmi/understanding-users.md))
2. not able to **apply** (or **proceed to accept**) because [opportunity controls](article/opportunity-controls)
3. **in progress** and has not completed all the fields in the application
   (see [check job configuration](article/checking-application-configuration))
4. **in progress** and the contract page reports an error (also
   see [check job configuration](article/checking-application-configuration))
5. in **offered** status but is unable to proceed to accept, instruct them to
   use [update to the latest information](../jobseeker/article/update-old-information.md) instructions in the Help
   Centre.
6. in **offered** status and has typed "I agree" and there is an error "Whoops, something went wrong"
    1. Check Completion Status
    2. Complete the checks above (job configuration and intake availability) to ensure the job is still available
    3. Still a problem? Instruct them to
       use [update to the latest information](../jobseeker/article/update-old-information.md) instructions in the Help
       Centre.
    4. If the person still has issues, contact PICMI.

::: prompt
When contacting PICMI, see our [guide on writing emails to help us diagnose the issue](../how-write-emails.md)
:::
::::

::: faq Why does a person see “Whoops, something has gone wrong” after accepting an offer?
If a person sees this message while PICMI is processing their contract, check the job's configuration as well as their
application. In **People**, find the person and use [Customise Columns](article/customise-columns.md) to show the
application check and job configuration check columns. Open any reported error to see what needs attention.

For example, the job's **End date** may be empty even though the contract requires it through a
[field substitution](article/insert-fields-in-a-contract-template.md). Add the required value to the job, then
[check its configuration](article/checking-application-configuration.md). If the error remains, follow the general
troubleshooting steps in the FAQ **What should I do if a person reports they can't complete an application?** below.
:::

:::: faq What should I do when an individual applying reports they cannot sign and can only Cancel/Refresh?

This usually happens when the job has **no intake availability** (capacity reached or intake closed). You can
see this as a business user or as an individual applying.

* As a business user, check the [opportunity controls](article/opportunity-controls)
* As a jobseeker, they can see positions available on the top-left of the workflow or in the list view

::: prompt
Adjust intake capacity settings based on the number of people you expect
:::
::::

:::: faq There is 'No Intake Availability', what should I do?
Job seekers can only proceed when the job's **Status** is **open** or **started**. Once the job's **End Date** has
passed, the job is **closed** and job seekers cannot proceed, even if **Available Capacity** shows places left.
Intake settings control availability separately.

::: instructions
1. In **Employment** > **Jobs**, find the job and check that its **Status** is **open** or **started**.
2. If the job shows **closed**, open its menu and select **Edit** > **Details** > **Start and End Dates**. Check the
   job's dates. If the **End Date** has passed and the job is continuing, extend the **End Date** and select **Save**.
   Return to **Jobs** and confirm the **Status** is **open** or **started** before continuing with the intake checks.
   [Update opportunity dates](article/opportunity-status.md#update-opportunity-dates)
3. In the job's **Edit** menu, open [**Intake & Invites Only**](article/opportunity-controls.md#change-intake-invites-only).
   **Intake Closed** pauses intake even when there are places left. If it is on and you want to reopen intake,
   switch it off and select **Save**.
4. Check **Intake Start Date** and **Intake End Date** separately. These dates control when intake is available.
5. If intake is open and [**Remaining**](article/opportunity-controls.md#view-intake-settings) shows no places left,
   increase the **Capacity Limit** if you want to make more places available. Select **Save** and check **Remaining** again.
:::
::::

:::: faq Someone can't complete (In Progress) because there are 'No Positions Left', what should I do?
This happens when the job has no intake availability.

1. Either, increase the number of positions or (probably) cancel the application.
2. For both, the person should be informed via a status message.
    * When updating positions, [add a status message](article/status-message.md) to explain the change and have the
      person complete the application
      process (note: the email will contain a link back into PICMI)
    * When cancelling, [add a status message](article/status-message.md) to explain why.

:::prompt
Once the person has completed the application process, they will be able to proceed to accept, agreed and the
application with be in Accepted status.
:::
::::

:::: faq What should I do if a person reports a different status to your view?
One of the two of you does not have the latest version and to ensure you have the latest information.

* As a business user you can follow ensuring you [have the latest information](article/update-old-information)
* The jobseeker also has similar strategies
  of [update to the latest information](../jobseeker/article/update-old-information.md) you can instruct them on

::: prompt
You should not change the status of the application to refresh your view.
:::
::::

::: faq Why is the jobseeker being asked to complete the application again?
Applications in PICMI are organisation-specific. A jobseeker’s previous application, answers, or accepted contracts from
another organisation are not carried over.

If a jobseeker applies to your organisation—even if they have worked with you under a different entity or previously
completed an application elsewhere—they will go through the application process again. This is expected system behaviour
and ensures each application is handled independently.

Within your organisation, if the jobseeker submits subsequent applications or an application is reissued, their answers
will persist and be available without needing to be re-entered.
:::

::: faq What should I do if a person reports 'This contract still needs information from your application'?
One of the fields in the contract cannot be completed. The jobseeker will see a RED area where it is broken. However, as
a business fix using the steps in [Check Configuration and field validation](article/checking-application-configuration)
:::

::: faq Jobseeker (or business user) reports the error 'Business cannot apply for a job', what to do?
See [Error: Business user cannot apply for a job](article/business-user-cannot-apply-for-job.md)
:::

:::: faq How do I update a staff member’s pay rate if their application was accepted with the wrong rate?
To correct the pay rate, you’ll need to update the pay rate in the appropriate place and then **Reissue** the
application.

There are two possible scenarios:

1. Individual staff need a different pay rate

Update their pay rate using **Personalised Conditions**.

2. The job was set up with the wrong pay rate

Update the job pay rate so all future applicants receive the correct rate as well.

After updating the pay rate in the correct location, you can then Reissue the application with a status message, and the
staff member will need to accept it again for the updated rate to take effect.

::: prompt

* [Personalise the job conditions](article/creating-individual-employment-conditions.md) (Pay rate)
* [Edit job pay rate](./article/opportunity-create.md#updating-job-fields)
* [Reissue the application](article/changing-application-status.md)
  and [add a status message](article/status-message.md) that pay rates have been changed and for them review (eg Please
  review new pay rates and accept)

:::
::::

:::: faq I have a person who I terminated their contract who said they were unavailable to work, but now they are
available and wish to work. Should I reissue their contract or reopen it?
If you want to maintain the original contract then **reopen** back to accepted
(and [add a status message](article/status-message.md) of the reason).
If some details need to be updated then **reissue** back to in-progress and request the changes as part of the status
message.

::: prompt

* [How to change a status](article/changing-application-status)
* [What changes can be made?](about-picmi/applications#business-actions)
  :::
  ::::

:::: faq I have accepted an applicant but now realise they aren’t suitable. How can I stop them from working or
reapplying?
If you need to prevent an applicant from continuing or reapplying, you have two options:

* **Terminate** the application – use this when the applicant is not suitable.
* **Complete** the application – use this when you simply want to close it without progressing further.

Both options lock the application so the person cannot apply for the job again.

You can also add a message when changing the status to explain your decision. This will be included in the email to the
applicant, as well as stored against the application for later reference.

::: prompt

* [How to change a status](article/changing-application-status)
* [What changes can be made?](about-picmi/applications#business-actions)
* [What is a status message?](article/status-message)
  :::
  ::::

:::: faq Someone applied again after I cancelled their application. How did they do this?
PICMI identifies an applicant's account by their email address. If someone applies using a different email address,
PICMI treats it as a separate account and application. The new application may therefore go through the opportunity's
usual workflow.

To restrict applications to people you have invited, turn on **Invites only** in the opportunity's intake settings.
When cancelling an application, you can also add a status message to explain the decision. Choose whether the message
is internal for your records or visible to the applicant.

::: prompt

* [Configure intake and Invites only](article/opportunity-controls.md#change-intake--invites-only)
* [Change an application status](article/changing-application-status.md)
* [Add a status message](article/status-message.md)
  :::
  ::::

:::: faq I have accepted an applicant on a job but now realise they need to be on another job?
Applications cannot be **transferred** from one job to another. If the person should be working on a different job, you
will need to cancel the current application and invite them again to the correct job.

Steps

1. **Cancel** the current application and **include a status message** explaining the situation.
   For example:
   > You have been accepted on the incorrect job. We are cancelling this application and will send you a new invite.
2. **Invite** the person to the correct job. You may also want to [add a status message](article/status-message.md).
   > Your previously entered information will still be available — please review, complete, and accept the new
   application.

When they open the new application, previously entered information will already be available for review.

::: prompt

* [How to change a status](article/changing-application-status)
* [What changes can be made?](about-picmi/applications#business-actions)
* [What is a status message?](article/status-message)
  :::

::: explanation **Note:** If this happened due to a genuine mistake, you can contact PICMI support to request either a
credit or that
the cancelled application is not charged.
:::

::::

:::: faq I have a person who has accepted but will require changes to be made, what do I do?
Some details need to be updated then **reissue** back to in-progress and request the changes as part of the status
message. At the point of reissue the person will also receive a notification with a link back to the application.

This happens often because people don't always have all the information at hand and find ways to get to agree. They just
about always let you know and this is easily sorted later on.

::: prompt

* [How to change a status](article/changing-application-status)
* [What changes can be made?](about-picmi/applications#business-actions)
  :::
  ::::

:::: faq Why can't businesses directly update contract answers or employee details?

Contract answers and provided information are intentionally designed so they cannot be changed by one party after
submission. This protects the integrity of the employment record and ensures PICMI retains an accurate record of the
information originally provided by the employee.

If information needs to be updated, the business cannot edit it directly. Instead, the application must be reissued
so the employee can review and update their own details. While businesses may already know some of this information, it
is important that the employee provides and confirms it themselves.

::: prompt
[Reissue the application](article/changing-application-status.md)
and [add a status message](article/status-message.md) providing update instructions
:::

::::

:::: faq Why is a field missing from a contract?
When information is missing from a contract, check whether the template includes the matching field substitution and
whether PICMI has a value for it. Depending on the field, that value can come from the job, organisation, workflow
answers, or personal overrides.

### Example: A missing end date

The template uses the **End** field to insert the date. PICMI takes the date from the person's personal override when
one is set, or from the job's **End date** otherwise.

::: instructions
1. In **People**, find the employee's application and open its vertical dots menu. Select **Contract and details**,
   then open the **Contract** tab to check whether the agreement shows an end date.
2. From the same application menu, select [**Personalise job conditions**](article/creating-individual-employment-conditions.md#change-personal-conditions)
   and check **Job ends on**. If there is no personal override, check the job's **End date** in **Employment** > **Jobs**.
   If the date needs to change for an individual who has already accepted, see
   [how to change dates on an accepted application](#how-can-i-change-the-dates-of-a-job-on-an-accepted-application).
3. In **Setup** > **Contract templates**, find the template used by the job's workflow and open **Preview/edit**. Choose
   **Document fields** > **Used in document** to see which fields are present. If **End** is missing, choose **All fields** on the current
   version, click where the date belongs, insert **End** from the **Listing** group and click **Save**.
   See [how to insert fields](article/insert-fields-in-a-contract-template.md#insert-a-field-substitution).
4. Adding **End** makes an end date required for every job whose workflow uses the template. Use the
   [**Workflows** column](article/search-contract-templates.md#customise-the-columns) in **Contracts** to see which
   workflows use it. Review the jobs that use those workflows, [set any missing job end dates](article/opportunity-status.md#update-opportunity-dates)
   and run [**Check Configuration**](article/checking-application-configuration.md#run-check-configuration) on each job.
5. After saving the template, go back to **People**. If the application is **Accepted**, select
   [**Reissue**](article/changing-application-status.md) from its vertical dots menu. Ask the employee to check the
   end date in the updated contract and accept it again.
:::
::::

::::: faq How can I change the dates of a job on an accepted application?
This is change to the terms and the application must be reissued, the dates of the job changed in personal overrides and
then re-agreed.

:::: explanation
:::: explanation

### Steps

1. [Reissue the application](article/changing-application-status.md)
   and [add a status message](article/status-message.md) that dates have been changed and for them review (eg Please
   review new dates)
2. [Personalise the job conditions](article/creating-individual-employment-conditions.md) (as needed)
    * Job starts on
    * Job ends on

::: prompt
The person on the application will be notified so ensure the date changes are done immediately
:::
::::

For a fixed-term extension, see [how to extend fixed-term employment agreements in PICMI](#how-can-i-extend-fixed-term-employment-agreements-in-picmi).
:::::

::::: faq I want to send out an application and am still negotiating pay rates (e.g., salary), what to do?
PICMI allows sending invites for the person to start the application, but the person should not agree to the application
until you both agree on the terms. Once you've both agreed on the rate, and if it differs from the rate specified for
the job, add the new rate into the personal overrides. The person can then proceed to accept.

Why start the application? The application provides more understanding to the person including the terms in the
contract. Some people want to see the contract as much as negotiating their rates.

:::: explanation

### Steps

1. Set up the job and invite the person.
2. The person can fill in the application but should not agree.
3. Complete your negotiations with the person.
4. Add personal overrides to the application for individual employment conditions.
5. Let the person know to review the updated rates on the job, then proceed to agree.

::: prompt
If they agree, follow the same process after a reissue.
:::
::::
:::::

::::: faq The photos need to be improved, what to do?
It happens that photo aren't good enough and/or poorly cropped. There
is [information here for jobseekers](../jobseeker/article/adding-a-photo.md#adding-a-new-photo) that they need to follow
after you reissue the application for them to make updates to their photos.

:::: explanation

### Steps

1. Find the [application](article/opportunity-controls.md)
2. **Reissue** with [status message](article/status-message.md#add-new-status-message):
   <br> Use this message and add more if needed (copy and paste)

```
Please improve your photos. For further information use the help where photos are added or visit: https://help.picmi.io/jobseeker/article/adding-a-photo.html
``` 

3. Wait for the person to update and accept application

::: prompt
There is no charge for this process [see billing](about-picmi/billing.md)
:::
::::
:::::

::: faq How can I change the date format when exporting application details?
Change the [default date format](article/export.md#set-as-default-date-format-for-all-dates) to apply to all dates
:::

::: faq I have reissued and no email was received?
Check that they person is not a [provisional user](article/provisional-user.md), otherwise look
in [email not found](../email-not-found.md)
:::

::: faq Can I Reissue for a provisional user?
Yes, you can Reissue for a provisional user. You will need to be in contact with them and
perhaps [provide access details](article/provisional-user.md#after-creating-provisional-users).

You should [confirm that the access details](article/provisional-user.md#after-creating-provisional-users) are not
expired, and update the expiry in **People** if needed.

Other than access details and no emails sent until the person enters a deliverable email address on their profile, they
are identical to a normal user.
:::

::: faq A jobseeker/worker wants their employment agreement (contract) sent to them by email
It is not recommended that an employer downloads the employment agreement (contract) from PICMI and then emails to
the person. Instead, the employer should get the person to download the employment agreement (contract) from PICMI by
following the instructions
in [How do I get access to my employment agreement (contract) and job details](../jobseeker/faqs.md#how-do-i-get-access-to-my-employment-agreement-contract-and-job-details)
FAQ.
:::

:::: faq The person needs a new link, how can I resend an email?

Do **not** cancel and reissue the invite just to send another email, as this will not solve the problem.
Instead, [add a status message](article/status-message.md) on the application around the conditions of why you are
sending the email. The email itself will be sent with a new link that opens the application.

::: prompt
A person will only need a new link after 30 days.
:::
::::

## Notifications

::: faq Why am I receiving multiple notifications saying there is no intake availability?
PICMI is designed to notify you immediately when an intake availability check is performed, ensuring that you’re kept up
to date in
real time. However, if multiple checks are performed in quick succession—such as when retries are made—you might receive
multiple notifications in a short period.

### Why doesn’t PICMI bundle these notifications?

We prioritise immediate updates to ensure you have the most accurate information as soon as possible. While bundling
notifications could reduce duplicates, it introduces a delay, and many customers value the immediacy of real-time
updates.

Additionally, determining the best bundling period is challenging because preferences vary. Some users may prefer
updates every 10 minutes, while others might prefer hourly or daily summaries. Since we can only set a single time
period for all customers, we’ve opted to keep notifications immediate to suit the majority.

### Does this issue affect everyone?

No, most users don’t experience multiple notifications because retries are usually less frequent. This tends to happen
only in a few cases where repeated intake availability checks occur in quick succession.

### What can be done to improve this?

We’re always open to feedback and considering improvements. If you feel bundling notifications would be helpful, let us
know what time period would work best for you:

* 10 minutes for quick updates.
* 1 hour for moderate consolidation.
* End of day for a single summary.

Your input can help us refine our approach and better meet your needs.

If you have further questions or suggestions, please reach out to our support team via
the <a href="https://www.picmi.io/contact-us" target="_blank">Contact Us</a> or send an email
to <a href="mailto:help@picmi.com" target="_blank">help@picmi.io</a>.
:::

## Jobs/roles

::: faq Where do Job Type Label and Work Hours appear in a contract?
They appear in a generated contract only when the contract template includes the matching substitution fields.

In the contract field list, these are named **Opportunity Type Label** and **Work Hours**. **Job Type Label** in the job
details corresponds to **Opportunity Type Label** in the contract field list. The job description is available as
**Description (Job)**.

If the template does not contain one of these chips, the value is not added to the contract automatically. Check the
template in [Insert fields](article/insert-fields-in-a-contract-template) and
use [Locate and remove fields](article/navigate-inserted-fields-in-a-contract-template)
to see which fields are already used.

Keep fixed contract wording for information that applies across jobs, and use substitutions for information that
changes. Do not repeat variable information as fixed wording in the template, because the two versions can be duplicated
or contradict each other. In particular, avoid fixed dates or years when the date should come from the job or
application.
:::

::: faq What is the process when someone changes their role and their contract needs to be updated?
When someone changes roles, the next steps depend on whether it’s a **new role** or just a **contract amendment**.

- If the person is moving into a **new role**, this typically requires setting up a **new job** in PICMI.
    - First, **complete their current job**, including an **internal status message** to explain the transition.
    - Then, **invite them to the new job** (which may already exist or need to be created).

- If it’s a **minor change** (e.g. updated pay or hours but the role remains the same), you can **reissue the contract
  using a personal override**. In this case, a new job is not needed.

You do **not** need to terminate the person’s contract. The update is handled by completing the current application and
issuing a new one, or by using overrides to amend the existing contract.

If you're unsure which actions are available at different application stages, refer
to [Applications](about-picmi/applications.md).

You can also review [Changing a person’s role](guide/jobs/changing-a-role.md) for detailed guidance on when to create a
new
job, workflow, or contract.

If you need further help, please provide:

- The person involved
- The current job
- The changes you're planning

We’re happy to advise based on your specific situation.
:::

::: faq I want to remove a position/role (job) from the active list, what should I do?
Ensure that the job status is **closed** and that the **closed filter** is not selected.

See [Job Status](./article/opportunity-status.md)
:::

::: faq I want to close a job, what should I do?
Update the **end date** of the job to a date prior to today.

See [update job dates](./article/opportunity-status.md#update-job-dates) in job status
:::

## Intake, capacity models, and invites only

::: faq What happens if the capacity limit is blank?
If the capacity limit is blank, intake is generally treated as unlimited.

This means there is no fixed number of placements or allocations to fill.
:::

::: faq What happens if the capacity limit is zero?
A capacity limit of zero means the intake has zero configured capacity.

No placements or allocations are available.
:::

::: faq What is the difference between Fixed Capacity and Active Allocation?
The main difference is how completed or inactive engagements are treated.

| Scenario                              | Fixed Capacity | Active Allocation      |
|---------------------------------------|----------------|------------------------|
| Person is offered                     | Counts         | Counts                 |
| Person accepts                        | Counts         | Counts                 |
| Person completes/finishes engagement  | Still counts   | Usually does not count |
| Availability reopens after completion | No             | Yes                    |

Use Fixed Capacity when you care about total placements or engagements.

Use Active Allocation when you care about currently active participation.
:::

::: faq Does an invited person consume intake capacity?
Usually, no.

An invitation does not normally consume capacity. It only gives someone access or asks them to apply.

Capacity is usually consumed later, when the person is offered or accepted.
:::

::: faq Does an in-progress application consume intake capacity?
Usually, no.

An in-progress application means the person has started but has not yet been offered or accepted.
:::

::: faq Does an offer consume intake capacity?
Yes.

An offer normally reserves capacity so the organisation does not over-allocate beyond the capacity limit.
:::

::: faq Does an accepted person consume intake capacity?
Yes.

An accepted person has committed to the opportunity and counts against capacity.
:::

::: faq Does a completed person consume intake capacity?
It depends on the capacity model.

For **Fixed Capacity**, yes. Completed people count because the quota is based on total placements or engagements.

For **Active Allocation**, usually no. Completed people have finished and no longer occupy current active allocation.
:::

::: faq Can I change the capacity limit later?
Yes, but it generally cannot be reduced below already committed placements.

For example, if there are already 8 counted applications, reducing the limit to 5 creates more committed people than
available places.
:::

::: faq Can I increase the capacity limit later?
Yes.

Increasing the capacity limit can reopen availability.

Example:

```
Current capacity limit: 10
Counted applications: 10
Remaining: 0
```

If you increase the capacity limit to 15:

```
New capacity limit: 15
Counted applications: 10
Remaining: 5
```

:::

::: faq Can I use Invites Only with unlimited intake?
Yes.

Invites only and capacity model are separate controls.

You can have:

```
Capacity Model: Unlimited
Invites only: Yes
```

This means only invited people can apply, with no fixed cap on accepted people.
:::

::: faq Is Invites Only the same as a capacity limit?
No.

Invites only controls **who can apply**.

Capacity controls **how many people can be accepted or allocated**.
:::

::: faq Which capacity model should I use for a fixed seasonal intake?
Use **Fixed Capacity**.

Example:

```
Capacity Model: Fixed Capacity
Capacity Limit: Total number required
```

:::

::: faq Which capacity model should I use for ongoing recruitment or service delivery?
Use **Active Allocation** if you are maintaining a target active headcount or active participant/service level.

Use **Unlimited** if there is no target or cap and you want intake to remain open.
:::

::: faq How do I temporarily close intake?
Set **Intake Closed** to true.

```
Intake Closed: true
```

:::

::: faq Can intake have start and end dates?
Yes.

Intake Start Date and Intake End Date describe the period the intake applies to.

For example:

```
Intake Start Date: 1 June
Intake End Date: 31 August
```

This can be used for seasonal recruitment, service periods, or programme windows.
:::

## Jobs and applications

::: faq I closed and/or archived a job, so why can people still apply?
Archiving a job does not automatically stop applications that are already **In Progress**. Change those applications to **Stop Application** and add a shared [status message](article/status-message) to explain the change. The participant is notified when the status changes. You can change the status and add a message for multiple applications at once using [Bulk Status Change](article/bulk-status-change).

Archived jobs are hidden from the **Job** filter in **Employment** > **People**. Restore the job if you need to find its applications there, then search for the applications and update their status. See [Archiving and restoring opportunities and applications](article/archiving-and-restoring) for more about what archiving does.
:::

## Duplicating workflows

:::: faq Will editing a question in a workflow copied from another organisation or orchard affect the original?
Workflows can share questions, content blocks, contract templates and Values within the same PICMI organisation.
Sharing is limited to that organisation, even if you have access to more than one.

When you copy a workflow from one organisation to another, the receiving organisation gets its own copies of the
questions, content blocks and contract templates. Any edits
you make in the receiving organisation apply only within that organisation.

Before changing a copied question's wording or answer choices, check whether other workflows in that organisation use it.

::: instructions

1. In the organisation you copied the workflow into, go to **Setup** > **Workflows**.
2. Find the copied workflow, click :::icon dots-vertical::: to open its menu, then select **Edit** mode.
3. Select the question you want to change.
4. In the **Inspector**, check **Used in other workflows**. Any workflow listed there uses the same question.

:::

To change a shared question for just the copied workflow, [create a separate question](workflows/questions.md#create-a-question)
and replace the linked question in that workflow.
::::

## Workflow progressions

::: faq Why can't I add a progression rule to a question?
Progression rules can only be added to **Single select** questions, with up to one rule for each answer choice. If the
question is another type, it will not be available when you add a progression rule. If it is Single select, check
whether each answer choice already has a rule.

See [Progressions in workflows](about-picmi/understanding-progressions.md) for more information.
:::

::: faq I have a Yes/No (Accept) question that needs a progression rule. What should I do?
**Accept** questions are not available when you add a progression rule because rules can only be added to **Single
select** questions. Create a new **Single select** question with **Yes** and **No** as its choices. You can use the same
question wording. Then replace the **Accept** question with the new question in each affected workflow. Once the new
question is in a workflow, you can add up to one progression rule for each choice in that workflow.

See [Create and manage reusable questions](workflows/questions.md) for question types and how to add questions to a
workflow, and [Progressions in workflows](about-picmi/understanding-progressions.md) for adding progression rules.
:::

:::: faq How can I require an answer to a question to be reviewed?
Add a **Review** progression rule to the question. When a participant selects the configured answer, they must request
a review before progressing.

Progression rules are applied inside a workflow. If the same question is used in multiple workflows, add the same
progression rule separately to each workflow. See [Progressions in workflows](about-picmi/understanding-progressions.md)
for more about progression outcomes and reviews.

The question must be a **Single select** question. See [Create and manage reusable questions](workflows/questions.md)
for more about question types and reusable questions.

::: instructions

1. Go to **Setup** > **Workflows** and open the relevant workflow in **Edit** mode.
2. Select **Progressions**.
3. Select **Add progression rule**.
4. Choose the question and the answer that should require review.
5. Set the outcome to **Review**.
6. Add an optional participant message explaining why the answer needs review.
7. Save the rule.
8. Repeat these steps in each workflow where the rule should apply.

:::

If the question is on the first page of the workflow, the progression check is guidance rather than an enforced
requirement. Move the question to a later page if requesting a review must be mandatory.
::::

::: faq What does “Review Consent Required. The applicant has not yet requested a review.” mean?
This message means a progression rule requires a review, but the applicant has not yet asked the business to review
their application. The rule may have been triggered by an answer, but the applicant's request for review is a separate
step. The message does not mean the application is complete or that the review has already been requested.

Open the application and check its progression details to identify the answer that triggered the review. The applicant
can request review from their application when they are ready. Until then, the consent-required message remains.

See [Progressions in workflows](about-picmi/understanding-progressions.md) for how progression reviews work.
:::

::: faq Do all questions need to be answered before requesting review?
No. A jobseeker can request review after answering one question that triggers review, even if other questions with
progression rules are unanswered. Unanswered questions are not treated as completed or reviewed.
:::

::: faq Is completing the first page mandatory?
No. Jobseekers can request review without completing the first page. First-page progression checks provide guidance and
are not enforced.
:::

::: faq Why does PICMI recommend completing the first page first?
Completing all questions on the first page gives the business a fuller picture of the application when it reviews it.
This is guidance to help the review, not a condition for requesting one.
:::

::: faq What should a business do if jobseekers repeatedly request reviews too early?
Add clear instructions to the workflow explaining why jobseekers should complete more questions before requesting
review. If this remains a business problem, contact PICMI with the workflow details and the number of people affected.
PICMI can investigate and consider possible solutions.
:::

::: faq Why does an application still show as In Progress after a Business Declined progression review?
A **Business Declined** progression review records the outcome of that review; it does not automatically change the
application's overall status. The application can remain **In Progress** while it is still active. If the business
wants to end the application, it must [cancel it](article/changing-application-status).

See [Understanding Progressions](about-picmi/understanding-progressions#progression-outcomes) for how progression
outcomes differ from application statuses.
:::


## Changing Jobs, Roles, Contracts, and Applications

::: faq Can I send invites for a new role while people are still working in their current role?
Yes. If the new role is set up as a separate **job** in PICMI, you can send the invites before the current work has
finished.

In PICMI, the current job and the new job are independent. Each job has its own application, workflow, and employment
agreement, so it is fine for the invite to be sent while the person is still active in another job.

See [Sending Invites](article/opportunity-send-invite.md) and
[Changing a person's role/job in PICMI](guide/jobs/changing-a-role.md).
:::

::: faq Can a worker have an application for a new job before their current job is completed?
Yes. A person can have more than one application in PICMI when each application is for a different job.

For example, someone may currently be working in one seasonal job and be invited to apply for a different seasonal job
that starts later. PICMI keeps those applications separate because each one belongs to a different job.

See [Understanding applications](about-picmi/applications.md) and
[Understanding employment jobs](about-picmi/employment-job-elements.md).
:::

::: faq Do current and new roles need separate jobs when they use different workflows or contracts?
Yes. If the current role and new role use different workflows or different employment agreement templates, set them up
as separate jobs.

A PICMI job is linked to one workflow, and that workflow contains the contract template used for the application. If the
new role needs a different workflow or contract, the clean setup is a new job with its own workflow and contract.

See [Understanding workflows](about-picmi/understanding-workflows.md) and
[Changing a person's role/job in PICMI](guide/jobs/changing-a-role.md).
:::

::: faq Can two jobs overlap in PICMI?
Yes. PICMI does not require one job to be completed before a person can be invited to another job.

The important point is that each role or work period that needs its own agreement should be represented by its own job.
The applications can overlap in time, or one can start shortly after the other.

See [Understanding applications](about-picmi/applications.md).
:::

::: faq Does PICMI have roles, or should I think in terms of jobs?
PICMI mainly works in terms of **jobs**, **applications**, **workflows**, and **contracts**. Your business may describe
something as a role, position, crew, department, or work type. In PICMI, that business role is usually represented by a
job connected to a workflow and contract.

If the business role changes enough that the person needs a different agreement, create or duplicate a job and invite
the person to that new job.

See [Understanding jobs, roles, contracts, and applications](guide/understanding-picmi-vs-you.md).
:::

::: faq Can the same person apply to the same job twice?
No. A job can only have one application per person.

If the person needs a new application because they are moving to a different role, using a different contract, or
starting a new work period, create or duplicate a separate job and invite them to that job.

See [Sending Invites](article/opportunity-send-invite.md) and
[Changing a person's role/job in PICMI](guide/jobs/changing-a-role.md).
:::

::: faq Do I need to create a new workflow or contract for every role change?
Not always. Create a new workflow or contract only when the new job needs different application steps or different
agreement wording.

If the new role can use an existing workflow and contract template, reuse them. If only one person's pay or conditions
are different within the same job, use personal conditions instead of creating a new workflow or contract.

See [Changing a person's role/job in PICMI](guide/jobs/changing-a-role.md) and
[Add individual employment conditions](article/creating-individual-employment-conditions.md).
:::

::: faq If someone changes roles, what does PICMI need to know?
Whether it's a **different job** (new application) or the **same job** with different pay or conditions (reissue
agreement).
:::

::: faq Why does a new job require a new application?
Because PICMI treats each **job as a separate employment arrangement**.  
When a worker accepts a job, PICMI generates an **employment agreement** based on that job's conditions.  
If the job changes, a **new application and new agreement** are required.
:::

::: faq What does contract mean in PICMI?
In everyday language, people often say **"contract"** when they mean the type of work or arrangement.

In **PICMI**, a **contract** specifically refers to the **employment agreement document** generated when a worker
accepts an application.

So:

| Everyday Meaning           | PICMI Meaning                            |
|----------------------------|------------------------------------------|
| Contract = job arrangement | Contract = employment agreement document |

:::

::: faq Can anyone have multiple applications?
Yes.

A **person can have multiple applications over time**, each linked to a specific job and employment agreement.

Example:

| Worker | Job    | Dates   |
|--------|--------|---------|
| Maria  | Picker | Jan–Feb |
| Maria  | Packer | Feb–Apr |
| Maria  | Grader | May–Jun |

:::

::: faq What if someone just gets a pay rise?
If the worker is still doing the **same job**, you usually **do not need a new application**.

Instead:

1. Update the **job conditions** (for everyone), or **personal conditions** (for one worker).
2. **Reissue the employment agreement**.

### What if someone moves teams but does the same job?

If the **job itself hasn't changed**, you can normally **reissue the agreement** rather than creating a new application

### What if different workers doing the same job are paid differently?

Use **personal conditions** to override the **job conditions** for a specific worker.

Example:

| Worker | Job    | Pay    |
|--------|--------|--------|
| John   | Packer | $24 hr |
| Sarah  | Packer | $26 hr |

The job rate stays **$24/hr**, but Sarah's **personal conditions override it**.
:::

::: faq How do I decide whether to create a new application or reissue the agreement?

| Situation                                | What to do                                  |
|------------------------------------------|---------------------------------------------|
| Worker changes to a different job        | Create a **new application**                |
| Worker stays in same job but pay changes | **Update conditions and reissue agreement** |
| Pay changes for everyone doing that job  | **Update job conditions**                   |
| Pay changes for one worker only          | **Update personal conditions**              |

:::

::: faq How can I extend fixed-term employment agreements in PICMI?
You can vary the existing agreements by reissuing the applications, or issue new agreements for the extra work period.
For a group of employees, a separate job makes it easier to see who has accepted an extension, especially when people
respond at different times.

**Vary the existing agreements**

1. Contact the employees you want to extend before reissuing. Explain why you are proposing the extension, give them
   the proposed end date, and tell them when to expect the updated agreement. Keep a written record of who received
   the proposal and what you communicated.
2. If the extension applies to everyone on a job, [update the job's end date](article/opportunity-status.md#update-opportunity-dates)
   in **Employment** > **Jobs**. For selected employees, keep the job's current end date and update each selected
   application in step 4.
3. In **People**, select only the **Accepted** applications for employees you are offering the extension to. Use
   [**Bulk Status Change**](article/bulk-status-change.md) to reissue multiple applications with a shared status message
   explaining the proposed extension and asking employees to review it.
4. For each application that needs an individual end date, including any with an existing end date override, open the
   application's :::icon dots-vertical::: menu and select
   [**Personalise job conditions**](article/creating-individual-employment-conditions.md#change-personal-conditions) and
   set **Job ends on** to the new date, then select **Save**. Bulk reissue applies the status change and message.
   Enter individual end dates one application at a time. Reissuing notifies employees, so update the dates immediately
   afterwards and work in small batches if needed. Check that the revised terms show the intended end date and
   the reason for the fixed term. Each employee must accept the revised terms.

Reissuing an accepted agreement carries no additional PICMI fee. Following up on the original applications may take
more staff time than tracking acceptances on a separate job, especially when some employees decline or have yet to
respond. Keep a tracker in your HR records so you can follow up before the current agreements expire. Use these
PICMI records to reconcile responses:

- Check **Status History** for the reissue and any subsequent acceptance.
- Review [status messages](article/status-message.md) for what you communicated and any follow-up you recorded.
- After acceptance, open [**Contract and details**](article/contract-and-personal-details.md#view-application-details)
  and check the **Contract** tab to confirm the agreed end date.

Record each employee's outcome as accepted, declined or awaiting a response. Avoid cancelling an existing application
to record that an employee declined the extension or has yet to respond.

**Issue new agreements for the extra work period**

1. In **Employment** > **Jobs**, open the existing job's :::icon dots-vertical::: menu and select **Duplicate Job**.
   Update the new job's name and dates, and check that its agreement wording reflects the extra work period.
2. On the new job, choose **Send Invite**. Copy the employees' email addresses into the
   [bulk invite import](article/opportunity-send-invite.md#send-bulk-invites-from-a-spreadsheet-application) and include
   a message explaining the proposed extension.
3. Track responses against the new job and follow up before the current agreements expire. The
   [standard PICMI contract fee](about-picmi/billing.md#per-contract-fee) applies to each new agreement accepted.

See [whether you need a variation or a new agreement](#do-i-need-a-variation-or-a-new-agreement-to-extend-a-fixed-term-contract)
for the New Zealand employment requirements that apply to either option.
:::

::: faq Do I need a variation or a new agreement to extend a fixed-term contract?
In New Zealand, you can agree a written variation to the existing employment agreement or offer a new fixed-term
agreement. Get each employee's written agreement before the current term expires. Under section 66 of the Employment
Relations Act 2000, you need a genuine reason based on reasonable grounds for the fixed term. Explain the reason and
when or how employment will end before the employee agrees, and record both in the variation or new agreement.
See [Employment New Zealand's guidance on extending fixed-term agreements](https://www.employment.govt.nz/starting-employment/types-of-worker/permanent-or-fixed-term#extending-a-fixed-term-agreement).

PICMI used AI to help prepare this summary of section 66. For advice on your circumstances, check the wording and
process with an employment lawyer or qualified HR adviser. PICMI provides product guidance and accepts no
responsibility for reliance on this summary as employment advice.

See [how to extend fixed-term employment agreements in PICMI](#how-can-i-extend-fixed-term-employment-agreements-in-picmi)
for the steps to reissue existing agreements or send new ones.
:::

::: faq What if I'm unsure whether to create new application or reissue?
If you're unsure which process to follow, contact **PICMI support** with:

- Person's name
- Current job
- What you want to change
- Whether the change affects **one person or the whole job**

We can guide you on the correct process.
:::

::: faq Why can't I invite a worker back to the same job?
Because their **application to that job is already complete**.  
PICMI prevents duplicate applications for the same job.

If the worker is returning for a new work period, create a **new job for the new date range**, then invite them to that job. You can duplicate the existing job to reuse its setup.

See [inviting returning workers to a new job](guide/understanding-picmi-vs-you.md#how-to-start-a-new-work-period) and [sending invites](article/opportunity-send-invite.md).
:::

::: faq Why can't I send a contract to a returning worker when PICMI says they are already completed?
The worker's application for that job is already **Completed**. PICMI allows only one application per person for each job, so you cannot send another application and contract for that same job.

For a new work period, create a new job with the new dates and invite the worker to it. You can duplicate the previous job to reuse its setup. PICMI will create a new application and agreement for the new job.

See [inviting returning workers to a new job](guide/understanding-picmi-vs-you.md#how-to-start-a-new-work-period) and [sending invites](article/opportunity-send-invite.md).
:::

::: faq The role is the same. Why do I need a new job?
Even if the **activity is the same**, PICMI tracks employment by **job period**.

Each season or date range is treated as a **separate job** so agreements and reporting remain accurate.
:::

::: faq What is the easiest way to create the new job?
Use the **Duplicate Job** feature.

This copies:

- job conditions
- agreement templates
- settings

You only need to update the **dates and job name**.
:::

::: faq Do I need new agreements for returning workers?
Yes.

When a worker accepts a **new job application**, PICMI generates a **new employment agreement** for that work period.
:::

::: faq Should I include dates in job names?
Yes, this is recommended.

Adding dates or seasons helps distinguish jobs and avoid confusion.

Example:

- Packer – 2024 Season
- Packer – 2025 Season
  :::

::: faq Can a worker have multiple applications?
Yes.

Workers commonly have **multiple applications over time**, especially for seasonal work.

Example:

| Worker | Job           | Dates   |
|--------|---------------|---------|
| John   | Packer – 2024 | Jan–Mar |
| John   | Packer – 2025 | Jan–Mar |

Each application represents a **separate employment period**.
:::

## Integrations

::: faq Why do some integration fields fail Check Configuration?
Fields fail when an enabled integration needs the value but PICMI cannot
find a valid source for it. Check that the workflow has the required questions or information fields, then
check the integration mapping points to those fields.

See [Check Configuration](article/checking-application-configuration).
:::

::: faq How can I setup a new integration?
PICMI currently has over a dozen integrations available. At this stage, please reach out to our support team via
the <a href="https://www.picmi.io/contact-us" target="_blank">Contact Us</a> or send an email
to <a href="mailto:help@picmi.com" target="_blank">help@picmi.io</a>.
:::

::: faq How can I update an existing record in an integration system?
PICMI does not update existing employee fields in an integration.
see [integration rules](integrations/integration-events#general-integration-rules)
:::

::: faq How can I make an integration automatic?
An integration sync setting can be turned ON per job
see [integration rules](integrations/integration-events#setup-automatic-create-employee-sending-of-data-on-accepted-application)
:::

::: faq How can I can I turn off an automatic integration?
An integration sync setting can be turned OFF per job. Use the same process but select **OFF** at **Add new setting**
step
see [integration rules](integrations/integration-events##setup-automatic-create-employee-sending-of-data-on-accepted-application)
:::

::: faq How can I create a record if the person is already Completed?
You will need to do this in three steps on each person record:

1. [Reopen](about-picmi/applications.md#business-actions)
2. [Create Employee](integrations/integration-events.md#create-employee-manually-send-data-per-employee)
3. [Complete](about-picmi/applications.md#business-actions)
   :::

::: faq How can I bulk upload?

### For API integrations

Bulk uploading is performing it two ways. First, at application accepted the record can be automatically sent. If this
setting is not turned on, at any point later, each application can be sent to the system and created if it doesn't
exist.
see [send data per application](integrations/integration-events.md#create-employee-manually-send-data-per-employee)

### For CSV Report integrations (downloads)

CSV reports can be generated at any time, but only **Accepted** applications are included automatically. Completed and
Terminated applications need to be reopened and returned to **Accepted** before downloading, then changed back to their
original status after the download is confirmed.
:::

::: faq How can I download for a CSV import into another system?
Accepted records can be download as a [report](integrations/download-reports.md) from
the [CSV integrations](integrations/integrations#available-integrations) type
:::

::: faq How can I include a completed or terminated application in a CSV report?
CSV reports include **Accepted** applications only. To include an application that is **Completed** or **Terminated**:

1. **Reopen** the application.
2. Return it to **Accepted**, if needed.
3. Download the CSV report and confirm it was created successfully.
4. Change the application back to **Completed** or **Terminated**.

**Reopen** is an internal status change. It does not invalidate the existing agreement or require the participant to
sign
again. Use **Reissue** only when information or agreement terms need to be reviewed or accepted again.

See [Download reports](integrations/download-reports.md#export-a-completed-or-terminated-application).
::

::: faq Why did my payroll integration bank account format change to include dashes?
Some payroll CSV integrations can be configured to export bank account numbers with dashes or as digits only. Where the
setting is available, check the integration configuration before downloading the report.

For MYOB IMS, bank account dashes are controlled by the **Convert Bank Account To Simple Characters** setting. When this
setting is **False**, PICMI exports the bank account with dashes. When it is **True**, PICMI exports digits only.

See [MYOB IMS bank account FAQs](integrations/myob-ims.md#why-do-bank-account-numbers-in-my-myob-ims-csv-have-dashes).
:::

::: faq Why is the leading zero missing from a bank account in my payroll CSV or upload spreadsheet?
This is usually caused by the spreadsheet program treating the bank account as a number after the CSV is opened or
edited. Compare the raw PICMI download with the edited upload file, and import the bank account column as text if you
need to edit the CSV.

This can happen with any CSV payroll integration that includes bank account numbers. If the raw PICMI CSV is correct but
the spreadsheet version is missing the leading zero, the change happened after download.

See [How to open and edit CSV files without changing bank account numbers](article/open-edit-csv-without-changing-identifiers),
[CSV report troubleshooting](integrations/download-reports.md#how-can-i-open-my-csv-without-changing-the-dates) and
[MYOB IMS bank account troubleshooting](integrations/myob-ims.md#why-is-the-first-zero-missing-from-a-bank-account-number-after-i-open-the-csv).
:::

::: faq Why has PICMI changed a three-digit bank account suffix to two digits?
PICMI uses the standard New Zealand payroll format with a two-digit bank suffix. If a bank displays a three-digit
suffix, enter the last two digits only.

See [Bank Account Numbers (NZ)](guide/bank-account.md).
:::

::: faq Does PICMI check that a bank account number is correct?
PICMI checks that a bank account number follows the expected format, but it cannot confirm that the account
belongs to the person or verify every digit against their bank. An account number with a mistyped digit may still pass
the format check. Ask the person to confirm their details against their bank records before arranging payment.

PICMI uses a two-digit suffix for New Zealand bank accounts. See [Bank Account Numbers (NZ)](guide/bank-account.md).
:::

::: faq Why is KiwiSaver employer contribution exporting as 3% instead of 3.5%?
Check the employer subsidy setting on the relevant integration configuration. From 1 April 2026, 3.5% is the standard
employer contribution rate, while 3% is only used where it is allowed and explicitly selected.

See [Employer KiwiSaver Subsidy Rates](guide/kiwisaver-subsidy-rates.md).
:::

::: faq How can I download data from an API integration?
Use [export details](article/export.md) to create your own CSV set of records
:::

## Integration Events

::: faq Why was a new employee record not created?
The system detected that the employee already exists in the integration by matching their mapped External ID. To prevent
duplicate records, it did not create a new entry.
:::

::: faq I thought Staff IDs were randomly generated. How can they match an existing employee?
External IDs are unique to each employee and are used to identify them in the system. While they are randomly generated
when an employee is first created, they remain consistent for that individual to ensure proper record-keeping.
:::

::: faq What happens if an existing employee’s details have changed?
Currently, if the system detects an existing External ID, it does not update the employee’s details automatically. This
prevents unintended overwrites but may require manual intervention if important updates need to be made.
:::

::: faq How can I update an existing employee’s information?
If an employee’s details have changed but the system does not create a new record, you may need to update their
information manually in the integration. If you're unsure how to proceed, please contact support for assistance.
:::

::: faq Can this process be changed so that updates are applied automatically?
We are actively exploring ways to refine this process. While preventing duplicate entries is necessary, we understand
the need to ensure updates are applied correctly. If you have specific requirements or feedback, we’d love to hear from
you.
:::

::: faq How do I ensure all necessary updates are transferred for an existing employee?
We recommend reviewing the employee’s current details in the existing integration system and making any required updates
manually. If you need help identifying what has changed, reach out to our support team.
:::

::: faq What should I do if I still believe this is an error?
If you suspect an issue with External ID generation or employee creation, please provide details (such as the affected
External ID and employee information) to our support team so we can investigate further.
:::

## Billing

::: faq What should I do if I mistakenly send an application to the wrong person (or the wrong application to someone),
and they accept it?
It is recommended that you Terminate the application (and [add a status message](article/status-message.md)) and talk to
us to ensure you get a credit.
See [handling mistaken application invitations](about-picmi/billing.md#handling-mistaken-application-invitations)
:::

::: faq What should I do if I mistakenly send an application to the wrong person, am I charged?
Yes, if you do nothing. But you can contact us through [billing support](about-picmi/billing.md#billing-support) and we
can ensure you get a credit for the application.
See [resolving mistaken applications](about-picmi/billing.md#resolving-mistaken-applications)
:::

::: faq I don't think I should be charged, what should I do?
First [check our guidelines](about-picmi/billing.md#per-contract-fee) that you have a different situation and then
contact us through [billing support](about-picmi/billing.md#billing-support)
:::

## PDFs

::: faq Where are the PDFs in PICMI?
PICMI expects you to use the browser function to create any PDFs.
See [below](#how-do-i-create-a-pdf-using-the-browser-print-function).
:::

::: faq Where are the PDFs in PICMI?
PICMI expects you to use the browser function to create any PDFs.
See [below](#how-do-i-create-a-pdf-using-the-browser-print-function).
:::

::: faq How do I create a PDF using the browser print function?
To create a PDF using your web browser’s built-in print function:

1. Open the webpage or document you want to save as a PDF.
2. Press **Ctrl + P** (Windows/Linux) or **Cmd + P** (Mac) to open the print dialog.
3. In the **Destination** or **Printer** dropdown, select **Save as PDF**.
4. Adjust print settings if needed (e.g., layout, margins, headers/footers).
5. Click **Save**, choose a location, and give your file a name.
   :::

::: faq Which browsers support printing to PDF?
Most modern browsers support this feature, including:

- **Google Chrome**
- **Microsoft Edge**
- **Mozilla Firefox** (requires an extension or virtual PDF printer)
- **Apple Safari**
  :::

::: faq Why don’t I see the ‘Save as PDF’ option?
If the option isn’t visible:

- Ensure you have the latest version of your browser.
- In Windows, you may need to install **Microsoft Print to PDF** (available in Settings > Devices > Printers &
  scanners).
- On Mac, select **PDF > Save as PDF** from the print dialog.
  :::

::: faq How can I remove headers and footers from the PDF?
Most browsers include an option to disable headers and footers:

- In the print dialog, look for **More settings** or **Options**.
- Uncheck **Headers and footers** before saving.
  :::

::: faq How do I adjust page size, margins, or orientation?
Under **More settings**, you can:

- Change **Paper size** (e.g., A4, Letter).
- Adjust **Margins** (Default, None, Minimum, Custom).
- Choose **Portrait** or **Landscape** orientation.
  :::

::: faq Can I print only selected pages?
Yes! Before saving, look for the **Pages** option in the print dialog:

- Select **All** to print the entire document.
- Choose **Custom** to specify a page range (e.g., 1-3, 5, 7-9).
  :::

::: faq Can I include background images and colours in the PDF?
Yes! In most browsers, under **More settings**, enable **Background graphics** to include them.
:::

::: faq My PDF is missing content or formatting looks different. What can I do?

- Try a different browser (Chrome tends to handle complex layouts better).
- Print the page in **Landscape** mode if elements are cut off.
- Enable **Background graphics** if images or colours are missing.
- If interactive elements (like dropdowns) don’t appear, take a **screenshot** instead.
  :::

::: faq Can I password-protect the PDF?
The browser print function doesn’t offer password protection, but you can:

- Use **Adobe Acrobat** or another PDF editor to set a password.
- Upload the PDF to an online PDF security tool and apply encryption.
  :::

::: faq How do I merge multiple PDFs after saving?
You can combine PDFs using:

- **Adobe Acrobat** (paid feature).
- **Online tools** like Smallpdf or ILovePDF.
- **Mac Preview** (open PDFs > File > Export as PDF).
  :::

## Troubleshooting

There are faults that occur in integrations (downstream systems). Remember that integrations can only occur after an
accepted application.

::: faq I can't see a person in my integration system
In this case, there is no record in the other system, but you are expecting there to be there automatically after the
person accepted.

To diagnose this:

* Check the person has an accepted application
* Check that the person record details are have been sent and succeeded or failed on the expected integration
    * To view multiple records, customise columns and
      for [quick view](integrations/integration-events.md#show-events-quick-view) **Integrations columns** (completed,
      queued or error)
    * To view a single record at a time, look in the events in
      the [detailed view](integrations/integration-events.md#show-events-detailed-view-result-of-attempt-to-send-data)
* If there is no integration status, check
  the [integration is set up to automatically send](integrations/integration-events.md#setup-automatic-create-employee-sending-of-data-on-accepted-application)

::: prompt
On any
integration, [create employee](integrations/integration-events.md#create-employee-manually-send-data-per-employee) can
be done multiple times without causing problems.
:::

**Note:** these test do not apply for incorrect/unexpected data in the downstream system
:::

::: faq A person's 'ID' is wrong
Different systems call the "ID" (identifier) different names ranging from staff id to external identifier.

To confirm this is a problem:

* Check that the person record details are mapped incorrectly from the PICMI side

**Note:** At this stage, please reach out to our support team via
the <a href="https://www.picmi.io/contact-us" target="_blank">Contact Us</a> or send an email
to <a href="mailto:help@picmi.com" target="_blank">help@picmi.io</a>.
:::

::: faq A person's data is missing
Each integration is able to match the persons record details on PICMI side to the fields in the integration. These may
get out of date and need to be checked that they exist to transfer the data.

To diagnose this:

* Check that the person record details are mapped from the PICMI side

**Note:** At this stage, please reach out to our support team via
the <a href="https://www.picmi.io/contact-us" target="_blank">Contact Us</a> or send an email
to <a href="mailto:help@picmi.com" target="_blank">help@picmi.io</a>.
:::

:::: faq What can I do when an integration event has an error?
Errors in integration events need to be analysed individually.

1. Locate that there is an **error in the event** either
   in [quick view](integrations/integration-events.md#show-events-quick-view)
   or [detailed view](integrations/integration-events.md#show-events-detailed-view-result-of-attempt-to-send-data).
2. Locate the specific error message on the integration event inside
   the [detailed view](integrations/integration-events.md#show-events-detailed-view-result-of-attempt-to-send-data)

To diagnose this:

* Does the error look like a **field error**? This could be a configuration problem
* Does the error contain anything "token", "refresh", "oauth" or "authentication"? Attempt
  a [create employee](integrations/integration-events.md#create-employee-manually-send-data-per-employee) once more to
  check that it is a **persistent error**. Please reach out to our support team
  via the <a href="https://www.picmi.io/contact-us" target="_blank">Contact Us</a> or send an email
  to <a href="mailto:help@picmi.com" target="_blank">help@picmi.io</a> for support

::: prompt
On any
integration, [create employee](integrations/integration-events.md#create-employee-manually-send-data-per-employee) can
be done multiple times without causing problems.
:::
::::

## Contacting us

::: faq How can I write emails to get help fast?
Use this guide to [write emails to get help fast](../how-write-emails.md).
:::

<script setup lang="ts">import {ref} from 'vue';

const expandAll = ref(false);

const toggleExpandAll = () => {
  expandAll.value = !expandAll.value;
}
</script>
