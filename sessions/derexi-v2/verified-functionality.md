# Feature verification and limits

Inspection is of the current owner-supplied canonical source and existing isolated evidence. This production did not rerun backend tests, connect to a database, sign in to production, or call AI/feed/email providers. “Implemented” is not a production deployment claim.

| Feature | Source evidence | Film treatment / limit |
|---|---|---|
| AI-assisted Policy Assistant | `backend/main.py` `/ask`; `ai.py`; source README; `static/app.js` `renderAssist` | Optional AI rewrite with policy evidence/confidence gates and rule-based fallback. Actual screen shows uncertainty routing. Live AI quality/availability unverified. |
| Policy Library | `/policies`, search/detail; `static/app.js` `renderLibrary`, version drawer | Actual library preview in the document workspace; published browsing/version history verified in source. No invented library totals. |
| Feedback / clarifications | `/feedback`, `/feedback/mine`; clarification router; saved feedback fixture | Persisted Yes/No answer feedback and routed policy questions; synthetic fixture data. |
| Internal messaging / routing | messaging router; `renderMessages`; support/routing modules | Participant-scoped conversation UI and reviewed destinations. No promise of external email delivery or ticket creation. |
| Incident Assistance | `/incidents`, support assessment/preparation/confirmation; `static/support.js` | Employee review and explicit confirmation. No autonomous investigation, remediation, SOC replacement or delivered-message claim. |
| Policy Health Dashboard | `/dashboard/policy-health`, `scoped_dashboard.py`, `renderDashboard` | Owner/Admin scoped visibility. Screenshot counts are test values and carry a demo-data notice. No performance/impact metrics claimed. |
| Pulse | `backend/pulse/routes.py`, `service.py`, `sources.py`; `static/pulse.js` | Original-publication links and draft/revision handoff. Historical public capture dated Nov 18; no assertion that displayed rules are current advice or automatically published. |
| Role-based governance | identity/security dependencies, governance router and JS, independent peer-review screenshot | Employee, Policy Owner, System Admin; review and publication remain distinct. Live production RBAC, RLS/grants and deployment readiness are unverified here. |

Source README explicitly records pending production schema/provider onboarding, infrastructure, live workflows and human acceptance. Those qualifications are retained; the film advertises the implemented development product without certifications, customers or fabricated outcomes. Screenshot personas and `.invalid` addresses are test fixtures. No environment files, credentials, real private records or databases were imported.
