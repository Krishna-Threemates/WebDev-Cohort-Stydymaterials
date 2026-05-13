# Monitoring Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
curl http://localhost:3000/health
curl http://localhost:3000/metrics
docker run -p 9090:9090 prom/prometheus
docker run -p 3000:3000 grafana/grafana
```

## Quick Rules

- Monitoring tells you whether a system is healthy. Observability helps you understand why it behaves the way it does.
- Metrics are numeric time-series data. Logs are event records. Traces show request paths across services.
- Useful alerts should be actionable, urgent, and tied to user impact when possible.
- Dashboards should answer operational questions: is the service up, is it fast, is it erroring, and what changed?
- Runbooks reduce panic by documenting how to investigate and recover from known problems.

## Interview and Revision Questions

1. What is the difference between monitoring and observability?
2. Why are labels important in metrics?
3. What makes an alert actionable?
4. What is an SLO?
5. Why should logs include correlation ids?

## Official and Trusted Sources

- [Prometheus Docs](https://prometheus.io/docs/introduction/overview/)
- [Grafana Docs](https://grafana.com/docs/grafana/latest/)
- [Alertmanager Docs](https://prometheus.io/docs/alerting/latest/alertmanager/)
- [OpenTelemetry Docs](https://opentelemetry.io/docs/)
