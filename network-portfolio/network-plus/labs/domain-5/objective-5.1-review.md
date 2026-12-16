# Objective 5.1 — Troubleshooting methodology
Independent N10-009 study material; scope based on objectives version 5.0.
## Diagnostic reference
| Concept or action | Evidence | Interpretation |
|---|---|---|
| Identify the problem | Users report an outage but no scope is known | Gather symptoms and scope before selecting a cause. |
| Question users | Only the morning shift reports failures | Ask affected users about timing and workflow. |
| Determine recent changes | Failures began after a maintenance window | Compare onset with authorized changes. |
| Duplicate the problem | A user reports a repeatable upload failure | Reproduce the symptom under controlled conditions. |
| Separate problems | One user has DNS errors and another has a disconnected cable | Investigate independent symptoms separately. |
| Question the obvious | A desktop has no link light after furniture was moved | Check seating and power before complex theories. |
| Bottom-up | A link light is absent and cable damage is visible | Begin at the physical layer and move upward. |
| Top-down | Only one application fails while other services work | Start with the application and descend as needed. |
| Divide and conquer | A gateway ping succeeds but a remote application fails | Test a middle layer to narrow the fault domain. |
| Establish a theory | Evidence suggests a bad patch cable but no test has occurred | Form a probable cause that can be tested. |
| Test the theory | A suspected cable fault can be isolated with a known-good cable | Use a controlled test to confirm or reject the cause. |
| New theory | A known-good cable does not resolve the suspected cable fault | Reject the failed hypothesis and investigate another cause. |
| Escalate | A suspected provider fault is beyond local authority | Escalate with collected evidence to the responsible team. |
| Plan of action | A confirmed fix requires restarting a shared switch | Assess affected services and schedule a safe change. |
| Rollback plan | A routing change could interrupt remote management | Prepare a recovery method before implementation. |
| Implement solution | The approved repair window has started and cause is confirmed | Apply the authorized corrective action. |
| Verify functionality | A repaired link is up but application access has not been tested | Test end-to-end service and affected workflows. |
| Prevent recurrence | A cable was repeatedly damaged by a door | Protect or reroute the cable after restoring service. |
| Document throughout | A diagnostic test disproves a suspected cause | Record evidence and failed tests as work proceeds. |
| Document lessons learned | A completed incident exposed missing monitoring alerts | Record cause, actions, outcome and improvement opportunities. |

## Practice and answer explanations

### n10-rc4-r2-5.1-01 — analysis

After a scheduled firewall upgrade, payroll fails at two sites but works at a third. The help desk has not recorded affected users or exact errors. What should happen first?

- **Incorrect: Compare firewall rules and immediately revert** — A rollback before establishing impact may disrupt the working site.
- **Incorrect: Restart payroll at all sites** — A global restart affects healthy users and destroys useful evidence.
- **Correct: Collect affected site, user, error and timing details** — Scope and symptoms establish whether the upgrade is relevant and whether the failures share a cause.
- **Incorrect: Escalate to the carrier** — No WAN evidence yet implicates the carrier.

### n10-rc4-r2-5.1-02 — analysis

A workstation cannot open a web application. Gateway ping, DNS lookup and TCP connection to port 443 succeed; the browser reports an expired certificate. Which approach is most efficient now?

- **Incorrect: Rebuild the routing table** — Routing already delivers traffic to the service.
- **Incorrect: Start replacing physical cables** — Physical replacement is unsupported by the successful connectivity tests.
- **Incorrect: Renew the DHCP lease** — Address assignment is sufficient for the successful tests.
- **Correct: Investigate the application and certificate trust first** — The successful lower-layer tests narrow the investigation to TLS and application behavior.

### n10-rc4-r2-5.1-03 — analysis

A suspected switch port fault persists when the endpoint moves to another known-good port using the same patch cable. Another endpoint works on the original port. What next?

