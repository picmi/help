<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import engagingOrganisations from '../docs/img/engaging-organisations.png'
import inlineValues from '../docs/img/inline-values.png'
import jobseekerSignIn from '../docs/img/jobseeker-sign-in.png'
import validatedAtSource from '../docs/img/validated-at-source.png'
import managingApplications from '../docs/img/managing-applications.png'
import provisionalUsers from '../docs/img/provisional-users.png'
import recruitingPeople from '../docs/img/recruiting-people.png'
import understandingNotifications from '../docs/img/understanding-notifications.png'
import understandingProgressions from '../docs/img/understanding-progressions.png'
import understandingUsers from '../docs/img/understanding-users.png'
import upcomingSeason from '../docs/img/upcoming-season.png'
import workflowDesignHierarchy from '../docs/img/workflow-design-hierarchy.png'

const gallery = ref<HTMLDivElement | null>(null)
let cards: HTMLDetailsElement[] = []

const setHash = (hash: string) => {
  const url = new URL(window.location.href)
  url.hash = hash
  window.history.replaceState(null, '', url)
}

const openCardFromHash = () => {
  const id = window.location.hash.slice(1)
  if (!id) return

  const card = document.getElementById(id)
  if (!(card instanceof HTMLDetailsElement)) return

  cards.forEach((otherCard) => {
    if (otherCard !== card) otherCard.open = false
  })
  card.open = true
  requestAnimationFrame(() => card.scrollIntoView({ block: 'start' }))
}

const updateHashFromCard = (event: Event) => {
  const card = event.currentTarget
  if (!(card instanceof HTMLDetailsElement)) return

  if (card.open) {
    setHash(card.id)
  } else if (window.location.hash === `#${card.id}`) {
    setHash('')
  }
}

onMounted(() => {
  cards = Array.from(gallery.value?.querySelectorAll<HTMLDetailsElement>('.one-pager-card') ?? [])
  cards.forEach((card) => card.addEventListener('toggle', updateHashFromCard))
  window.addEventListener('hashchange', openCardFromHash)
  openCardFromHash()
})

onBeforeUnmount(() => {
  cards.forEach((card) => card.removeEventListener('toggle', updateHashFromCard))
  window.removeEventListener('hashchange', openCardFromHash)
})
</script>

