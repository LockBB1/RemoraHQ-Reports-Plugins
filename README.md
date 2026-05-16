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
yet. Real aggregations land in **0.1.1+**:

- `agentHealth` — online% and uptime computed from `node.lastConnectTime`
  windowed over `[from, to]`.
- `auditSummary` — events grouped by `actor / etype` via `parent.parent.db.GetEvents`.
- `sessionHistory` — Mesh relay session events.
- `customReport` — blended sample across Agent / Audit / Session.

## Wire protocol

All actions accept optional `{ from, to }` ISO-date range. Empty/missing
range = "everything available". Replies echo `tag`/`responseid` for
correlation, success returns `{ result:'ok', rows: <Row[]> }`.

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