- **Correct: Reject the original port theory and test the shared cable or endpoint** — The fault follows the endpoint or cable, not the original port; test those variables independently.
- **Incorrect: Disable spanning tree** — No evidence indicates a spanning-tree problem.
- **Incorrect: Declare the incident resolved** — The symptom remains reproducible.
- **Incorrect: Replace the original switch** — The original port works with another endpoint, weakening that theory.

### n10-rc4-r2-5.1-04 — analysis

A confirmed routing fix requires changing the interface used for remote administration. There is no local technician on site. What should precede implementation?

- **Incorrect: Verify only the application after the change** — Post-change verification alone cannot mitigate lockout risk.
- **Correct: Arrange out-of-band access and a tested rollback plan** — A management-path change can lock out the administrator; independent access and rollback reduce recovery risk.
- **Incorrect: Delete the current configuration backup** — The backup is essential for restoring the previous state.
- **Incorrect: Apply the change immediately** — Immediate implementation risks losing access without recovery.

### n10-rc4-r2-5.1-05 — analysis

After replacing a damaged uplink, the link is up and ping succeeds. Users originally reported failed large uploads. What is the best verification?

- **Incorrect: Reset all switch counters without recording them** — Discarding counters loses useful before-and-after evidence.
- **Incorrect: Change the DNS resolver** — DNS changes are unrelated to verifying the repair.
- **Incorrect: Close the ticket based on link status** — Link status does not establish application functionality.
- **Correct: Repeat representative large uploads and check error counters** — Reproducing the original workload and checking counters verifies the actual service and repair.

### n10-rc4-r10-5.1-06 — application

After a desk relocation, Windows reports Media disconnected and the switch port has no link light. What is the least disruptive first check?

- **Correct: Inspect cable seating at both ends** — The relocation and absent carrier justify checking the physical connection first.
- **Incorrect: Reset the switch port configuration** — Configuration changes are premature before checking the disturbed cable.
- **Incorrect: Renew the DHCP lease** — DHCP requires a functioning link.
- **Incorrect: Replace the network adapter** — Adapter failure is possible but cable seating is easier to verify.

### n10-rc4-r10-5.1-07 — application

A workstation cannot reach any destination. Its patch lead has exposed conductors and no link light. Which troubleshooting approach best fits the evidence?

- **Correct: Bottom-up, starting with the damaged lead** — Physical evidence supports starting at OSI Layer 1.
- **Incorrect: Divide and conquer, starting with a gateway ping** — A gateway ping cannot succeed without a link.
- **Incorrect: Start with DNS resolution** — Name resolution cannot repair damaged copper.
- **Incorrect: Top-down, starting with browser settings** — The absent carrier precedes application operation.

### n10-rc4-r10-5.1-08 — application

A user can browse HTTPS sites and access shared files, but one internal application returns HTTP 503. Which approach is most efficient?

- **Correct: Top-down, inspect application availability and dependencies** — The HTTP response demonstrates connectivity to a responding service; investigate application availability first.
- **Incorrect: Reset the wireless profile** — The symptom is specific to an application, not association.
- **Incorrect: Bottom-up, certify every patch lead** — Working services and an HTTP response make a general physical failure less likely.
- **Incorrect: Replace the default gateway** — Other reachable services provide evidence against a general gateway failure.

### n10-rc4-r10-5.1-09 — application

A remote application fails, but the local gateway responds. Which next test best divides the remaining fault domain?

- **Correct: Test TCP connectivity to the remote service IP and port** — This separates transport reachability from application-level behavior.
- **Incorrect: Reinstall the application immediately** — Transport reachability has not been established.
- **Incorrect: Flush all router routes** — Removing routes is disruptive and not a diagnostic test.
- **Incorrect: Replace the local patch cable** — Gateway reachability already demonstrates some local connectivity.

### n10-rc4-r10-5.1-10 — application

A switch shows increasing CRC errors on one access port during transfers. No substitutions have been made. Which statement is a defensible theory?

- **Incorrect: The DNS server is overloaded** — DNS load does not explain frame integrity errors.
- **Correct: The cable or physical interface may be corrupting frames** — CRC errors support a testable link-layer hypothesis without proving a particular component.
- **Incorrect: The cable is conclusively defective** — The counters do not isolate cable from interface faults.
- **Incorrect: The uplink is saturated** — Congestion typically produces queue drops rather than CRC errors.

