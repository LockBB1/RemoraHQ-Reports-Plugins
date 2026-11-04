# RemoraHQ - Reports

MeshCentral plugin providing the aggregation channel for the RemoraHQ Reports
page. Fourth member of the `RemoraHQ - *` plugin family.

## Identity

| Field | Value |
|-------|-------|
| Display name | `RemoraHQ - Reports` |
| Short name (Mesh shortName) | `remoraReports` |
| Entry file | `remoraReports.js` |
| Source repo folder | `RemoraHQ-Reports-Plugins` |
| Deploy folder under Mesh | `meshcentral/plugins/remoraReports` |

## Status

**v0.1.0** ships the wire channel + empty stubs for all four datasets. The
RemoraHQ UI continues to derive Agent Health from the live `useAgents()`
query, so the page never goes blank — the plugin just doesn't *augment*
yet. The following aggregations are planned; no delivery version or date is established:

- `agentHealth` — online% and uptime computed from `node.lastConnectTime`
  windowed over `[from, to]`.
- `auditSummary` — events grouped by `actor / etype` via `parent.parent.db.GetEvents`.
- `sessionHistory` — Mesh relay session events.
- `customReport` — blended sample across Agent / Audit / Session.

## Wire protocol

Optional `{ from, to }` is reserved for a future date-range contract. Current
`0.1.0` stubs do not read or validate these fields and always return
`{ result:'ok', rows: [] }`; an empty reply does not mean the available history
was queried. Replies echo `tag`/`responseid` for correlation.

| Action | Reply rows |
|--------|------------|
| `agentHealth` | `AgentHealthRow[]` |
| `auditSummary` | `AuditSummaryRow[]` |
| `sessionHistory` | `SessionHistoryRow[]` |
| `customReport` | `CustomReportRow[]` |

(See `lian/src/lib/contracts/report.ts` for row shapes.)

## Install (development)

```powershell
# from MeshCentral root
New-Item -ItemType SymbolicLink `
  -Path .\plugins\remoraReports `
  -Target "D:\…\RemoraHQ-Reports-Plugins"
```

Then register via `Admin → Plugins → Add` with the `configUrl` from `config.json`.

## License

Apache-2.0 (matches MeshCentral). See `LICENSE`.