<template>
<div ref="gallery" class="one-pager-gallery">
  <details id="recruiting-people" class="one-pager-card one-pager-card--wide">
    <summary>
      <span class="one-pager-card__preview"><img :src="recruitingPeople" alt="Recruiting people lifecycle preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Recruiting people</span><small>How PICMI supports the employment journey from attracting people to onboarding them.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Recruiting people</strong><span class="one-pager-card__downloads"><a :href="recruitingPeople" download>Download PNG</a><a :href="recruitingPeople" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="recruitingPeople" target="_blank" rel="noreferrer"><img :src="recruitingPeople" alt="Recruiting people lifecycle"></a>
    </div>
  </details>

  <details id="managing-applications" class="one-pager-card one-pager-card--wide">
    <summary>
      <span class="one-pager-card__preview"><img :src="managingApplications" alt="Managing applications lifecycle preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Managing applications</span><small>Track an application from invitation through completion, including progressions, actions, and outcomes.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Managing applications</strong><span class="one-pager-card__downloads"><a :href="managingApplications" download>Download PNG</a><a :href="managingApplications" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="managingApplications" target="_blank" rel="noreferrer"><img :src="managingApplications" alt="Managing applications through their lifecycle"></a>
    </div>
  </details>

  <details id="inline-values" class="one-pager-card one-pager-card--wide">
    <summary>
      <span class="one-pager-card__preview"><img :src="inlineValues" alt="Inline values infographic preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Inline values</span><small>How PICMI fills in details in reusable wording, from the workflow to the agreement.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Inline values</strong><span class="one-pager-card__downloads"><a :href="inlineValues" download>Download PNG</a><a :href="inlineValues" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="inlineValues" target="_blank" rel="noreferrer"><img :src="inlineValues" alt="Inline values illustrated with a mail merge example, where the induction location chip is replaced with the training room the applicant sees"></a>
      <p>For step-by-step instructions, see <a href="/business/workflows/inline-values.html">Insert inline values</a>.</p>
    </div>
  </details>

  <details id="understanding-progressions" class="one-pager-card one-pager-card--wide">
    <summary>
      <span class="one-pager-card__preview"><img :src="understandingProgressions" alt="Understanding Progressions preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Understanding Progressions</span><small>How applicant answers guide automatic continuation, business review, or an unable-to-proceed outcome.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Understanding Progressions</strong><span class="one-pager-card__downloads"><a :href="understandingProgressions" download>Download PNG</a><a :href="understandingProgressions" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="understandingProgressions" target="_blank" rel="noreferrer"><img :src="understandingProgressions" alt="Understanding Progressions in workflows"></a>
      <p>For the detailed explanation, see <a href="/business/about-picmi/understanding-progressions">Progressions in workflows</a>.</p>
    </div>
  </details>

  <details id="engaging-organisations" class="one-pager-card one-pager-card--wide">
    <summary>
      <span class="one-pager-card__preview"><img :src="engagingOrganisations" alt="Engaging organisations lifecycle preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Engaging organisations</span><small>How PICMI supports service relationships from first connection through delivery.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Engaging organisations</strong><span class="one-pager-card__downloads"><a :href="engagingOrganisations" download>Download PNG</a><a :href="engagingOrganisations" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="engagingOrganisations" target="_blank" rel="noreferrer"><img :src="engagingOrganisations" alt="Engaging organisations lifecycle"></a>
    </div>
  </details>

  <details id="understanding-notifications" class="one-pager-card one-pager-card--wide">
    <summary>
      <span class="one-pager-card__preview"><img :src="understandingNotifications" alt="Understanding PICMI notifications preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Understanding notifications</span><small>How PICMI lets you know about important updates in the app, by email, or both.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Understanding notifications</strong><span class="one-pager-card__downloads"><a :href="understandingNotifications" download>Download PNG</a><a :href="understandingNotifications" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="understandingNotifications" target="_blank" rel="noreferrer"><img :src="understandingNotifications" alt="Understanding PICMI notifications"></a>
      <p>For notification types and delivery settings, see <a href="/business/article/notifications">Notifications in PICMI</a>.</p>
    </div>
  </details>

  <details id="understanding-users" class="one-pager-card">
    <summary>
      <span class="one-pager-card__preview"><img :src="understandingUsers" alt="Understanding PICMI users preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Understanding users</span><small>The two access paths into the same PICMI application experience.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Understanding users</strong><span class="one-pager-card__downloads"><a :href="understandingUsers" download>Download PNG</a><a :href="understandingUsers" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="understandingUsers" target="_blank" rel="noreferrer"><img :src="understandingUsers" alt="Understanding PICMI users"></a>
    </div>
  </details>

  <details id="provisional-users" class="one-pager-card">
    <summary>
      <span class="one-pager-card__preview"><img :src="provisionalUsers" alt="Provisional users lifecycle preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Provisional users</span><small>From creation and access through completion and transition to email-based access.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Provisional users</strong><span class="one-pager-card__downloads"><a :href="provisionalUsers" download>Download PNG</a><a :href="provisionalUsers" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="provisionalUsers" target="_blank" rel="noreferrer"><img :src="provisionalUsers" alt="Provisional users lifecycle"></a>
    </div>
  </details>

  <details id="upcoming-season" class="one-pager-card">
    <summary>
      <span class="one-pager-card__preview"><img :src="upcomingSeason" alt="Upcoming season preparation preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Upcoming season</span><small>A practical checklist for preparing people, workflows, contracts, jobs, and integrations before hiring begins.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Upcoming season</strong><span class="one-pager-card__downloads"><a :href="upcomingSeason" download>Download PNG</a><a :href="upcomingSeason" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="upcomingSeason" target="_blank" rel="noreferrer"><img :src="upcomingSeason" alt="Preparing for your upcoming season"></a>
    </div>
  </details>

  <details id="workflow-design-hierarchy" class="one-pager-card">
    <summary>
      <span class="one-pager-card__preview"><img :src="workflowDesignHierarchy" alt="Workflow design hierarchy preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Workflow design hierarchy</span><small>How workflows, pages, items, rules, routing, and review fit together.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Workflow design hierarchy</strong><span class="one-pager-card__downloads"><a :href="workflowDesignHierarchy" download>Download PNG</a><a :href="workflowDesignHierarchy" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="workflowDesignHierarchy" target="_blank" rel="noreferrer"><img :src="workflowDesignHierarchy" alt="Workflow design hierarchy"></a>
    </div>
  </details>

  <details id="jobseeker-sign-in" class="one-pager-card one-pager-card--wide">
    <summary>
      <span class="one-pager-card__preview"><img :src="jobseekerSignIn" alt="How jobseekers get back into PICMI preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">How jobseekers get back into PICMI</span><small>How jobseekers use their email address, a code or password to sign in and continue an application.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>How jobseekers get back into PICMI</strong><span class="one-pager-card__downloads"><a :href="jobseekerSignIn" download>Download PNG</a><a :href="jobseekerSignIn" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="jobseekerSignIn" target="_blank" rel="noreferrer"><img :src="jobseekerSignIn" alt="How jobseekers get back into PICMI"></a>
      <p>For detailed instructions, see <a href="/jobseeker/article/sign-in">Signing in as a jobseeker</a>. For help when an invite email cannot be found, see <a href="/email-not-found">Email not found in inbox</a>.</p>
    </div>
  </details>

  <details id="validated-at-source" class="one-pager-card one-pager-card--wide">
    <summary>
      <span class="one-pager-card__preview"><img :src="validatedAtSource" alt="Validated at source infographic preview"></span>
      <span class="one-pager-card__body"><span class="one-pager-card__title" role="heading" aria-level="2">Validated at source</span><small>How PICMI collects applicant information, validates it throughout the lifecycle, and prepares it for configured handoff.</small><span class="one-pager-card__action"><span class="one-pager-card__open-label">Open one-pager <span aria-hidden="true">↗</span></span><span class="one-pager-card__close-label">Close one-pager <span aria-hidden="true">↑</span></span></span></span>
    </summary>
    <div class="one-pager-card__detail">
      <div class="one-pager-card__toolbar"><strong>Validated at source</strong><span class="one-pager-card__downloads"><a :href="validatedAtSource" download>Download PNG</a><a :href="validatedAtSource" target="_blank" rel="noreferrer">Print / save as PDF</a></span></div>
      <a :href="validatedAtSource" target="_blank" rel="noreferrer"><img :src="validatedAtSource" alt="Validated at source: collect once, validate continuously, and hand off data when ready"></a>
      <p>For more about application progress and workflow decisions, see <a href="/business/about-picmi/understanding-progressions">Progressions in workflows</a> and <a href="/business/article/managing-applications">Managing applications</a>. For help, <a href="/email-help">contact PICMI support</a>.</p>
    </div>
  </details>

