# Objective 3.3 — Network Operations
Original study material aligned to N10-009 objectives version 5.0.
## Technical reference
| Concept | Function |
|---|---|
| RPO | Recovery point objective defines the acceptable recovery-point gap. |
| RTO | Recovery time objective defines the restoration time target. |
| MTTR | Mean time to repair averages repair durations. |
| MTBF | Mean time between failures measures reliability over operating intervals. |
| Cold site | A cold site generally requires substantial setup before service restoration. |
| Warm site | A warm site has partial readiness and requires activation or restoration. |
| Hot site | A hot site is maintained at high readiness for rapid recovery. |
| Active-active | Active-active nodes both serve workload during normal operation. |
| Active-passive | Active-passive uses a standby that does not normally serve the protected workload. |
| Tabletop exercise | A tabletop exercise rehearses procedures through discussion. |
| Validation test | Validation tests demonstrate recovery capabilities through execution. |

## Practice and explanations

### n10-rc4-3.3-01 — application

An administrator needs to specify the maximum acceptable amount of data loss measured in time. Which resource or method best fits?

- **Correct: RPO** — Recovery point objective defines the acceptable recovery-point gap.
- **Incorrect: MTBF** — Mean time between failures measures reliability over operating intervals. MTBF does not specifically satisfy the requested task: specify the maximum acceptable amount of data loss measured in time.
- **Incorrect: MTTR** — Mean time to repair averages repair durations. MTTR does not specifically satisfy the requested task: specify the maximum acceptable amount of data loss measured in time.
- **Incorrect: RTO** — Recovery time objective defines the restoration time target. RTO does not specifically satisfy the requested task: specify the maximum acceptable amount of data loss measured in time.

### n10-rc4-3.3-02 — application

An administrator needs to specify the maximum targeted service restoration time after disruption. Which resource or method best fits?

- **Correct: RTO** — Recovery time objective defines the restoration time target.
- **Incorrect: RPO** — Recovery point objective defines the acceptable recovery-point gap. RPO does not specifically satisfy the requested task: specify the maximum targeted service restoration time after disruption.
- **Incorrect: Backup retention** — Backup retention does not specifically satisfy the requested task: specify the maximum targeted service restoration time after disruption.
- **Incorrect: MTBF** — Mean time between failures measures reliability over operating intervals. MTBF does not specifically satisfy the requested task: specify the maximum targeted service restoration time after disruption.

### n10-rc4-3.3-03 — application

An administrator needs to measure the average time required to repair failed equipment. Which resource or method best fits?

- **Correct: MTTR** — Mean time to repair averages repair durations.
- **Incorrect: RTO** — Recovery time objective defines the restoration time target. RTO does not specifically satisfy the requested task: measure the average time required to repair failed equipment.
- **Incorrect: MTBF** — Mean time between failures measures reliability over operating intervals. MTBF does not specifically satisfy the requested task: measure the average time required to repair failed equipment.
- **Incorrect: RPO** — Recovery point objective defines the acceptable recovery-point gap. RPO does not specifically satisfy the requested task: measure the average time required to repair failed equipment.

### n10-rc4-3.3-04 — application

An administrator needs to measure average operating time between failures of repairable equipment. Which resource or method best fits?

- **Incorrect: RPO** — Recovery point objective defines the acceptable recovery-point gap. RPO does not specifically satisfy the requested task: measure average operating time between failures of repairable equipment.
- **Incorrect: MTTR** — Mean time to repair averages repair durations. MTTR does not specifically satisfy the requested task: measure average operating time between failures of repairable equipment.
- **Incorrect: RTO** — Recovery time objective defines the restoration time target. RTO does not specifically satisfy the requested task: measure average operating time between failures of repairable equipment.
- **Correct: MTBF** — Mean time between failures measures reliability over operating intervals.

### n10-rc4-3.3-05 — application

An administrator needs to select a recovery location with basic facilities but equipment must be installed. Which resource or method best fits?

