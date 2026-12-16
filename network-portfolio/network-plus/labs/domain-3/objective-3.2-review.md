# Objective 3.2 — Network Operations
Original study material aligned to N10-009 objectives version 5.0.
## Technical reference
| Concept | Function |
|---|---|
| SNMP polling | Simple Network Management Protocol polling retrieves managed object values periodically. |
| SNMP trap | A trap is an asynchronous notification from an SNMP agent. |
| MIB | A management information base defines managed objects and their identifiers. |
| SNMPv3 authPriv | SNMPv3 authPriv provides authentication and privacy. |
| Flow data | Flow records summarize traffic conversations and volume. |
| Packet capture | Packet capture records packet-level evidence for protocol analysis. |
| Baseline metrics | A baseline establishes expected behavior for comparison. |
| Anomaly alert | Anomaly alerts identify deviations from expected metrics. |
| Syslog collector | A syslog collector receives and stores device event messages. |
| SIEM | Security information and event management correlates security events. |
| API integration | An application programming interface exposes structured programmatic operations. |
| Port mirroring | Port mirroring copies selected traffic to a monitoring destination. |
| Ad hoc discovery | Ad hoc discovery runs on demand. |
| Scheduled discovery | Scheduled discovery repeats automatically at configured intervals. |
| Availability monitoring | Availability monitoring checks service reachability or health. |
| Performance monitoring | Performance monitoring measures service quality and resource behavior. |
| Configuration monitoring | Configuration monitoring compares device settings against expected state. |
| Read-only SNMP access | Read-only access restricts permitted operations; v2c community strings do not encrypt traffic. |
| SNMPv3 authNoPriv | authNoPriv authenticates messages but does not encrypt their contents. |
| Traffic analysis | Traffic analysis identifies usage patterns and traffic composition. |
| Counter delta | Subtracting counter readings gives interval volume when no reset or wrap occurs. |
| Capture filter | Capture filters restrict which packets are recorded. |

## Practice and explanations

### n10-rc4-3.2-01 — application

An administrator needs to collect interface octet counters every five minutes. Which resource or method best fits?

- **Incorrect: SNMP trap** — A trap is an asynchronous notification from an SNMP agent. SNMP trap does not specifically satisfy the requested task: collect interface octet counters every five minutes.
- **Correct: SNMP polling** — Simple Network Management Protocol polling retrieves managed object values periodically.
- **Incorrect: Packet capture** — Packet capture records packet-level evidence for protocol analysis. Packet capture does not specifically satisfy the requested task: collect interface octet counters every five minutes.
- **Incorrect: Syslog collection** — Syslog collection does not specifically satisfy the requested task: collect interface octet counters every five minutes.

### n10-rc4-3.2-02 — application

An administrator needs to receive an unsolicited notification when an interface goes down. Which resource or method best fits?

- **Incorrect: Scheduled discovery** — Scheduled discovery repeats automatically at configured intervals. Scheduled discovery does not specifically satisfy the requested task: receive an unsolicited notification when an interface goes down.
- **Incorrect: Flow export** — Flow export does not specifically satisfy the requested task: receive an unsolicited notification when an interface goes down.
- **Correct: SNMP trap** — A trap is an asynchronous notification from an SNMP agent.
- **Incorrect: SNMP polling** — Simple Network Management Protocol polling retrieves managed object values periodically. SNMP polling does not specifically satisfy the requested task: receive an unsolicited notification when an interface goes down.

### n10-rc4-3.2-03 — application

An administrator needs to identify the meaning and structure of a managed object identifier. Which resource or method best fits?

- **Incorrect: Syslog message** — Syslog message does not specifically satisfy the requested task: identify the meaning and structure of a managed object identifier.
- **Correct: MIB** — A management information base defines managed objects and their identifiers.
- **Incorrect: Flow record** — Flow record does not specifically satisfy the requested task: identify the meaning and structure of a managed object identifier.
- **Incorrect: Community string** — Community string does not specifically satisfy the requested task: identify the meaning and structure of a managed object identifier.

