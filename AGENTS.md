<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Application architecture
- Keep the Kairós single-page content at the index route and use section anchors for its navigation; this preserves the selected single-page composition.
- Keep the owner's uploaded logo in a shared KairosLogo component as a horizontal asset with a matching symbol favicon; this preserves its artwork consistently.
- Keep visual roles and reusable page styles in src/styles.css and CTA treatments in Button variants; this keeps the selected design consistent.
- Until the owner supplies a real contact number, open an honest contact-availability dialog instead of linking to the reference's sample WhatsApp; this prevents inquiries reaching a wrong person.
- Keep cookie preferences globally mounted and persist only consent locally; optional tracking must remain inactive unless its category is explicitly authorized.
- Keep the privacy policy on its own leaf route and reuse the shared footer; this makes privacy accessible from every page without duplicating consent controls.
