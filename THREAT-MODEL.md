# Initial Threat Model — Review Before Public Launch

| Asset / threat | Initial design | Remaining risk / next check |
|---|---|---|
| Lab and meal entries | Memory-only by default; explicit local persistence | Shared device, malicious same-origin JS, browser extensions, insecure downloads; review every shared layout script |
| Local-storage keys | Separate health and food namespaces; clear/delete only owned key | Browser storage not encrypted; optional separate isolated hosting and encrypted backups |
| Input content | Use textContent for dynamic user strings; numeric validation; CSV formula neutralization | Fuzz and regression tests, same-origin dependency review |
| AI | Manual review/copy only, no API calls or secrets | Clipboard/data sharing remains user's decision; secure API only after threat modeling |
| Commerce | Preview only; no account, checkout or tracking | Separate commerce host, processor and contractual assessment, FTC disclosures |
| Existing repository | No unrelated assets overwritten | Audit existing external scripts, embeds, analytics and old releases; GitHub host logs not under our control |
| Incident response | Identify responsible owner and stop publishing compromised build | Develop reporting, review, maintenance and recovery plan |