### n10-rc4-3.2-04 — application

An administrator needs to require authenticated and encrypted SNMP monitoring. Which resource or method best fits?

- **Correct: SNMPv3 authPriv** — SNMPv3 authPriv provides authentication and privacy.
- **Incorrect: SNMPv3 noAuthNoPriv** — SNMPv3 noAuthNoPriv does not specifically satisfy the requested task: require authenticated and encrypted SNMP monitoring.
- **Incorrect: SNMPv3 authNoPriv** — authNoPriv authenticates messages but does not encrypt their contents. SNMPv3 authNoPriv does not specifically satisfy the requested task: require authenticated and encrypted SNMP monitoring.
- **Incorrect: SNMPv2c read-only** — SNMPv2c read-only does not specifically satisfy the requested task: require authenticated and encrypted SNMP monitoring.

### n10-rc4-3.2-05 — application

An administrator needs to identify top source and destination conversations by transferred bytes without collecting payloads. Which resource or method best fits?

- **Incorrect: Packet capture** — Packet capture records packet-level evidence for protocol analysis. Packet capture does not specifically satisfy the requested task: identify top source and destination conversations by transferred bytes without collecting payloads.
- **Incorrect: Wireless survey** — Wireless survey does not specifically satisfy the requested task: identify top source and destination conversations by transferred bytes without collecting payloads.
- **Correct: Flow data** — Flow records summarize traffic conversations and volume.
- **Incorrect: Configuration backup** — Configuration backup does not specifically satisfy the requested task: identify top source and destination conversations by transferred bytes without collecting payloads.

### n10-rc4-3.2-06 — application

An administrator needs to inspect TCP flags and retransmitted segments during a failed connection. Which resource or method best fits?

- **Incorrect: SNMP availability poll** — SNMP availability poll does not specifically satisfy the requested task: inspect TCP flags and retransmitted segments during a failed connection.
- **Correct: Packet capture** — Packet capture records packet-level evidence for protocol analysis.
- **Incorrect: Asset inventory** — Asset inventories track hardware and software holdings. Asset inventory does not specifically satisfy the requested task: inspect TCP flags and retransmitted segments during a failed connection.
- **Incorrect: Flow summary** — Flow summary does not specifically satisfy the requested task: inspect TCP flags and retransmitted segments during a failed connection.

### n10-rc4-3.2-07 — application

An administrator needs to determine whether current utilization is unusual for this time of day. Which resource or method best fits?

- **Correct: Baseline metrics** — A baseline establishes expected behavior for comparison.
- **Incorrect: Asset inventory** — Asset inventories track hardware and software holdings. Asset inventory does not specifically satisfy the requested task: determine whether current utilization is unusual for this time of day.
- **Incorrect: Golden configuration** — Golden configuration does not specifically satisfy the requested task: determine whether current utilization is unusual for this time of day.
- **Incorrect: SLA alone** — SLA alone does not specifically satisfy the requested task: determine whether current utilization is unusual for this time of day.

### n10-rc4-3.2-08 — application

An administrator needs to notify administrators when measured latency departs from normal behavior. Which resource or method best fits?

- **Incorrect: Scheduled discovery** — Scheduled discovery repeats automatically at configured intervals. Scheduled discovery does not specifically satisfy the requested task: notify administrators when measured latency departs from normal behavior.
- **Incorrect: Configuration backup** — Configuration backup does not specifically satisfy the requested task: notify administrators when measured latency departs from normal behavior.
- **Incorrect: License audit** — License audit does not specifically satisfy the requested task: notify administrators when measured latency departs from normal behavior.
- **Correct: Anomaly alert** — Anomaly alerts identify deviations from expected metrics.

### n10-rc4-3.2-09 — application

An administrator needs to centralize timestamped messages from routers and switches. Which resource or method best fits?