- **Incorrect: Hot site** — A hot site is maintained at high readiness for rapid recovery. Hot site does not specifically satisfy the requested task: select a recovery location with basic facilities but equipment must be installed.
- **Correct: Cold site** — A cold site generally requires substantial setup before service restoration.
- **Incorrect: Warm site** — A warm site has partial readiness and requires activation or restoration. Warm site does not specifically satisfy the requested task: select a recovery location with basic facilities but equipment must be installed.
- **Incorrect: Active-active cluster** — Active-active cluster does not specifically satisfy the requested task: select a recovery location with basic facilities but equipment must be installed.

### n10-rc4-3.3-06 — application

An administrator needs to select a recovery location with equipment prepared but additional restoration required. Which resource or method best fits?

- **Correct: Warm site** — A warm site has partial readiness and requires activation or restoration.
- **Incorrect: Cold site** — A cold site generally requires substantial setup before service restoration. Cold site does not specifically satisfy the requested task: select a recovery location with equipment prepared but additional restoration required.
- **Incorrect: Active-active cluster** — Active-active cluster does not specifically satisfy the requested task: select a recovery location with equipment prepared but additional restoration required.
- **Incorrect: Hot site** — A hot site is maintained at high readiness for rapid recovery. Hot site does not specifically satisfy the requested task: select a recovery location with equipment prepared but additional restoration required.

### n10-rc4-3.3-07 — application

An administrator needs to select a fully equipped recovery location maintained for rapid activation. Which resource or method best fits?

- **Correct: Hot site** — A hot site is maintained at high readiness for rapid recovery.
- **Incorrect: Warm site** — A warm site has partial readiness and requires activation or restoration. Warm site does not specifically satisfy the requested task: select a fully equipped recovery location maintained for rapid activation.
- **Incorrect: Cold site** — A cold site generally requires substantial setup before service restoration. Cold site does not specifically satisfy the requested task: select a fully equipped recovery location maintained for rapid activation.
- **Incorrect: Unprepared office** — Unprepared office does not specifically satisfy the requested task: select a fully equipped recovery location maintained for rapid activation.

### n10-rc4-3.3-08 — application

An administrator needs to keep two service nodes processing production traffic simultaneously. Which resource or method best fits?

- **Incorrect: Offline backup** — Offline backup does not specifically satisfy the requested task: keep two service nodes processing production traffic simultaneously.
- **Correct: Active-active** — Active-active nodes both serve workload during normal operation.
- **Incorrect: Cold site** — A cold site generally requires substantial setup before service restoration. Cold site does not specifically satisfy the requested task: keep two service nodes processing production traffic simultaneously.
- **Incorrect: Active-passive** — Active-passive uses a standby that does not normally serve the protected workload. Active-passive does not specifically satisfy the requested task: keep two service nodes processing production traffic simultaneously.

### n10-rc4-3.3-09 — application

An administrator needs to keep a standby node ready to assume workload after primary failure. Which resource or method best fits?

- **Correct: Active-passive** — Active-passive uses a standby that does not normally serve the protected workload.
- **Incorrect: Cold site** — A cold site generally requires substantial setup before service restoration. Cold site does not specifically satisfy the requested task: keep a standby node ready to assume workload after primary failure.
- **Incorrect: Round-robin active cluster** — Round-robin active cluster does not specifically satisfy the requested task: keep a standby node ready to assume workload after primary failure.
- **Incorrect: Active-active** — Active-active nodes both serve workload during normal operation. Active-active does not specifically satisfy the requested task: keep a standby node ready to assume workload after primary failure.

### n10-rc4-3.3-10 — application

An administrator needs to discuss incident roles and recovery decisions without disrupting production. Which resource or method best fits?

- **Incorrect: Production failover** — Production failover does not specifically satisfy the requested task: discuss incident roles and recovery decisions without disrupting production.
- **Incorrect: Validation test** — Validation tests demonstrate recovery capabilities through execution. Validation test does not specifically satisfy the requested task: discuss incident roles and recovery decisions without disrupting production.
- **Incorrect: Backup restoration** — Backup restoration does not specifically satisfy the requested task: discuss incident roles and recovery decisions without disrupting production.
- **Correct: Tabletop exercise** — A tabletop exercise rehearses procedures through discussion.

