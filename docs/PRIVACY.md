# SwarSathi Privacy Policy & Architecture

## Core Privacy Principles

1. **Zero Permanent Data Storage**:
   - SwarSathi maintains no database, analytics tracker, or cloud user store.
   - Citizen answers, eligibility selections, and PDF drafts are held exclusively in browser RAM for the active tab session.
   - Navigating away cleanly or triggering **Cancel & Clear** / **Start Another Application** erases session values.

2. **Family & Helper Mode Privacy Guarantees**:
   - Neither Citizen Mode nor Family & Helper Mode uses accounts, logins, phone numbers, or saved family profiles.
   - Answer attribution (`Entered by Citizen` vs `Entered by Helper`) exists solely inside temporary React reducer memory (`ConversationState.answerAttribution`) and resets completely on `RESET_SESSION`.
   - Helpers cannot finalize an application on behalf of a citizen: `ReviewScreen` and `stateMachine.ts` block completion until interaction is handed back to **Citizen Mode** and the citizen checks the explicit final confirmation checkbox.

3. **Zero External AI Transmission of Sensitive Identifiers**:
   - When AI natural-language extraction (`POST /api/extract`) is enabled on the backend, **only** six non-sensitive text/date/location/gender fields (`full_name`, `father_or_husband_name`, `date_of_birth`, `gender`, `village`, `district`) may ever be sent.
   - Aadhaar, mobile, bank account numbers, scheme-specific selections, eligibility quiz answers, and raw speech audio never leave the user's browser for AI extraction.

4. **Browser Speech Engine Disclosure**:
   - Enabling live voice dictation routes microphone audio through the user's web browser Web Speech engine (typically cloud speech services operated by Google/Microsoft/Apple depending on the user's browser).
   - Citizens who prefer zero audio processing outside their device can use the full typed input boxes and large clickable quick-select buttons on every step.