- **Incorrect: Flow collector** — Flow collector does not specifically satisfy the requested task: centralize timestamped messages from routers and switches.
- **Incorrect: IPAM** — IP address management tracks address allocations and subnets. IPAM does not specifically satisfy the requested task: centralize timestamped messages from routers and switches.
- **Correct: Syslog collector** — A syslog collector receives and stores device event messages.
- **Incorrect: Packet broker** — Packet broker does not specifically satisfy the requested task: centralize timestamped messages from routers and switches.

### n10-rc4-3.2-10 — application

An administrator needs to correlate firewall denials and authentication failures across multiple systems. Which resource or method best fits?

- **Correct: SIEM** — Security information and event management correlates security events.
- **Incorrect: Cable tester** — Cable tester does not specifically satisfy the requested task: correlate firewall denials and authentication failures across multiple systems.
- **Incorrect: SNMP agent** — SNMP agent does not specifically satisfy the requested task: correlate firewall denials and authentication failures across multiple systems.
- **Incorrect: IPAM** — IP address management tracks address allocations and subnets. IPAM does not specifically satisfy the requested task: correlate firewall denials and authentication failures across multiple systems.

### n10-rc4-3.2-11 — application

An administrator needs to retrieve controller statistics programmatically using documented endpoints. Which resource or method best fits?

- **Correct: API integration** — An application programming interface exposes structured programmatic operations.
- **Incorrect: SNMP trap** — A trap is an asynchronous notification from an SNMP agent. SNMP trap does not specifically satisfy the requested task: retrieve controller statistics programmatically using documented endpoints.
- **Incorrect: Console session** — Console session does not specifically satisfy the requested task: retrieve controller statistics programmatically using documented endpoints.
- **Incorrect: Port mirroring** — Port mirroring copies selected traffic to a monitoring destination. Port mirroring does not specifically satisfy the requested task: retrieve controller statistics programmatically using documented endpoints.

### n10-rc4-3.2-12 — application

An administrator needs to copy switch-port traffic to an analyzer without inserting an inline device. Which resource or method best fits?

- **Incorrect: Flow export** — Flow export does not specifically satisfy the requested task: copy switch-port traffic to an analyzer without inserting an inline device.
- **Incorrect: Syslog forwarding** — Syslog forwarding does not specifically satisfy the requested task: copy switch-port traffic to an analyzer without inserting an inline device.
- **Incorrect: SNMP polling** — Simple Network Management Protocol polling retrieves managed object values periodically. SNMP polling does not specifically satisfy the requested task: copy switch-port traffic to an analyzer without inserting an inline device.
- **Correct: Port mirroring** — Port mirroring copies selected traffic to a monitoring destination.

### n10-rc4-3.2-13 — application

An administrator needs to identify connected devices immediately after an unexpected network change. Which resource or method best fits?

- **Incorrect: Scheduled discovery** — Scheduled discovery repeats automatically at configured intervals. Scheduled discovery does not specifically satisfy the requested task: identify connected devices immediately after an unexpected network change.
- **Incorrect: Configuration monitoring** — Configuration monitoring compares device settings against expected state. Configuration monitoring does not specifically satisfy the requested task: identify connected devices immediately after an unexpected network change.
- **Incorrect: Performance monitoring** — Performance monitoring measures service quality and resource behavior. Performance monitoring does not specifically satisfy the requested task: identify connected devices immediately after an unexpected network change.
- **Correct: Ad hoc discovery** — Ad hoc discovery runs on demand.

### n10-rc4-3.2-14 — application

An administrator needs to detect newly connected devices during a recurring nightly scan. Which resource or method best fits?

- **Incorrect: Packet capture** — Packet capture records packet-level evidence for protocol analysis. Packet capture does not specifically satisfy the requested task: detect newly connected devices during a recurring nightly scan.
- **Incorrect: Ad hoc discovery** — Ad hoc discovery runs on demand. Ad hoc discovery does not specifically satisfy the requested task: detect newly connected devices during a recurring nightly scan.
- **Correct: Scheduled discovery** — Scheduled discovery repeats automatically at configured intervals.
- **Incorrect: Manual inventory** — Manual inventory does not specifically satisfy the requested task: detect newly connected devices during a recurring nightly scan.