### n10-rc4-3.3-11 — application

An administrator needs to actually restore a backup into an isolated environment and verify application function. Which resource or method best fits?

- **Incorrect: Tabletop exercise** — A tabletop exercise rehearses procedures through discussion. Tabletop exercise does not specifically satisfy the requested task: actually restore a backup into an isolated environment and verify application function.
- **Correct: Validation test** — Validation tests demonstrate recovery capabilities through execution.
- **Incorrect: Asset inventory** — Asset inventories track hardware and software holdings. Asset inventory does not specifically satisfy the requested task: actually restore a backup into an isolated environment and verify application function.
- **Incorrect: SLA review** — SLA review does not specifically satisfy the requested task: actually restore a backup into an isolated environment and verify application function.

### n10-rc4-r3-3.3-06 — analysis

A database fails at 14:00. Its last recoverable transaction is at 13:48 and service resumes at 15:10. The RPO is 15 minutes and RTO is 60 minutes. Which assessment is correct?

- **Incorrect: Both missed** — Only the restoration-time target was missed.
- **Incorrect: Both met** — The 70-minute outage exceeds the RTO.
- **Incorrect: RPO missed; RTO met** — The 12-minute gap meets the RPO, not the RTO.
- **Correct: RPO met; RTO missed** — The recovery-point gap is 12 minutes and outage is 70 minutes.

### n10-rc4-r3-3.3-07 — application

A company requires service restoration within minutes after losing its primary site. The alternate site has synchronized data and running servers but does not serve requests until failover. Which design is described?

- **Correct: Hot site with active-passive operation** — The alternate is operationally ready but passive until failover.
- **Incorrect: Active-active load sharing** — The alternate is not currently serving requests.
- **Incorrect: Cold site with active-active operation** — A cold site lacks ready infrastructure and active-active serves from both sites.
- **Incorrect: Warm site with no replicated data** — A warm site generally requires additional preparation; this site is already running.

### n10-rc4-3.3-14 — comprehension

Which operational task is the best match for MTTR?

- **Correct: Measure the average time required to repair failed equipment** — Mean time to repair averages repair durations.
- **Incorrect: Specify the maximum targeted service restoration time after disruption** — This task is better matched to RTO. Recovery time objective defines the restoration time target.
- **Incorrect: Measure average operating time between failures of repairable equipment** — This task is better matched to MTBF. Mean time between failures measures reliability over operating intervals.
- **Incorrect: Specify the maximum acceptable amount of data loss measured in time** — This task is better matched to RPO. Recovery point objective defines the acceptable recovery-point gap.

### n10-rc4-3.3-15 — comprehension

Which operational task is the best match for MTBF?

- **Incorrect: Specify the maximum acceptable amount of data loss measured in time** — This task is better matched to RPO. Recovery point objective defines the acceptable recovery-point gap.
- **Correct: Measure average operating time between failures of repairable equipment** — Mean time between failures measures reliability over operating intervals.
- **Incorrect: Specify the maximum targeted service restoration time after disruption** — This task is better matched to RTO. Recovery time objective defines the restoration time target.
- **Incorrect: Measure the average time required to repair failed equipment** — This task is better matched to MTTR. Mean time to repair averages repair durations.

### n10-rc4-3.3-16 — comprehension

Which operational task is the best match for Cold site?

- **Correct: Select a recovery location with basic facilities but equipment must be installed** — A cold site generally requires substantial setup before service restoration.
- **Incorrect: Select a recovery location with equipment prepared but additional restoration required** — This task is better matched to Warm site. A warm site has partial readiness and requires activation or restoration.
- **Incorrect: Select a fully equipped recovery location maintained for rapid activation** — This task is better matched to Hot site. A hot site is maintained at high readiness for rapid recovery.
- **Incorrect: Specify the maximum acceptable amount of data loss measured in time** — This task is better matched to RPO. Recovery point objective defines the acceptable recovery-point gap.

