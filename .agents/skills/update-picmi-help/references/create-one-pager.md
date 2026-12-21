# Create a PICMI at a glance one-pager

Paths in this workflow are relative to the Help Centre repository root. Follow the image prompt authoring rules in
`AGENTS.md`.

1. **Define the teaching goal.** Identify the intended reader, what they need to understand, and one concrete
   example. Check the detailed Help Centre guide and verify product claims against the relevant source. For an
   unfamiliar feature, show what changes in a familiar example before introducing types or settings.
2. **Draft a standalone prompt.** Save it as `docs/img/<topic>.prompt`. Include the audience, teaching goal, exact
   on-page wording, reading order, illustration direction, and accuracy limits. Review neighbouring one-pager
   prompts for visual style. Include the essential guidance directly in the prompt so it can be used on its own.
3. **Agree on the wording before generating.** Share the full prompt for review and wait for approval. Once
   approved, generate from that version and save the matching image as `docs/img/<topic>.png`. Bring substantive
   wording changes back for review before generating a revised image.
4. **Review the PNG as a teaching aid.** Check the generated text against the approved wording, read through the
   example in sequence, and check readability at Help Centre width and in print. Correct errors or ambiguities
   before registering the image.
5. **Register and cross-link.** Add the image import and card in `components/OnePagerGallery.vue`, which is
   rendered by `docs/business/about-picmi/picmi-at-a-glance.md`. Give the card a unique hash ID, descriptive alt
   text, and the existing PNG download and print controls. Add the same ID and label in
   `components/OnePagerOutline.vue` in gallery order. Place the new card and outline entry at the end unless the user
   specifies another position. Link the card to the detailed guide and the guide back to the card's hash. Verify any
   support cross-reference before using it. Keep gallery entries in the right-hand outline and Help Centre pages
   in the sidebar.
6. **Verify the built result.** Run `git diff --check` and `yarn docs:build`. Check that the built gallery loads
   the PNG, the outline points to the matching card, and both directions of the guide link resolve. When the
   linked guide contains tables, apply the Help Centre's final Markdown formatting step to that page.
