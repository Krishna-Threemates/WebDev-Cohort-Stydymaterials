# Monitoring Core Study Material

## Big Picture

Monitoring tells you whether a system is healthy. Observability helps you understand why it behaves the way it does.

Metrics are numeric time-series data. Logs are event records. Traces show request paths across services.

Useful alerts should be actionable, urgent, and tied to user impact when possible.

Dashboards should answer operational questions: is the service up, is it fast, is it erroring, and what changed?

Runbooks reduce panic by documenting how to investigate and recover from known problems.

## Main Concepts

- Metrics, logs, and traces
- Health checks and readiness checks
- Prometheus and metric labels
- Grafana dashboards
- Alertmanager and alert routing
- SLO, SLI, SLA, and error budgets
- Runbooks and incident response

## Practical Workflow

1. Add health and readiness endpoints.
2. Expose basic app metrics such as request count, latency, and error rate.
3. Collect logs with timestamps and request ids.
4. Create dashboards for service health and dependencies.
5. Set alerts for symptoms, not just causes.
6. Write incident notes and improve alerts after problems.

## Commands and Examples

```bash
curl http://localhost:3000/health
curl http://localhost:3000/metrics
docker run -p 9090:9090 prom/prometheus
docker run -p 3000:3000 grafana/grafana
```

## Common Mistakes

- Alerting on every small spike.
- Creating dashboards nobody uses.
- Logging secrets or tokens.
- Using high-cardinality labels carelessly.
- Skipping runbooks for critical alerts.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.
