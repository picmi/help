# Review a v2 change set

Use this workflow when a feature branch, commit range, or release needs Help Centre updates.

1. Verify the Help Centre checkout and the requested v2 branch. In v2, identify the intended base branch or tag.
   Use `git log --no-merges <base>..<branch>` and `git diff --name-status <base>...<branch>` to find the changes.
   Check the final files on the requested branch, since later commits can replace labels and behaviour shown in
   individual patches. Record the branch, base and head when reporting your work.
2. Build a working list of customer-visible changes. For each, identify the actor, starting screen or resource,
   permission or state prerequisites, ordered actions, completion condition, and existing Help Centre page.
   Trace main-app actions from the view into its domain methods and the matching API links, forms and policies.
   Use tests to check edge cases such as same-organisation and cross-organisation reuse, missing field values,
   and permissions on links outside the credential's organisation namespace.
3. Look for stale instructions using the old UI labels. Keep existing page URLs where possible and check every
   affected inbound link, including sidebar entries and public agent guides. Treat an advertised link, an available
   form, and permission to use it as separate facts. Use the API form client source before making claims about
   rendering or submitting a workflow in that client.
4. Resolve existing working-tree changes in context. Keep unrelated edits and the user's staging intact. Verify
   all requested topics against the finished pages and label any dependency on deployment configuration or features.
