# Hands-on Practice: DevOps Observability Lab

A hands-on DevOps project focused on monitoring, observability,
troubleshooting, alerting, persistence, incident investigation,
recovery, and operational verification using a containerized
application.

The project demonstrates:

**Metrics → Collection → Query → Visualization → Detection → Alerting →
Investigation → Recovery → Verification**

------------------------------------------------------------------------

## 1. Project Overview

The project started with a simple containerized application and
incrementally introduced observability infrastructure.

### Operational capabilities demonstrated

-   Application-level Prometheus metrics
-   Prometheus scraping and metric storage
-   PromQL investigation and analysis
-   Grafana visualization
-   HTTP request and error monitoring
-   Grafana-managed alerting
-   Alert contact points
-   Persistent Grafana state
-   Controlled incident simulation
-   Incident investigation and recovery
-   Infrastructure verification
-   Git-based change management

------------------------------------------------------------------------

## 2. Problem / Motivation

The initial application could process HTTP requests but provided limited
operational visibility.

The observability layer was introduced to make application behaviour
**measurable, visible, detectable, and actionable**.

------------------------------------------------------------------------

## 3. Initial Architecture

The starting architecture was intentionally simple.

``` text
HTTP Client
     |
     v
Application Container :3000
```

The application could process HTTP requests, but there was no dedicated
metrics collection, visualization, alerting, or persistent monitoring
layer.

------------------------------------------------------------------------

## 4. Target Architecture

The final lab introduced monitoring and operational components around
the application.

``` text
HTTP Client
     |
     v
Application Container :3000
     |
     | /metrics
     v
Prometheus :9090
     |
     | PromQL
     v
Grafana :3001
     |
     +---- Dashboard
     |
     +---- Alert Rule
     |         |
     |         v
     |    Email Contact Point
     |
     +---- Docker Volume
              |
              v
        /var/lib/grafana
```

The architecture separates application execution, metrics collection,
metrics analysis, visualization, alerting, and persistent monitoring
state.

------------------------------------------------------------------------

## 5. Technology Stack

  Technology       Purpose
  ---------------- ---------------------------------------
  Docker           Container runtime
  Docker Compose   Multi-container orchestration
  Application      HTTP service and metrics source
  Prometheus       Metrics collection and storage
  PromQL           Metrics querying and analysis
  Grafana          Visualization and alerting
  Docker Volume    Persistent Grafana state
  Git / GitHub     Version control and change management

------------------------------------------------------------------------

## 6. Component Responsibilities

### Application

Provides HTTP endpoints and exposes Prometheus metrics through
`/metrics`.

Primary metric:

``` text
http_requests_total
```

Important labels include `method`, `route`, `status_code`, `instance`,
and `job`.

### Prometheus

Scrapes the application's `/metrics` endpoint and stores the resulting
time-series metrics.

### PromQL

Used to investigate request counts, HTTP 500 responses, request rates,
error rates, and changes over time.

Examples:

``` text
http_requests_total
```

``` text
http_requests_total{status_code="500"}
```

``` text
increase(http_requests_total{status_code=~"5..."}[5m])
```

### Grafana

Connected to Prometheus for operational visualization and alert
evaluation.

### Grafana Alerting

Configured to detect an HTTP 5xx error percentage above **5%**, using a
**1-minute pending period**.

### Contact Point

A local email contact point was configured for alert notifications.

### Docker Volume

Grafana state is persisted at `/var/lib/grafana`.

------------------------------------------------------------------------

## 7. Observability Workflow

``` text
Application Metrics
        |
        v
Prometheus Collection
        |
        v
PromQL Analysis
        |
        v
Grafana Visualization
        |
        v
Alert Detection
        |
        v
Incident Investigation
        |
        v
Recovery
        |
        v
Verification
```

Observability is not only about collecting metrics. The telemetry must
support investigation, decision-making, and operational action.

------------------------------------------------------------------------

## 8. Implementation

### Metrics Collection

The application exposes HTTP request metrics through `/metrics`.
Prometheus was configured to scrape the application.

### Visualization

Grafana was connected to Prometheus as a data source and panels were
built from PromQL queries against `http_requests_total`.

### Error Monitoring

Controlled HTTP 500 responses were generated through the `/error`
endpoint. Prometheus recorded these requests with `status_code="500"`.

### Error Percentage

The 5xx percentage was calculated by comparing failed requests with
total application requests over a five-minute evaluation window.

