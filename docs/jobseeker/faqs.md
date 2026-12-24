# Frequently Asked Questions (FAQs)

<button @click="toggleExpandAll">{{ expandAll ? 'Collapse All' : 'Expand All' }}</button>

## General Questions

::: faq What is PICMI?
PICMI is a platform that allows you to apply for jobs. You can review detailed information about companies, such as culture and working conditions, to decide if they are a good fit. PICMI issues and stores the answers you provide and employment agreements.
:::

::: faq How does the hiring process work?
Our straight-through hiring process allows you to receive a legally binding employment agreement instantly if you meet all the predefined criteria set by the employer.
:::

::: faq I have accepted but am I really hired? What should I do next?
Yes, your job position is confirmed and you are hired. Your employer will be in contact with you about next steps by email or phone.
:::

::: faq How do I get access to my employment agreement (contract) and job details?
Your application details and employment agreement are available after you sign in with the email address you used for your application. See [Signing in](article/sign-in.md) for help. For how agreement records are made available to you and the employer, and how an employer may transfer information to other systems, see [Employment agreements and your information](article/employment-agreements-and-your-information.md).

Use [this link](https://jobs.picmi.io/#/signin) to continue.

:::: prompt
If you use the same browser as last time, you will remain signed in until you sign out
::::

:::

## Application 

::: faq I have been asked to provide better photos, what to do?
You may need to take [clearer photos](article/adding-a-photo.md#guidelines-for-taking-photos-of-photo-ids-with-your-phone) or [just crop them differently](article/adding-a-photo.md#crop-your-photo).
:::

::: faq Why do I have to fill out my application again for a new employer?
Each application is specific to the organisation you are applying to. Even if you have previously completed an application or accepted a contract with another employer, that information is not shared across organisations.

This means you will need to complete the application answers again, including answering questions and reviewing any contracts, when applying for a new job with a different organisation.

However, within the same organisation, if there are subsequent applications or an application is reissued, your previously provided answers will be retained and available.
:::

::: faq What does Business Review Pending mean, and do I need to do anything?
**Business Review Pending** means the employer needs to review one or more of your answers before your application can
move to the offer stage. Sign in to PICMI with the email address you applied with, open the application, and check for
unfinished questions or instructions from the employer. If you have completed your answers and there are no further
instructions, wait for the employer's review. Check your PICMI notifications or email for an update.

If the review is still pending and you need an update, contact the employer's hiring team. They can check your
application, tell you whether they need anything else from you, and confirm when you should start.
See [application review notifications](article/notifications.md#review-outcomes-in-application-notifications).
:::

::: faq My employment agreement shows a start date while my review is pending. Is my job confirmed?
Check the [application status](article/applications.md#application-status) in PICMI. While the employer's review is
pending, treat the start date shown in the agreement as provisional and ask the hiring team to confirm it. Once the
application shows **Completed**, your agreement is finalised. If the agreement is available, check it for the employer's
contact details.
:::

::: faq What does an application review notification mean?
You receive an update when the business has completed its review decisions and your application can continue, or when
PICMI determines that your application cannot proceed. The notification summarizes review outcomes and any messages
from the business. Sign in to PICMI for details. An update saying your application can continue does not mean you have
been accepted or that a contract is ready. See [application notifications](article/notifications.md#review-outcomes-in-application-notifications).
:::

::: faq Does each business review decision send me a notification?
No. You receive an update when review decisions are complete or routing determines your application cannot proceed.
The update summarizes the review outcomes; individual decisions do not generate separate notifications. See
[application notifications](article/notifications.md#review-outcomes-in-application-notifications).
:::

::: faq How do I cancel my application?
You can cancel an application at anytime and the employer will see this and be notified.
The action depends on your application status. If your application is **To Complete**, choose **Decline** to stop it. If
you have already accepted an offer and the application is **Accepted**, you will need to look in the contract for employer details and contact them directly to cancel the contract.
See [Understanding applications](article/applications.md#actions-you-can-take) for the actions available at each stage.
If you need to access your application, see [how to sign in](article/sign-in.md) or [what to do if you can't find an email](../email-not-found).

:::

## Platform Usage

::: faq How do I sign up for PICMI?
You don't really sign up for PICMI. Instead, employers will send you an invite that has you already registered for that job. The are cases where you may need to sign up, you see it on the page with the job descriptions. Just click on the "Sign Up", provide the necessary details, and follow the instructions.
:::

::: faq Can I apply to multiple jobs at the same time?
Yes, you can apply to as many jobs as you want. Each job includes detailed information about the employer and position to help you decide which opportunities to pursue. But if you already have contract with one employer, ensure that jobs aren't overlapping or in conflict with each other.
:::

::: faq My link has expired but I have already started/completed an application, what do I do?
You can still **sign in passwordless** with the same email address. [Sign in](https://jobs.picmi.io/#/signin) and you will taken to your list of applications.

::: prompt
If you use the same browser as last time, you will still be signed in when you go to [PICMI](https://jobs.picmi.io)
:::

::: faq My link has expired and I have never used it, what do I do?
You can **sign in passwordless** with the same email address. [Sign in](https://jobs.picmi.io/#/signin) to see your list of applications.
:::

## Troubleshooting

::: faq What should I do if I can't sign in to my account?
If you're having trouble signing in, first make sure you're using the correct email. We recommend that you use passwordless to sign in and this will send a code to your email address that you can use to sign in
:::

::: faq What should I do if I can't sign in to my account?
If you're having trouble signing in, first make sure you're using the correct email. We recommend that you use passwordless to sign in and this will send a code to your email address that you can use to sign in
:::

::: faq I can't find emails from PICMI, what to do?
An invite email is not the only way to access your application. Sign in using the same email address the business used
for the invite, use the one-time code sent to that address, or reset and save a new password. After signing in, select
the relevant application from your list to continue. See [sign-in instructions](article/sign-in.md#if-you-cannot-find-your-invite-email)
or [finding emails](../email-not-found).
:::

::: faq What is the subject line of a PICMI invite email?
Job invitations have a subject like `[business name] has a job waiting for you at PICMI!`. Search your email for
`PICMI` or `waiting`. The email is usually sent from `hello@picmi.io`. If you still cannot find it, see [finding
emails](../email-not-found).
:::

::: faq I get the error 'Business cannot apply for a job', what to do?
See [Error: Business user cannot apply for a job](article/business-user-cannot-apply-for-job.md)
:::

<script setup lang="ts">
import { ref } from 'vue';

const expandAll = ref(false);

const toggleExpandAll = () => {
  expandAll.value = !expandAll.value;
}
</script>