</div>
</template>

<style scoped>
.one-pager-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin: 1.5rem 0 2.5rem;
}

.one-pager-card {
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.one-pager-card:hover,
.one-pager-card[open] {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 8px 24px rgba(20, 32, 50, 0.08);
}

.one-pager-card[open] {
  grid-column: 1 / -1;
}

.one-pager-card summary {
  display: flex;
  min-height: 10rem;
  cursor: pointer;
  list-style: none;
}

.one-pager-card summary::-webkit-details-marker {
  display: none;
}

.one-pager-card__preview {
  display: grid;
  place-items: center;
  flex: 0 0 48%;
  overflow: hidden;
  padding: 0.75rem;
  background: white;
}

.one-pager-card__preview img {
  display: block;
  width: 100%;
  height: 9rem;
  object-fit: contain;
}

.one-pager-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  padding: 1rem;
  color: var(--vp-c-text-1);
}

.one-pager-card__title {
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.25;
}

.one-pager-card__body small {
  margin-top: 0.5rem;
  color: var(--vp-c-text-2);
  line-height: 1.45;
}

.one-pager-card__action {
  margin-top: 1rem;
  color: var(--vp-c-brand-1);
  font-size: 0.85rem;
  font-weight: 600;
}

.one-pager-card__open-label {
  display: var(--one-pager-open-label-display, inline);
}

.one-pager-card__close-label {
  display: var(--one-pager-close-label-display, none);
}

.one-pager-card[open] {
  --one-pager-open-label-display: none;
  --one-pager-close-label-display: inline;
}

.one-pager-card__detail {
  padding: 0 1rem 1rem;
}

.one-pager-card__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 0;
  border-top: 1px solid var(--vp-c-divider);
}

.one-pager-card__toolbar a {
  white-space: nowrap;
  font-size: 0.85rem;
  font-weight: 600;
}

.one-pager-card__downloads {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.75rem;
}

.one-pager-card__detail > a {
  display: block;
  overflow: auto;
  border-radius: 8px;
  background: white;
  text-align: center;
}

.one-pager-card__detail img {
  display: block;
  max-width: 100%;
  max-height: 75vh;
  margin: 0 auto;
}

@media (max-width: 700px) {
  .one-pager-gallery {
    grid-template-columns: 1fr;
  }

  .one-pager-card[open] {
    grid-column: auto;
  }
}
</style>