------------------------------------------------------------------------

## 9. Incident Simulation

A controlled HTTP 500 failure was generated through the application's
`/error` endpoint.

The purpose was to simulate abnormal application behaviour while
retaining control over the test environment.

Prometheus detected the resulting increase in
`http_requests_total{status_code="500"}` and the behaviour was
investigated using PromQL.

------------------------------------------------------------------------

## 10. Investigation & Recovery

The incident investigation followed:

``` text
Detect
  ↓
Investigate metrics
  ↓
Identify HTTP 500 behaviour
  ↓
Evaluate error percentage
  ↓
Alert condition
  ↓
Stop failure injection
  ↓
Verify application health
  ↓
Verify metric recovery
  ↓
Verify alert recovery
```

The application's health endpoint was checked after stopping the failure
injection.

Prometheus was queried over the evaluation window to verify that the 5xx
error rate returned toward normal.

The Grafana alert subsequently returned to **Normal**.

------------------------------------------------------------------------

## 11. Persistence & Infrastructure Verification

Grafana state was separated from the container lifecycle using a Docker
named volume.

Configuration and runtime state were verified with:

``` text
docker compose config
docker compose ps
docker volume ls
docker volume inspect hands-on-practice-devops-observability-lab_grafana-data
```

The Grafana container was recreated using:

``` text
docker compose down
docker compose up -d
```

The previously created `Persistence Test` dashboard remained available
after container recreation.

This verified that Grafana state was stored outside the container
filesystem.

------------------------------------------------------------------------

## 12. Operational Evidence

Evidence is stored in `docs/images/`.

### 12.1 Prometheus Metrics Investigation

![Prometheus Metrics](docs/images/prometheus-metrics.png)

Raw application request metrics grouped by route and HTTP status code.

### 12.2 Grafana Observability Dashboard

![Grafana Dashboard](docs/images/grafana-dashboard.png)

Operational visualization of application request and error behaviour.

### 12.3 Grafana Alert Rule

![Grafana Alert Rule](docs/images/grafana-alert-rule.png)

Alert configuration detecting an HTTP 5xx error percentage above the 5%
threshold.

### 12.4 Incident Investigation and Recovery

![Incident Recovery](docs/images/incident-recovery.png)

Evidence of investigation, recovery, and verification of application and
alert behaviour.

### 12.5 Persistence Test

![Persistence Test](docs/images/persistent-test.png)

Evidence that the Grafana dashboard remained available after container
recreation.

### 12.6 Docker Volume Verification

![Docker Volume Inspection](docs/images/volume-inspect.png)

Infrastructure-level evidence of the persistent Grafana volume mounted
at `/var/lib/grafana`.

------------------------------------------------------------------------

## 13. Results

The project progressed from a basic containerized application to an
observable operational environment.

Implemented capabilities:

-   Application metrics
-   Prometheus collection
-   PromQL investigation
-   Grafana dashboards
-   HTTP error monitoring
-   Calculated 5xx error percentage
-   Grafana-managed alerting
-   Alert contact point
-   Controlled incident simulation
-   Incident recovery
-   Persistent Grafana state
-   Infrastructure verification
-   Git-based change management

------------------------------------------------------------------------

## 14. Lessons Learned

-   Metrics make application behaviour measurable.
-   PromQL turns telemetry into operational information.
-   Error percentage provides better context than raw error counts.
-   Alert thresholds and pending periods define actionable conditions.
-   Monitoring infrastructure also needs persistent state.
-   Incident response can follow **Detect → Investigate → Recover →
    Verify**.
-   Runtime verification is stronger evidence than configuration alone.

------------------------------------------------------------------------

## 15. Limitations & Possible Improvements

### Current limitations

-   Single application instance
-   Local Docker environment
-   No centralized log aggregation
-   No distributed tracing
-   No high-availability monitoring architecture
-   Limited application metrics
-   Local notification configuration

### Possible improvements

-   Add structured application logging
-   Introduce Loki for log aggregation
-   Add latency and availability metrics
-   Add container/resource monitoring
-   Introduce Alertmanager
-   Add CI validation for monitoring configuration
-   Deploy the stack to Kubernetes
-   Introduce infrastructure-as-code

------------------------------------------------------------------------

## Project Status

**Foundational observability workflow completed.**

Docker → Docker Compose → Prometheus → PromQL → Grafana → Alerting →
Incident Investigation → Recovery → Persistence → Verification → Git
