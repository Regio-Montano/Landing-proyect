# Growth preview

This branch is for review only. The preview uses simulated OTP and never sends leads or conversions. Enter 000000 to complete the local flow. Production remains on main.

- Run npm ci, node scripts/growth-check.mjs, and npm run build.
- Start npm start and open the local URL printed by the dev server.
- The preview uses the existing locale map and retains the original production application and integration files.
- Before release, reconcile the preview with the live form contract, test authorized staging integrations and accessibility, remove simulation, and obtain deployment approval.
- Rollback: keep main at its current deployment; revert this branch or discard it. Never enable production delivery from the preview.