### n10-rc4-r10-5.1-11 — application

A technician suspects a patch lead causes CRC errors. Which test best isolates that variable?

- **Incorrect: Change duplex and replace the lead simultaneously** — Two changes confound the result.
- **Incorrect: Compare lifetime CRC totals without a new test** — Historical totals do not establish whether errors continue.
- **Incorrect: Replace the switch and cable together** — Changing both prevents attribution.
- **Correct: Replace only the lead with a certified known-good lead and compare counter increments under similar load** — Controlling the endpoint, port and load makes the substitution meaningful.

### n10-rc4-r10-5.1-12 — application

Link flaps persist after cable replacement but stop when the same endpoint and replacement cable move to another port. What next?

- **Correct: Inspect the original port configuration and hardware** — The failure follows the original port rather than the endpoint or replacement lead.
- **Incorrect: Close the incident as a confirmed cable fault** — The evidence does not confirm the original cable as the cause.
- **Incorrect: Replace the endpoint adapter** — The endpoint works on the alternate port.
- **Incorrect: Replace the replacement cable** — It works on the alternate port.

### n10-rc4-r10-5.1-13 — application

A branch router reaches its provider handoff but provider-managed circuit diagnostics show loss beyond that boundary. Local staff cannot access provider equipment. What next?

- **Correct: Escalate with timestamps, circuit ID and test evidence** — The responsible provider can investigate beyond local authority using reproducible evidence.
- **Incorrect: Reset the branch router repeatedly** — The evidence points beyond the local router and repeated resets disrupt service.
- **Incorrect: Change internal VLAN IDs** — Internal VLAN changes do not address provider-side loss.
- **Incorrect: Wait without recording the failure** — This delays investigation and loses useful evidence.

### n10-rc4-r10-5.1-14 — application

A confirmed switch firmware defect requires a reboot of a switch serving phones and workstations. What must precede implementation?

- **Incorrect: Clear monitoring history** — Historical evidence is useful for verification.
- **Incorrect: Notify users only after the reboot** — Advance notification allows preparation for interruption.
- **Correct: Assess affected services, arrange an approved window and define recovery steps** — The repair has known business impact that must be managed.
- **Incorrect: Reboot immediately because the cause is confirmed** — Confirmation does not remove change-control obligations.

### n10-rc4-r10-5.1-15 — application

A remote route change may remove the only SSH management path. Which preparation best reduces recovery risk?

- **Incorrect: Save the proposed configuration before testing** — Persisting a faulty change can complicate recovery.
- **Correct: Verify independent console access and prepare a tested rollback** — Out-of-band access remains usable if the in-band route fails.
- **Incorrect: Open a second SSH session over the same route** — Both sessions depend on the same forwarding path.
- **Incorrect: Disable management authentication** — Authentication changes do not restore a missing route.

### n10-rc4-r10-5.1-16 — application

An approved maintenance window is open, the defective SFP is confirmed, and a compatible spare is available. What is the next step?

- **Incorrect: Close the ticket before replacement** — The repair has not occurred.
- **Incorrect: Change the routing protocol first** — No routing fault has been established.
- **Incorrect: Replace both switches** — The confirmed component fault does not justify replacing both devices.
- **Correct: Replace the SFP following the approved procedure** — Diagnosis and planning are complete, so implement the authorized repair.

### n10-rc4-r10-5.1-17 — application

After a switch repair, the link is up and gateway ping succeeds. The original complaint was failed payroll uploads. What verifies restoration?

- **Correct: Perform an authorized payroll upload test and confirm the expected result** — End-to-end workflow verification tests the original symptom.
- **Incorrect: Check that the configuration was saved** — Persistence does not prove service restoration.
- **Incorrect: Check link LEDs only** — Carrier does not establish application success.
- **Incorrect: Ping the switch management IP only** — Management reachability is not payroll functionality.

### n10-rc4-r10-5.1-18 — application