### n10-rc4-3.2-15 — application

An administrator needs to detect whether a service endpoint stops responding to health checks. Which resource or method best fits?

- **Incorrect: Flow analysis** — Flow analysis does not specifically satisfy the requested task: detect whether a service endpoint stops responding to health checks.
- **Incorrect: Configuration monitoring** — Configuration monitoring compares device settings against expected state. Configuration monitoring does not specifically satisfy the requested task: detect whether a service endpoint stops responding to health checks.
- **Correct: Availability monitoring** — Availability monitoring checks service reachability or health.
- **Incorrect: License monitoring** — License monitoring does not specifically satisfy the requested task: detect whether a service endpoint stops responding to health checks.

### n10-rc4-3.2-16 — application

An administrator needs to track latency, throughput and packet loss over time. Which resource or method best fits?

- **Correct: Performance monitoring** — Performance monitoring measures service quality and resource behavior.
- **Incorrect: Availability-only monitoring** — Availability-only monitoring does not specifically satisfy the requested task: track latency, throughput and packet loss over time.
- **Incorrect: Configuration monitoring** — Configuration monitoring compares device settings against expected state. Configuration monitoring does not specifically satisfy the requested task: track latency, throughput and packet loss over time.
- **Incorrect: Asset discovery** — Asset discovery does not specifically satisfy the requested task: track latency, throughput and packet loss over time.

### n10-rc4-3.2-17 — application

An administrator needs to detect an unauthorized change to an interface VLAN. Which resource or method best fits?

- **Incorrect: Flow analysis** — Flow analysis does not specifically satisfy the requested task: detect an unauthorized change to an interface VLAN.
- **Incorrect: Wireless survey** — Wireless survey does not specifically satisfy the requested task: detect an unauthorized change to an interface VLAN.
- **Correct: Configuration monitoring** — Configuration monitoring compares device settings against expected state.
- **Incorrect: Availability monitoring** — Availability monitoring checks service reachability or health. Availability monitoring does not specifically satisfy the requested task: detect an unauthorized change to an interface VLAN.

### n10-rc4-3.2-18 — application

An administrator needs to allow a legacy monitoring station to retrieve but not modify managed values. Which resource or method best fits?

- **Incorrect: Read-write SNMP access** — Read-write SNMP access does not specifically satisfy the requested task: allow a legacy monitoring station to retrieve but not modify managed values.
- **Incorrect: SNMP trap receiver** — SNMP trap receiver does not specifically satisfy the requested task: allow a legacy monitoring station to retrieve but not modify managed values.
- **Correct: Read-only SNMP access** — Read-only access restricts permitted operations; v2c community strings do not encrypt traffic.
- **Incorrect: Port mirror** — Port mirror does not specifically satisfy the requested task: allow a legacy monitoring station to retrieve but not modify managed values.

### n10-rc4-3.2-19 — application

An administrator needs to authenticate SNMP messages without requiring encryption in a lab. Which resource or method best fits?

- **Incorrect: noAuthNoPriv** — noAuthNoPriv does not specifically satisfy the requested task: authenticate SNMP messages without requiring encryption in a lab.
- **Correct: SNMPv3 authNoPriv** — authNoPriv authenticates messages but does not encrypt their contents.
- **Incorrect: SNMPv2c community** — SNMPv2c community does not specifically satisfy the requested task: authenticate SNMP messages without requiring encryption in a lab.
- **Incorrect: authPriv** — authPriv does not specifically satisfy the requested task: authenticate SNMP messages without requiring encryption in a lab.

### n10-rc4-3.2-20 — application

An administrator needs to determine which application conversations dominate WAN bandwidth. Which resource or method best fits?

