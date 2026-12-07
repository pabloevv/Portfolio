# Credential handling

The 7 December 2026 review scanned the current source and reachable Git history.
A Firebase web API key exists in historical `js/firebase-init.js` for project
`sitioweb-1863d`; that integration is absent from the current static portfolio.
Firebase web keys are browser configuration, not service-account/private keys.
A project administrator should verify API restrictions and Firebase Security Rules
if the old project is still used. Removing old source does not change cloud access
or revoke a key, and no authenticated cloud administration was available here.

The current Netlify site's HTML and same-origin JS/CSS assets were checked without
finding high-confidence embedded credentials. No credential rotation or secret
variable change was performed in Netlify. Do not put private credentials in
`VITE_*` variables: they become public frontend code.

CI runs `python3 scripts/check-secrets.py` on tracked files. The check supplements
the broader one-time history scan and reports paths/rules without credential values.
It does not scan cloud environment variables, comments, forks, old deployments or
all possible secret formats, and it does not revoke historical credentials.