A cable has failed twice where a cabinet door pinches it. A replacement restores service. What prevents recurrence?

- **Incorrect: Increase switch port speed** — Speed does not prevent crushing.
- **Incorrect: Keep spare cables only** — Spares reduce repair time but not recurrence.
- **Incorrect: Clear interface counters daily** — Monitoring does not remove the physical hazard.
- **Correct: Reroute and secure the cable outside the pinch point** — Removing the mechanical stress addresses the recurring cause.

### n10-rc4-r10-5.1-19 — application

A cable substitution disproves the initial hypothesis. Another technician will take over in ten minutes. What should be recorded now?

- **Incorrect: Only the eventual repair after closure** — The next technician needs current findings.
- **Correct: Test conditions, counter changes and rejected hypothesis** — The handoff preserves evidence and avoids repeating a disproven test.
- **Incorrect: Only the original suspected cause** — This omits the contradictory evidence.
- **Incorrect: A statement that the cable was confirmed faulty** — That contradicts the observed result.

### n10-rc4-r10-5.1-20 — application

An outage is resolved, but monitoring failed to alert when the uplink went down. What belongs in the closure review?

- **Incorrect: Record only the replacement part number** — This omits cause, validation and the monitoring gap.
- **Incorrect: Delete the incident because service is restored** — This removes operational learning and evidence.
- **Correct: Document root cause, recovery, verification and an alerting improvement with an owner** — Lessons learned convert the monitoring gap into a trackable preventive action.
- **Incorrect: Increase every alert threshold** — Higher thresholds may hide failures and do not address the missing alert.

### n10-rc4-r4-5.1-01 — analysis

A branch loses access to payroll after a WAN change. Local payroll users work, branch users reach other headquarters servers, and the payroll server logs no branch requests. Which test best narrows the fault before a rollback?

- **Incorrect: Restart payroll** — Local success argues against a general server outage.
- **Correct: Test the payroll destination port from the branch and compare firewall logs** — This isolates the specific flow across the changed path without disrupting healthy services.
- **Incorrect: Replace branch access switches** — Other headquarters services work through those switches.
- **Incorrect: Roll back immediately** — The specific failed flow has not yet been isolated.

### n10-rc4-r4-5.1-02 — analysis

A printer outage is reported as a building-wide network failure. Three affected users share one print queue; another queue on the same subnet works. What should the technician do next?

- **Correct: Reproduce the failure against the affected queue and inspect its service** — The shared queue is the narrowest common dependency.
- **Incorrect: Declare the incident resolved** — The affected queue still fails.
- **Incorrect: Reboot the building router** — Same-subnet printing does not require that router.
- **Incorrect: Replace all printer cables** — The evidence points to a shared queue rather than independent cables.

### n10-rc4-r4-5.1-03 — analysis

A switch replacement restores link lights and gateway pings. Before closing the incident, what evidence is still needed?

- **Incorrect: A successful console login only** — Management access does not prove client connectivity.
- **Incorrect: A second switch reboot** — Unnecessary disruption does not verify the original symptom.
- **Incorrect: A new asset label only** — Inventory does not demonstrate restored service.
- **Correct: Successful affected application transactions and stable interface counters** — End-to-end verification confirms service recovery and checks for recurring errors.

### n10-rc4-r4-5.1-04 — analysis

A remote ACL change may block the only management session. The cause is confirmed and the change is approved. What prerequisite best reduces recovery risk?

- **Incorrect: Disable logging** — Logging is needed to verify the change and investigate failure.
- **Incorrect: Increase the SSH timeout** — A longer timeout cannot restore a blocked flow.
- **Correct: Arrange tested out-of-band access or an automatic rollback** — Either provides recovery if the management path is lost.
- **Incorrect: Delete the saved configuration** — This removes a useful recovery baseline.

### n10-rc4-r5-5.1-25 — analysis

One employee cannot resolve internal names but can ping the server IP. Another has no link light and cannot ping the gateway. What is the best investigation plan?