- **Correct: Traffic analysis** — Traffic analysis identifies usage patterns and traffic composition.
- **Incorrect: Availability monitoring** — Availability monitoring checks service reachability or health. Availability monitoring does not specifically satisfy the requested task: determine which application conversations dominate WAN bandwidth.
- **Incorrect: Warranty tracking** — Warranty tracking does not specifically satisfy the requested task: determine which application conversations dominate WAN bandwidth.
- **Incorrect: Configuration monitoring** — Configuration monitoring compares device settings against expected state. Configuration monitoring does not specifically satisfy the requested task: determine which application conversations dominate WAN bandwidth.

### n10-rc4-3.2-21 — application

An administrator needs to calculate traffic volume between two successive cumulative counter readings. Which resource or method best fits?

- **Incorrect: Interface uptime** — Interface uptime does not specifically satisfy the requested task: calculate traffic volume between two successive cumulative counter readings.
- **Incorrect: Counter average** — Counter average does not specifically satisfy the requested task: calculate traffic volume between two successive cumulative counter readings.
- **Correct: Counter delta** — Subtracting counter readings gives interval volume when no reset or wrap occurs.
- **Incorrect: Latest counter alone** — Latest counter alone does not specifically satisfy the requested task: calculate traffic volume between two successive cumulative counter readings.

### n10-rc4-3.2-22 — application

An administrator needs to limit a diagnostic capture to traffic involving one test host. Which resource or method best fits?

- **Correct: Capture filter** — Capture filters restrict which packets are recorded.
- **Incorrect: SNMP community** — SNMP community does not specifically satisfy the requested task: limit a diagnostic capture to traffic involving one test host.
- **Incorrect: Display filter** — Display filter does not specifically satisfy the requested task: limit a diagnostic capture to traffic involving one test host.
- **Incorrect: Syslog severity** — Syslog severity does not specifically satisfy the requested task: limit a diagnostic capture to traffic involving one test host.

### n10-rc4-r3-3.2-03 — application

A monitoring system receives link-down traps but cannot graph utilization. The switch responds to SNMPv3 requests. What should be added?

- **Correct: Periodic polling of interface octet counters** — Counter differences over measured intervals provide traffic rates.
- **Incorrect: A one-time device discovery scan** — Discovery identifies devices but does not establish a time series.
- **Incorrect: A longer syslog retention period** — Log retention preserves events but does not collect missing counter samples.
- **Incorrect: More link-down trap destinations** — Link-state traps report events, not continuous utilization.

### n10-rc4-r3-3.2-04 — analysis

A WAN link averages 40% utilization in five-minute graphs, yet voice loss coincides with output drops. Which evidence best tests for microbursts?

- **Incorrect: A list of DNS queries** — DNS queries do not measure queue occupancy.
- **Correct: Short-interval queue and utilization telemetry** — Short sampling intervals and queue statistics can expose bursts hidden by averages.
- **Incorrect: An inventory of interface descriptions** — Descriptions identify interfaces but not traffic bursts.
- **Incorrect: A daily average bandwidth report** — Daily averages hide even more short-lived peaks.

### n10-rc4-r3-3.2-05 — application

A security policy prohibits plaintext monitoring credentials and requires integrity and confidentiality. Which SNMP configuration satisfies it?

- **Incorrect: SNMPv3 noAuthNoPriv** — noAuthNoPriv provides neither required protection.
- **Incorrect: SNMPv2c with a long community string** — SNMPv2c community strings lack cryptographic confidentiality.
- **Incorrect: SNMPv3 authNoPriv** — authNoPriv authenticates but does not encrypt payloads.
- **Correct: SNMPv3 authPriv** — authPriv provides authentication and encryption.

### n10-rc4-3.2-26 — comprehension

Which operational task is the best match for SNMPv3 authPriv?

- **Incorrect: Authenticate SNMP messages without requiring encryption in a lab** — This task is better matched to SNMPv3 authNoPriv. authNoPriv authenticates messages but does not encrypt their contents.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Correct: Require authenticated and encrypted SNMP monitoring** — SNMPv3 authPriv provides authentication and privacy.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.

### n10-rc4-3.2-27 — comprehension

Which operational task is the best match for Flow data?