### n10-rc4-3.3-17 — comprehension

Which operational task is the best match for Warm site?

- **Correct: Select a recovery location with equipment prepared but additional restoration required** — A warm site has partial readiness and requires activation or restoration.
- **Incorrect: Select a fully equipped recovery location maintained for rapid activation** — This task is better matched to Hot site. A hot site is maintained at high readiness for rapid recovery.
- **Incorrect: Specify the maximum acceptable amount of data loss measured in time** — This task is better matched to RPO. Recovery point objective defines the acceptable recovery-point gap.
- **Incorrect: Select a recovery location with basic facilities but equipment must be installed** — This task is better matched to Cold site. A cold site generally requires substantial setup before service restoration.

### n10-rc4-3.3-18 — comprehension

Which operational task is the best match for Hot site?

- **Incorrect: Specify the maximum acceptable amount of data loss measured in time** — This task is better matched to RPO. Recovery point objective defines the acceptable recovery-point gap.
- **Correct: Select a fully equipped recovery location maintained for rapid activation** — A hot site is maintained at high readiness for rapid recovery.
- **Incorrect: Select a recovery location with equipment prepared but additional restoration required** — This task is better matched to Warm site. A warm site has partial readiness and requires activation or restoration.
- **Incorrect: Select a recovery location with basic facilities but equipment must be installed** — This task is better matched to Cold site. A cold site generally requires substantial setup before service restoration.

### n10-rc4-3.3-19 — comprehension

Which operational task is the best match for Active-active?

- **Incorrect: Keep a standby node ready to assume workload after primary failure** — This task is better matched to Active-passive. Active-passive uses a standby that does not normally serve the protected workload.
- **Incorrect: Select a recovery location with basic facilities but equipment must be installed** — This task is better matched to Cold site. A cold site generally requires substantial setup before service restoration.
- **Incorrect: Specify the maximum acceptable amount of data loss measured in time** — This task is better matched to RPO. Recovery point objective defines the acceptable recovery-point gap.
- **Correct: Keep two service nodes processing production traffic simultaneously** — Active-active nodes both serve workload during normal operation.

### n10-rc4-3.3-20 — comprehension

Which operational task is the best match for Active-passive?

- **Correct: Keep a standby node ready to assume workload after primary failure** — Active-passive uses a standby that does not normally serve the protected workload.
- **Incorrect: Keep two service nodes processing production traffic simultaneously** — This task is better matched to Active-active. Active-active nodes both serve workload during normal operation.
- **Incorrect: Specify the maximum acceptable amount of data loss measured in time** — This task is better matched to RPO. Recovery point objective defines the acceptable recovery-point gap.
- **Incorrect: Select a recovery location with basic facilities but equipment must be installed** — This task is better matched to Cold site. A cold site generally requires substantial setup before service restoration.

### n10-rc4-3.3-21 — comprehension

Which operational task is the best match for Tabletop exercise?

- **Incorrect: Actually restore a backup into an isolated environment and verify application function** — This task is better matched to Validation test. Validation tests demonstrate recovery capabilities through execution.
- **Correct: Discuss incident roles and recovery decisions without disrupting production** — A tabletop exercise rehearses procedures through discussion.
- **Incorrect: Specify the maximum targeted service restoration time after disruption** — This task is better matched to RTO. Recovery time objective defines the restoration time target.
- **Incorrect: Specify the maximum acceptable amount of data loss measured in time** — This task is better matched to RPO. Recovery point objective defines the acceptable recovery-point gap.

### n10-rc4-3.3-22 — comprehension

Which operational task is the best match for Validation test?

