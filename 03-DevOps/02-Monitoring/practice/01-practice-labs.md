# Monitoring Practice Labs

## Lab 1: Guided Practice

1. Add /health and /metrics endpoints to an API.
2. Collect request count, response time, and error count.
3. Create a Prometheus config that scrapes the API.
4. Create a Grafana dashboard with latency and error-rate panels.
5. Write one alert rule and a short runbook.

## Lab 2: Break and Fix

1. Intentionally create one common mistake from the list below.
2. Observe the error message, log, failed request, or broken behavior.
3. Fix the issue and write the exact command or code change that solved it.
4. Add a short note explaining how you would detect this issue next time.

## Common Mistakes to Practice

- Alerting on every small spike.
- Creating dashboards nobody uses.
- Logging secrets or tokens.
- Using high-cardinality labels carelessly.
- Skipping runbooks for critical alerts.

## Final Project

Build an observability pack for a Node API: metrics, structured logs, dashboard screenshots, alert rules, and a runbook.

## Submission Checklist

- The project has a README with setup steps.
- Commands are reproducible from a clean terminal.
- Secrets are not committed.
- Important choices are explained in short notes.
- You can demo the project in less than 5 minutes.