- **Incorrect: Inspect TCP flags and retransmitted segments during a failed connection** — This task is better matched to Packet capture. Packet capture records packet-level evidence for protocol analysis.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Correct: Identify top source and destination conversations by transferred bytes without collecting payloads** — Flow records summarize traffic conversations and volume.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.

### n10-rc4-3.2-28 — comprehension

Which operational task is the best match for Packet capture?

- **Correct: Inspect TCP flags and retransmitted segments during a failed connection** — Packet capture records packet-level evidence for protocol analysis.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Incorrect: Identify the meaning and structure of a managed object identifier** — This task is better matched to MIB. A management information base defines managed objects and their identifiers.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.

### n10-rc4-3.2-29 — comprehension

Which operational task is the best match for Baseline metrics?

- **Correct: Determine whether current utilization is unusual for this time of day** — A baseline establishes expected behavior for comparison.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Incorrect: Identify the meaning and structure of a managed object identifier** — This task is better matched to MIB. A management information base defines managed objects and their identifiers.

### n10-rc4-3.2-30 — comprehension

Which operational task is the best match for Anomaly alert?

- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Correct: Notify administrators when measured latency departs from normal behavior** — Anomaly alerts identify deviations from expected metrics.
- **Incorrect: Detect newly connected devices during a recurring nightly scan** — This task is better matched to Scheduled discovery. Scheduled discovery repeats automatically at configured intervals.

### n10-rc4-3.2-31 — comprehension

Which operational task is the best match for Syslog collector?

- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Incorrect: Identify the meaning and structure of a managed object identifier** — This task is better matched to MIB. A management information base defines managed objects and their identifiers.
- **Correct: Centralize timestamped messages from routers and switches** — A syslog collector receives and stores device event messages.

### n10-rc4-3.2-32 — comprehension

Which operational task is the best match for SIEM?

- **Correct: Correlate firewall denials and authentication failures across multiple systems** — Security information and event management correlates security events.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Incorrect: Identify the meaning and structure of a managed object identifier** — This task is better matched to MIB. A management information base defines managed objects and their identifiers.

### n10-rc4-3.2-33 — comprehension

Which operational task is the best match for API integration?

- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Correct: Retrieve controller statistics programmatically using documented endpoints** — An application programming interface exposes structured programmatic operations.
- **Incorrect: Copy switch-port traffic to an analyzer without inserting an inline device** — This task is better matched to Port mirroring. Port mirroring copies selected traffic to a monitoring destination.

### n10-rc4-3.2-34 — comprehension

Which operational task is the best match for Port mirroring?

- **Correct: Copy switch-port traffic to an analyzer without inserting an inline device** — Port mirroring copies selected traffic to a monitoring destination.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Incorrect: Identify the meaning and structure of a managed object identifier** — This task is better matched to MIB. A management information base defines managed objects and their identifiers.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.

### n10-rc4-3.2-35 — comprehension

Which operational task is the best match for Ad hoc discovery?

- **Incorrect: Detect an unauthorized change to an interface VLAN** — This task is better matched to Configuration monitoring. Configuration monitoring compares device settings against expected state.
- **Correct: Identify connected devices immediately after an unexpected network change** — Ad hoc discovery runs on demand.
- **Incorrect: Detect newly connected devices during a recurring nightly scan** — This task is better matched to Scheduled discovery. Scheduled discovery repeats automatically at configured intervals.
- **Incorrect: Track latency, throughput and packet loss over time** — This task is better matched to Performance monitoring. Performance monitoring measures service quality and resource behavior.

### n10-rc4-3.2-36 — comprehension

Which operational task is the best match for Scheduled discovery?

- **Incorrect: Identify connected devices immediately after an unexpected network change** — This task is better matched to Ad hoc discovery. Ad hoc discovery runs on demand.
- **Incorrect: Inspect TCP flags and retransmitted segments during a failed connection** — This task is better matched to Packet capture. Packet capture records packet-level evidence for protocol analysis.
- **Correct: Detect newly connected devices during a recurring nightly scan** — Scheduled discovery repeats automatically at configured intervals.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.