- **Incorrect: Restart the DNS server** — This cannot restore the second employee's physical link.
- **Incorrect: Replace both patch cables** — The first employee already reaches the server by IP.
- **Correct: Separate the incidents initially** — The first symptom implicates name resolution; the second indicates a local link issue. Test separately until evidence connects them.
- **Incorrect: Treat both as a WAN outage** — The first employee has server reachability and the second lacks local connectivity.

### n10-rc4-r5-5.1-26 — application

A desktop was moved yesterday. Its NIC shows no link, but the switch and neighboring desks are working. What should be checked before changing switch configuration?

- **Correct: Patch cable seating at both ends** — The move and isolated loss of link make a disconnected cable a reasonable first check.
- **Incorrect: DNS suffix** — Name resolution cannot explain absent link.
- **Incorrect: DHCP scope utilization** — DHCP cannot establish physical link.
- **Incorrect: Default route** — Routing is irrelevant until the local link works.

### n10-rc4-r5-5.1-27 — application

A damaged copper cable is visible, the link LED is dark, and the application times out. Which diagnostic approach is most efficient?

- **Incorrect: Change the routing protocol** — No evidence implicates route exchange.
- **Incorrect: Top-down starting with application logs** — Application timeout is expected without link.
- **Correct: Bottom-up starting with the cable** — Visible physical damage and absent link justify beginning at layer 1.
- **Incorrect: Test remote DNS first** — Remote name resolution requires connectivity.

### n10-rc4-r5-5.1-28 — application

Only the inventory application fails. The same client reaches other HTTPS services and the inventory server responds to TCP port 443. What should be investigated first?

- **Incorrect: Renew the IP lease** — The client already establishes TCP connections.
- **Incorrect: Replace the access switch** — Other services work through the switch.
- **Incorrect: Change the WAN circuit** — The server is reachable over TCP.
- **Correct: Application and TLS logs** — Successful transport tests narrow the fault to higher-layer behavior.

### n10-rc4-r5-5.1-29 — analysis

A client can ping its gateway but cannot access a remote application by name. Which test best divides the remaining fault domain?

- **Incorrect: Reinstall the application** — This changes the endpoint before isolating the failure.
- **Correct: Test TCP connectivity to the known remote server IP** — This bypasses DNS and tests routed transport reachability, separating name resolution from path or service problems.
- **Incorrect: Replace the local cable** — Gateway reachability makes this a lower priority.
- **Incorrect: Clear all switch MAC tables** — No evidence points to local switching state.

### n10-rc4-r5-5.1-30 — application

A workstation loses link when its patch lead is moved. The switch port remains stable with another workstation. What probable cause should be tested next?

- **Incorrect: Expired DHCP lease** — Lease expiration does not cause physical link loss.
- **Incorrect: Core routing loop** — A routing loop does not explain local link transitions.
- **Incorrect: DNS cache corruption** — Name resolution does not control link state.
- **Correct: Intermittent patch lead or connector** — Movement-dependent failures and a working port support testing the lead.

### n10-rc4-r5-5.1-31 — application

A technician suspects a faulty patch lead. Which test best isolates that variable?

- **Incorrect: Move the endpoint and change the lead together** — Two changed variables obscure which caused improvement.
- **Correct: Substitute a known-good lead while keeping the port and endpoint unchanged** — Changing only the suspected component allows a controlled comparison.
- **Incorrect: Reset the switch configuration** — This introduces unrelated changes and risk.
- **Incorrect: Test a different endpoint on a different switch** — The original suspected lead is not isolated.

### n10-rc4-r5-5.1-32 — analysis

Replacing a suspected cable does not stop link flaps. The same endpoint flaps on a second known-good port with the replacement cable. What next?

- **Incorrect: Close the incident** — The symptom remains reproducible.
- **Incorrect: Repeat the same cable substitution indefinitely** — The initial theory has already been tested without improvement.
- **Correct: Investigate the endpoint NIC and driver** — The fault follows the endpoint despite changing cable and port.
- **Incorrect: Replace the original switch port** — The fault persists on a different port.

### n10-rc4-r5-5.1-33 — analysis