- **Incorrect: Specify the maximum targeted service restoration time after disruption** — This task is better matched to RTO. Recovery time objective defines the restoration time target.
- **Incorrect: Discuss incident roles and recovery decisions without disrupting production** — This task is better matched to Tabletop exercise. A tabletop exercise rehearses procedures through discussion.
- **Correct: Actually restore a backup into an isolated environment and verify application function** — Validation tests demonstrate recovery capabilities through execution.
- **Incorrect: Specify the maximum acceptable amount of data loss measured in time** — This task is better matched to RPO. Recovery point objective defines the acceptable recovery-point gap.

### n10-rc4-3.3-23 — analysis

Backups run every 4 hours and a failure occurs 3 hours after the last successful backup. What is the recovery-point gap?

- **Incorrect: 4 hours** — This is the scheduled interval, not actual gap.
- **Incorrect: 1 hour** — This is time until next scheduled backup.
- **Correct: 3 hours** — The gap is the time since the last recoverable backup.
- **Incorrect: 0 hours** — Changes after the backup may be lost.

### n10-rc4-3.3-24 — analysis

An application must recover within 2 hours. A test restores service after 150 minutes. What is the result?

- **Incorrect: MTBF is 150 minutes** — One restoration does not measure failure intervals.
- **Incorrect: RPO missed by 30 minutes** — No data loss information is given.
- **Incorrect: RTO met by 30 minutes** — Restoration exceeded the target.
- **Correct: RTO missed by 30 minutes** — 150 minus 120 equals 30 minutes.

### n10-rc4-3.3-25 — analysis

Three repairs take 20, 40 and 60 minutes. What is MTTR?

- **Incorrect: 120 minutes** — This is total repair time.
- **Incorrect: 20 minutes** — This is the minimum repair time.
- **Correct: 40 minutes** — 120 divided by 3 is 40.
- **Incorrect: 60 minutes** — This is the maximum repair time.

### n10-rc4-3.3-26 — analysis

A repairable device operates for 900 hours across three completed failure intervals. What is observed MTBF?

- **Incorrect: 2700 hours** — Multiplication does not produce the mean.
- **Correct: 300 hours** — 900 operating hours divided by three intervals.
- **Incorrect: 900 hours** — This is total operating time.
- **Incorrect: 3 hours** — This is the count of intervals, not duration.

### n10-rc4-3.3-27 — analysis

A service requires RPO of 15 minutes. Its latest recoverable copy is 45 minutes old. Which finding is supported?

- **Incorrect: RTO exceeded by 30 minutes** — Restoration time is not specified.
- **Incorrect: MTTR is 45 minutes** — No repair duration is given.
- **Correct: RPO exceeded by 30 minutes** — 45 minus 15 is 30 minutes beyond the target.
- **Incorrect: RPO met** — The copy is older than allowed.

### n10-rc4-3.3-28 — analysis

Two active nodes share one storage array that fails. Both stop serving requests. What design weakness is exposed?

- **Correct: Shared storage failure domain** — Both nodes depend on the same failed resource.
- **Incorrect: Incorrect RPO calculation** — The outage demonstrates a shared dependency, not a recovery-point calculation.
- **Incorrect: Insufficient DNS TTL** — DNS caching is not the stated cause.
- **Incorrect: Excessive backup retention** — Retention is unrelated to the shared dependency.

### n10-rc4-3.3-29 — analysis

A standby node starts successfully but its application cannot access replicated data. What should be improved?

- **Correct: End-to-end recovery validation** — A successful node startup alone does not demonstrate usable service.
- **Incorrect: Tabletop attendance only** — Discussion cannot establish data access.
- **Incorrect: MTBF reporting alone** — Reliability reporting cannot verify recovery.
- **Incorrect: Backup retention alone** — Retention does not verify application connectivity.

### n10-rc4-3.3-30 — analysis

A recovery test shows a 5-minute data gap and 40-minute outage. Targets are RPO 10 minutes and RTO 30 minutes. Which is true?

- **Correct: RPO met, RTO missed** — 5 is within 10; 40 exceeds 30.
- **Incorrect: Both missed** — The data gap meets RPO.
- **Incorrect: RPO missed, RTO met** — This reverses both comparisons.
- **Incorrect: Both met** — The outage exceeds RTO.