### n10-rc4-3.2-37 — comprehension

Which operational task is the best match for Availability monitoring?

- **Incorrect: Detect an unauthorized change to an interface VLAN** — This task is better matched to Configuration monitoring. Configuration monitoring compares device settings against expected state.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Correct: Detect whether a service endpoint stops responding to health checks** — Availability monitoring checks service reachability or health.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.

### n10-rc4-3.2-38 — comprehension

Which operational task is the best match for Performance monitoring?

- **Correct: Track latency, throughput and packet loss over time** — Performance monitoring measures service quality and resource behavior.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Incorrect: Detect an unauthorized change to an interface VLAN** — This task is better matched to Configuration monitoring. Configuration monitoring compares device settings against expected state.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.

### n10-rc4-3.2-39 — comprehension

Which operational task is the best match for Configuration monitoring?

- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Correct: Detect an unauthorized change to an interface VLAN** — Configuration monitoring compares device settings against expected state.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Incorrect: Detect whether a service endpoint stops responding to health checks** — This task is better matched to Availability monitoring. Availability monitoring checks service reachability or health.

### n10-rc4-3.2-40 — comprehension

Which operational task is the best match for Read-only SNMP access?

- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Correct: Allow a legacy monitoring station to retrieve but not modify managed values** — Read-only access restricts permitted operations; v2c community strings do not encrypt traffic.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Incorrect: Identify the meaning and structure of a managed object identifier** — This task is better matched to MIB. A management information base defines managed objects and their identifiers.

### n10-rc4-3.2-41 — comprehension

Which operational task is the best match for SNMPv3 authNoPriv?

- **Correct: Authenticate SNMP messages without requiring encryption in a lab** — authNoPriv authenticates messages but does not encrypt their contents.
- **Incorrect: Identify the meaning and structure of a managed object identifier** — This task is better matched to MIB. A management information base defines managed objects and their identifiers.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.

### n10-rc4-3.2-42 — comprehension

Which operational task is the best match for Traffic analysis?

- **Incorrect: Detect an unauthorized change to an interface VLAN** — This task is better matched to Configuration monitoring. Configuration monitoring compares device settings against expected state.
- **Correct: Determine which application conversations dominate WAN bandwidth** — Traffic analysis identifies usage patterns and traffic composition.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Incorrect: Detect whether a service endpoint stops responding to health checks** — This task is better matched to Availability monitoring. Availability monitoring checks service reachability or health.

### n10-rc4-3.2-43 — comprehension

Which operational task is the best match for Counter delta?

- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.
- **Correct: Calculate traffic volume between two successive cumulative counter readings** — Subtracting counter readings gives interval volume when no reset or wrap occurs.
- **Incorrect: Identify the meaning and structure of a managed object identifier** — This task is better matched to MIB. A management information base defines managed objects and their identifiers.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.

### n10-rc4-3.2-44 — comprehension

Which operational task is the best match for Capture filter?

- **Correct: Limit a diagnostic capture to traffic involving one test host** — Capture filters restrict which packets are recorded.
- **Incorrect: Identify the meaning and structure of a managed object identifier** — This task is better matched to MIB. A management information base defines managed objects and their identifiers.
- **Incorrect: Receive an unsolicited notification when an interface goes down** — This task is better matched to SNMP trap. A trap is an asynchronous notification from an SNMP agent.
- **Incorrect: Collect interface octet counters every five minutes** — This task is better matched to SNMP polling. Simple Network Management Protocol polling retrieves managed object values periodically.

### n10-rc4-3.2-45 — analysis

A 64-bit interface counter increases by 15000000 bytes in 60 seconds without reset. What is average throughput?

- **Incorrect: 120 Mbps** — This omits division by the interval.
- **Incorrect: 250 kbps** — This is bytes per second, not bits per second.
- **Correct: 2 Mbps** — 15000000 × 8 / 60 = 2000000 bits/s.
- **Incorrect: 15 Mbps** — This treats the byte delta as a bit rate.