Local interfaces are clean and a provider confirms loss on its managed circuit. The administrator has no access to provider equipment. What next?

- **Incorrect: Reset all access switches** — Local interfaces are healthy.
- **Incorrect: Change internal addressing** — Address changes cannot repair provider loss.
- **Incorrect: Wait without documenting** — This delays resolution and loses useful incident evidence.
- **Correct: Escalate with timestamps and test evidence to the provider** — The confirmed fault is outside local control; evidence supports efficient escalation.

### n10-rc4-r5-5.1-34 — application

A confirmed firmware defect requires restarting the only distribution switch. What should happen before the restart?

- **Incorrect: Delete the saved configuration** — A backup supports recovery.
- **Correct: Assess impact and arrange an approved maintenance window** — A shared switch restart interrupts dependent services; plan communication and recovery.
- **Incorrect: Restart immediately** — This risks an unplanned outage.
- **Incorrect: Verify only the switch after restarting** — Verification must include dependent services and does not replace planning.

### n10-rc4-r5-5.1-35 — analysis

A remote ACL change could block the administrator's SSH session. Which precaution is most valuable?

- **Correct: Arrange independent console access and a rollback** — An independent management path permits recovery if the ACL blocks SSH.
- **Incorrect: Save the new configuration before testing** — Persisting an unverified change can complicate recovery.
- **Incorrect: Open another SSH session through the same ACL** — Both sessions can be blocked by the same rule.
- **Incorrect: Disable logging** — This reduces evidence without preserving access.

### n10-rc4-r5-5.1-36 — application

A failed access switch has been diagnosed, a replacement staged, and an approved outage window has begun. What is the next step?

- **Incorrect: Change unrelated routing policies** — Unrelated changes increase risk.
- **Incorrect: Close the ticket** — Service has not been restored or verified.
- **Incorrect: Restart diagnosis from scratch** — No new evidence requires abandoning the confirmed cause.
- **Correct: Implement the approved replacement plan** — Diagnosis and planning are complete; execute the authorized repair.

### n10-rc4-r5-5.1-37 — analysis

After replacing a failed switch, all link lights are green. Users previously could not access payroll. What verifies resolution?

- **Incorrect: Close the ticket immediately** — User-facing functionality remains unverified.
- **Incorrect: Check only the power LED** — Power does not establish service availability.
- **Correct: Test payroll from affected clients and check relevant monitoring** — Link state alone does not establish end-to-end application recovery.
- **Incorrect: Ping the switch management IP only** — Management reachability does not prove payroll works.

### n10-rc4-r5-5.1-38 — application

A door repeatedly crushes a patch cable. A new cable restores connectivity. What prevents recurrence?

- **Incorrect: Replace the switch annually** — The switch is not the identified cause.
- **Correct: Reroute and protect the cable away from the door** — Removing the mechanical hazard addresses the recurring cause.
- **Incorrect: Disable interface error alerts** — This hides symptoms rather than preventing damage.
- **Incorrect: Increase DHCP lease time** — Lease duration does not prevent cable damage.

### n10-rc4-r5-5.1-39 — application

A controlled test disproves the suspected DNS fault during a long incident. What should be recorded now?

- **Correct: Test conditions, results and rejected hypothesis** — Contemporaneous documentation prevents repeated tests and supports handoff.
- **Incorrect: Only the eventual successful fix** — Failed tests are useful evidence for later investigators.
- **Incorrect: The original hypothesis as confirmed** — This contradicts the test result.
- **Incorrect: Nothing until the next shift** — Details may be lost and work duplicated.

### n10-rc4-r5-5.1-40 — application

An outage lasted two hours because no alert detected a failed uplink. Service is restored. What should the incident review produce?

- **Incorrect: A new IP addressing plan** — No addressing fault was identified.
- **Incorrect: Deletion of historical alerts** — Historical evidence supports improvement.
- **Correct: A timeline, cause, corrective action and monitoring improvement** — The review captures lessons and addresses the detection gap.
- **Incorrect: Only the replacement part number** — This omits the cause and detection delay.
