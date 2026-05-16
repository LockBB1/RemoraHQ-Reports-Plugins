/**
 * RemoraHQ - Reports MeshCentral plugin.
 *
 * Server-side aggregation channel for the RemoraHQ Reports page. Each action
 * accepts an optional `{ from, to }` ISO-date filter and returns the rows
 * the UI consumes directly (see lian/src/lib/contracts/report.ts).
 *
 * v0.1.0 ships the channel + empty stubs. Real aggregations (events grouped
 * by actor/etype, session history pulled from Mesh relay logs, custom
 * cross-domain queries) land in 0.1.1+ as we iron out the Mesh DB query
 * surface. Until then the live `useAgents()` query continues to drive the
 * Agent Health tab client-side, so the UI never goes blank.
 *
 * Wire protocol matches the other RemoraHQ plugins: tag/responseid echoed,
 * `result:'ok'` on success, `result:'error'` with `error` slug on failure.
 */

'use strict';

var PLUGIN_SHORT_NAME = 'remoraReports';
var PLUGIN_VERSION = '0.1.0';

module.exports.remoraReports = function (parent) {
    var obj = {};
    obj.parent = parent;
    obj.meshServer = parent.parent;

    obj.exports = ['serveraction'];

    obj.server_startup = function () {
        console.log('[remoraReports] v' + PLUGIN_VERSION + ' loaded.');
    };

    function reply(session, command, payload) {
        var body = Object.assign({
            action: 'plugin',
            plugin: PLUGIN_SHORT_NAME,
            pluginaction: command.pluginaction,
            tag: command.tag,
            responseid: command.responseid || command.tag,
            result: 'ok'
        }, payload || {});
        try { session.send(body); } catch (e) { /* ignore */ }
    }

    function replyError(session, command, error) {
        try {
            session.send({
                action: 'plugin',
                plugin: PLUGIN_SHORT_NAME,
                pluginaction: command.pluginaction || 'unknown',
                tag: command.tag,
                responseid: command.responseid || command.tag,
                result: 'error',
                error: String(error || 'remora_reports_failed')
            });
        } catch (e) { /* ignore */ }
    }

    obj.serveraction = function (command, dbGet, ws) {
        var session = dbGet || ws;
        if (!session || typeof session.send !== 'function') return;

        var action = String(command.pluginaction || '');
        try {
            switch (action) {
                case 'agentHealth': {
                    // Real aggregation (online %/uptime computed from
                    // node.lastConnectTime over [from, to]) deferred to v0.1.1.
                    // The RemoraHQ UI already supplements with live useAgents()
                    // data, so an empty list here just means "no historical
                    // augmentation" — the table still renders.
                    reply(session, command, { rows: [] });
                    return;
                }
                case 'auditSummary': {
                    // Real: parent.parent.db.GetEvents(...) grouped by action.
                    // Deferred to v0.1.1.
                    reply(session, command, { rows: [] });
                    return;
                }
                case 'sessionHistory': {
                    // Real: Mesh relay session events.
                    // Deferred to v0.1.1.
                    reply(session, command, { rows: [] });
                    return;
                }
                case 'customReport': {
                    // Real: blended sample across Agent/Audit/Session.
                    // Deferred to v0.1.1.
                    reply(session, command, { rows: [] });
                    return;
                }
                default: {
                    return replyError(session, command, 'unknown_pluginaction');
                }
            }
        } catch (e) {
            console.log('[remoraReports] action error:', e.message);
            replyError(session, command, 'internal_error');
        }
    };

    return obj;
};
