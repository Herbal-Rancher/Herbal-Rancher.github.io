# Objective 3.1 — Network Operations
Original study material aligned to N10-009 objectives version 5.0.
## Technical reference
| Concept | Function |
|---|---|
| Physical diagram | Physical diagrams show physical placement and connectivity. |
| Logical diagram | Logical diagrams represent addressing and logical connectivity. |
| Rack diagram | Rack elevations document equipment positions in rack units. |
| Cable map | Cable maps associate cable endpoints and labels. |
| Layer 1 diagram | Layer 1 documentation records physical media and links. |
| Layer 2 diagram | Layer 2 documentation represents switching and broadcast domains. |
| Layer 3 diagram | Layer 3 documentation represents addressing and routing. |
| Asset inventory | Asset inventories track hardware and software holdings. |
| License inventory | License records track usage rights and entitlements. |
| Warranty record | Warranty records document coverage and support entitlement. |
| IPAM | IP address management tracks address allocations and subnets. |
| SLA | A service-level agreement defines agreed service commitments. |
| Wireless heat map | Survey heat maps visualize measured or predicted RF coverage. |
| End-of-support record | End-of-support milestones identify termination of vendor support under its policy. |
| Change request | Change management records impact, approval, implementation and rollback. |
| End-of-life | End-of-life is a vendor-defined retirement milestone; support dates can differ. |
| Firmware update | Firmware is embedded device software. |
| OS patch | OS patches correct operating system defects or vulnerabilities. |
| Decommissioning | Decommissioning securely removes equipment from service. |
| Production configuration | Production configuration represents the operational settings. |
| Backup configuration | A backup configuration preserves a recoverable copy. |
| Golden configuration | A golden configuration is an approved reference baseline. |
| Service request tracking | Tracking preserves request status and audit history. |

## Practice and explanations

### n10-rc4-3.1-01 — application

An administrator needs to trace the actual cable path between two rooms. Which resource or method best fits?

- **Incorrect: Logical diagram** — Logical diagrams represent addressing and logical connectivity. Logical diagram does not specifically satisfy the requested task: trace the actual cable path between two rooms.
- **Incorrect: IPAM** — IP address management tracks address allocations and subnets. IPAM does not specifically satisfy the requested task: trace the actual cable path between two rooms.
- **Incorrect: Rack diagram** — Rack elevations document equipment positions in rack units. Rack diagram does not specifically satisfy the requested task: trace the actual cable path between two rooms.
- **Correct: Physical diagram** — Physical diagrams show physical placement and connectivity.

### n10-rc4-3.1-02 — application

An administrator needs to identify which routed subnets communicate through a firewall. Which resource or method best fits?

- **Incorrect: Asset inventory** — Asset inventories track hardware and software holdings. Asset inventory does not specifically satisfy the requested task: identify which routed subnets communicate through a firewall.
- **Correct: Logical diagram** — Logical diagrams represent addressing and logical connectivity.
- **Incorrect: Physical diagram** — Physical diagrams show physical placement and connectivity. Physical diagram does not specifically satisfy the requested task: identify which routed subnets communicate through a firewall.
- **Incorrect: Cable map** — Cable maps associate cable endpoints and labels. Cable map does not specifically satisfy the requested task: identify which routed subnets communicate through a firewall.

### n10-rc4-3.1-03 — application

An administrator needs to determine whether rack units 20 through 24 are occupied. Which resource or method best fits?

- **Incorrect: IPAM** — IP address management tracks address allocations and subnets. IPAM does not specifically satisfy the requested task: determine whether rack units 20 through 24 are occupied.
- **Incorrect: Logical diagram** — Logical diagrams represent addressing and logical connectivity. Logical diagram does not specifically satisfy the requested task: determine whether rack units 20 through 24 are occupied.
- **Correct: Rack diagram** — Rack elevations document equipment positions in rack units.
- **Incorrect: SLA** — A service-level agreement defines agreed service commitments. SLA does not specifically satisfy the requested task: determine whether rack units 20 through 24 are occupied.

### n10-rc4-3.1-04 — application

An administrator needs to locate the patch-panel termination for wall jack B17. Which resource or method best fits?

- **Incorrect: Rack diagram** — Rack elevations document equipment positions in rack units. Rack diagram does not specifically satisfy the requested task: locate the patch-panel termination for wall jack B17.
- **Incorrect: IPAM** — IP address management tracks address allocations and subnets. IPAM does not specifically satisfy the requested task: locate the patch-panel termination for wall jack B17.
- **Incorrect: Software inventory** — Software inventory does not specifically satisfy the requested task: locate the patch-panel termination for wall jack B17.
- **Correct: Cable map** — Cable maps associate cable endpoints and labels.

### n10-rc4-3.1-05 — application

An administrator needs to identify the fiber and copper links between switches. Which resource or method best fits?

- **Incorrect: SLA** — A service-level agreement defines agreed service commitments. SLA does not specifically satisfy the requested task: identify the fiber and copper links between switches.
- **Incorrect: Layer 2 diagram** — Layer 2 documentation represents switching and broadcast domains. Layer 2 diagram does not specifically satisfy the requested task: identify the fiber and copper links between switches.
- **Correct: Layer 1 diagram** — Layer 1 documentation records physical media and links.
- **Incorrect: Layer 3 diagram** — Layer 3 documentation represents addressing and routing. Layer 3 diagram does not specifically satisfy the requested task: identify the fiber and copper links between switches.

### n10-rc4-3.1-06 — application

An administrator needs to trace VLAN membership and switch trunks. Which resource or method best fits?

- **Incorrect: Layer 1 diagram** — Layer 1 documentation records physical media and links. Layer 1 diagram does not specifically satisfy the requested task: trace VLAN membership and switch trunks.
- **Incorrect: Warranty record** — Warranty records document coverage and support entitlement. Warranty record does not specifically satisfy the requested task: trace VLAN membership and switch trunks.
- **Incorrect: Layer 3 diagram** — Layer 3 documentation represents addressing and routing. Layer 3 diagram does not specifically satisfy the requested task: trace VLAN membership and switch trunks.
- **Correct: Layer 2 diagram** — Layer 2 documentation represents switching and broadcast domains.

### n10-rc4-3.1-07 — application

An administrator needs to trace routed interfaces and IP networks. Which resource or method best fits?

- **Incorrect: Layer 2 diagram** — Layer 2 documentation represents switching and broadcast domains. Layer 2 diagram does not specifically satisfy the requested task: trace routed interfaces and IP networks.
- **Correct: Layer 3 diagram** — Layer 3 documentation represents addressing and routing.
- **Incorrect: Layer 1 diagram** — Layer 1 documentation records physical media and links. Layer 1 diagram does not specifically satisfy the requested task: trace routed interfaces and IP networks.
- **Incorrect: Rack diagram** — Rack elevations document equipment positions in rack units. Rack diagram does not specifically satisfy the requested task: trace routed interfaces and IP networks.

### n10-rc4-3.1-08 — application

An administrator needs to identify serial numbers and installed software versions across devices. Which resource or method best fits?

- **Incorrect: Cable map** — Cable maps associate cable endpoints and labels. Cable map does not specifically satisfy the requested task: identify serial numbers and installed software versions across devices.
- **Incorrect: Heat map** — Heat map does not specifically satisfy the requested task: identify serial numbers and installed software versions across devices.
- **Correct: Asset inventory** — Asset inventories track hardware and software holdings.
- **Incorrect: SLA** — A service-level agreement defines agreed service commitments. SLA does not specifically satisfy the requested task: identify serial numbers and installed software versions across devices.

### n10-rc4-3.1-09 — application

An administrator needs to determine whether purchased software entitlements cover all installations. Which resource or method best fits?

- **Incorrect: Rack diagram** — Rack elevations document equipment positions in rack units. Rack diagram does not specifically satisfy the requested task: determine whether purchased software entitlements cover all installations.
- **Incorrect: Warranty record** — Warranty records document coverage and support entitlement. Warranty record does not specifically satisfy the requested task: determine whether purchased software entitlements cover all installations.
- **Correct: License inventory** — License records track usage rights and entitlements.
- **Incorrect: IPAM** — IP address management tracks address allocations and subnets. IPAM does not specifically satisfy the requested task: determine whether purchased software entitlements cover all installations.

### n10-rc4-3.1-10 — application

An administrator needs to determine whether a failed switch qualifies for vendor replacement. Which resource or method best fits?

- **Incorrect: License inventory** — License records track usage rights and entitlements. License inventory does not specifically satisfy the requested task: determine whether a failed switch qualifies for vendor replacement.
- **Correct: Warranty record** — Warranty records document coverage and support entitlement.
- **Incorrect: Heat map** — Heat map does not specifically satisfy the requested task: determine whether a failed switch qualifies for vendor replacement.
- **Incorrect: Cable map** — Cable maps associate cable endpoints and labels. Cable map does not specifically satisfy the requested task: determine whether a failed switch qualifies for vendor replacement.

### n10-rc4-3.1-11 — application

An administrator needs to find an unallocated address without duplicating an existing assignment. Which resource or method best fits?

- **Incorrect: SLA** — A service-level agreement defines agreed service commitments. SLA does not specifically satisfy the requested task: find an unallocated address without duplicating an existing assignment.
- **Correct: IPAM** — IP address management tracks address allocations and subnets.
- **Incorrect: Rack diagram** — Rack elevations document equipment positions in rack units. Rack diagram does not specifically satisfy the requested task: find an unallocated address without duplicating an existing assignment.
- **Incorrect: Asset inventory** — Asset inventories track hardware and software holdings. Asset inventory does not specifically satisfy the requested task: find an unallocated address without duplicating an existing assignment.

### n10-rc4-3.1-12 — application

An administrator needs to determine the contracted availability target for a WAN circuit. Which resource or method best fits?

- **Incorrect: Golden configuration** — Golden configuration does not specifically satisfy the requested task: determine the contracted availability target for a WAN circuit.
- **Incorrect: Heat map** — Heat map does not specifically satisfy the requested task: determine the contracted availability target for a WAN circuit.
- **Incorrect: IPAM** — IP address management tracks address allocations and subnets. IPAM does not specifically satisfy the requested task: determine the contracted availability target for a WAN circuit.
- **Correct: SLA** — A service-level agreement defines agreed service commitments.

### n10-rc4-3.1-13 — application

An administrator needs to identify areas of weak wireless coverage after an office remodel. Which resource or method best fits?

- **Incorrect: Cable map** — Cable maps associate cable endpoints and labels. Cable map does not specifically satisfy the requested task: identify areas of weak wireless coverage after an office remodel.
- **Correct: Wireless heat map** — Survey heat maps visualize measured or predicted RF coverage.
- **Incorrect: License inventory** — License records track usage rights and entitlements. License inventory does not specifically satisfy the requested task: identify areas of weak wireless coverage after an office remodel.
- **Incorrect: Rack diagram** — Rack elevations document equipment positions in rack units. Rack diagram does not specifically satisfy the requested task: identify areas of weak wireless coverage after an office remodel.

### n10-rc4-3.1-14 — application

An administrator needs to determine when vendor security fixes and technical assistance cease. Which resource or method best fits?

- **Incorrect: IPAM** — IP address management tracks address allocations and subnets. IPAM does not specifically satisfy the requested task: determine when vendor security fixes and technical assistance cease.
- **Correct: End-of-support record** — End-of-support milestones identify termination of vendor support under its policy.
- **Incorrect: Warranty record** — Warranty records document coverage and support entitlement. Warranty record does not specifically satisfy the requested task: determine when vendor security fixes and technical assistance cease.
- **Incorrect: Production configuration** — Production configuration does not specifically satisfy the requested task: determine when vendor security fixes and technical assistance cease.

### n10-rc4-3.1-15 — application

An administrator needs to obtain approval and record rollback steps before a planned routing change. Which resource or method best fits?

- **Incorrect: Heat map** — Heat map does not specifically satisfy the requested task: obtain approval and record rollback steps before a planned routing change.
- **Incorrect: Asset inventory** — Asset inventories track hardware and software holdings. Asset inventory does not specifically satisfy the requested task: obtain approval and record rollback steps before a planned routing change.
- **Incorrect: SLA** — A service-level agreement defines agreed service commitments. SLA does not specifically satisfy the requested task: obtain approval and record rollback steps before a planned routing change.
- **Correct: Change request** — Change management records impact, approval, implementation and rollback.

### n10-rc4-r3-3.1-01 — application

A replacement switch has the correct VLANs but an undocumented management address conflicts with another device. Which record should be reconciled before deployment?

- **Incorrect: Rack elevation** — Rack elevations describe physical placement, not address ownership.
- **Incorrect: Software license inventory** — Licenses establish software entitlements, not address allocation.
- **Correct: IP address management inventory** — IPAM records assigned and reserved addresses, preventing duplicate allocation.
- **Incorrect: Service-level agreement** — An SLA defines service commitments, not individual IP assignments.

### n10-rc4-r3-3.1-02 — analysis

A firewall change passed testing but the production configuration differs from the approved baseline. Logs show an emergency change by an authorized engineer. What should happen before restoring the baseline?

- **Incorrect: Delete the baseline** — The baseline is needed for comparison and recovery.
- **Incorrect: Automatically overwrite production** — An automatic rollback could reintroduce the original outage.
- **Incorrect: Close the incident because the engineer was authorized** — Authorization alone does not establish that documentation and configuration agree.
- **Correct: Review the emergency change and reconcile the approved configuration** — Determine whether the emergency change remains necessary and document approval before remediation.

### n10-rc4-3.1-18 — comprehension

Which operational task is the best match for IPAM?

- **Incorrect: Determine the contracted availability target for a WAN circuit** — This task is better matched to SLA. A service-level agreement defines agreed service commitments.
- **Incorrect: Identify serial numbers and installed software versions across devices** — This task is better matched to Asset inventory. Asset inventories track hardware and software holdings.
- **Correct: Find an unallocated address without duplicating an existing assignment** — IP address management tracks address allocations and subnets.
- **Incorrect: Determine whether rack units 20 through 24 are occupied** — This task is better matched to Rack diagram. Rack elevations document equipment positions in rack units.

### n10-rc4-3.1-19 — comprehension

Which operational task is the best match for SLA?

- **Incorrect: Trace the actual cable path between two rooms** — This task is better matched to Physical diagram. Physical diagrams show physical placement and connectivity.
- **Incorrect: Find an unallocated address without duplicating an existing assignment** — This task is better matched to IPAM. IP address management tracks address allocations and subnets.
- **Correct: Determine the contracted availability target for a WAN circuit** — A service-level agreement defines agreed service commitments.
- **Incorrect: Identify which routed subnets communicate through a firewall** — This task is better matched to Logical diagram. Logical diagrams represent addressing and logical connectivity.

### n10-rc4-3.1-20 — comprehension

Which operational task is the best match for Wireless heat map?

- **Incorrect: Determine whether purchased software entitlements cover all installations** — This task is better matched to License inventory. License records track usage rights and entitlements.
- **Incorrect: Determine whether rack units 20 through 24 are occupied** — This task is better matched to Rack diagram. Rack elevations document equipment positions in rack units.
- **Correct: Identify areas of weak wireless coverage after an office remodel** — Survey heat maps visualize measured or predicted RF coverage.
- **Incorrect: Locate the patch-panel termination for wall jack B17** — This task is better matched to Cable map. Cable maps associate cable endpoints and labels.

### n10-rc4-3.1-21 — comprehension

Which operational task is the best match for End-of-support record?

- **Correct: Determine when vendor security fixes and technical assistance cease** — End-of-support milestones identify termination of vendor support under its policy.
- **Incorrect: Find an unallocated address without duplicating an existing assignment** — This task is better matched to IPAM. IP address management tracks address allocations and subnets.
- **Incorrect: Determine whether a failed switch qualifies for vendor replacement** — This task is better matched to Warranty record. Warranty records document coverage and support entitlement.
- **Incorrect: Trace the actual cable path between two rooms** — This task is better matched to Physical diagram. Physical diagrams show physical placement and connectivity.

### n10-rc4-3.1-22 — comprehension

Which operational task is the best match for Change request?

- **Correct: Obtain approval and record rollback steps before a planned routing change** — Change management records impact, approval, implementation and rollback.
- **Incorrect: Identify serial numbers and installed software versions across devices** — This task is better matched to Asset inventory. Asset inventories track hardware and software holdings.
- **Incorrect: Trace the actual cable path between two rooms** — This task is better matched to Physical diagram. Physical diagrams show physical placement and connectivity.
- **Incorrect: Determine the contracted availability target for a WAN circuit** — This task is better matched to SLA. A service-level agreement defines agreed service commitments.

### n10-rc4-3.1-23 — application

Which concept best addresses this requirement: Determine when a product is retired from its normal sales or lifecycle program?

- **Correct: End-of-life** — End-of-life is a vendor-defined retirement milestone; support dates can differ.
- **Incorrect: License assignment** — License assignment does not provide the stated function. 
- **Incorrect: Warranty renewal** — Warranty renewal does not provide the stated function. 
- **Incorrect: End-of-support** — End-of-support does not provide the stated function. 

### n10-rc4-3.1-24 — application

Which concept best addresses this requirement: Apply a vendor fix to embedded switch software?

- **Correct: Firmware update** — Firmware is embedded device software.
- **Incorrect: IPAM update** — IPAM update does not provide the stated function. 
- **Incorrect: Rack relocation** — Rack relocation does not provide the stated function. 
- **Incorrect: DNS zone transfer** — DNS zone transfer does not provide the stated function. 

### n10-rc4-3.1-25 — application

Which concept best addresses this requirement: Apply a security fix to the network operating system?

- **Incorrect: Cable replacement** — Cable replacement does not provide the stated function. 
- **Incorrect: Rack diagram** — Rack diagram does not provide the stated function. Rack elevations document equipment positions in rack units.
- **Correct: OS patch** — OS patches correct operating system defects or vulnerabilities.
- **Incorrect: License audit** — License audit does not provide the stated function. 

### n10-rc4-3.1-26 — application

Which concept best addresses this requirement: Retire a device and remove credentials, inventory entries and sensitive data?

- **Incorrect: Capacity planning** — Capacity planning does not provide the stated function. 
- **Correct: Decommissioning** — Decommissioning securely removes equipment from service.
- **Incorrect: Discovery** — Discovery does not provide the stated function. 
- **Incorrect: Commissioning** — Commissioning does not provide the stated function. 

### n10-rc4-3.1-27 — application

Which concept best addresses this requirement: Inspect the settings currently used by a live device?

- **Incorrect: Rack diagram** — Rack diagram does not provide the stated function. Rack elevations document equipment positions in rack units.
- **Incorrect: Golden configuration** — Golden configuration does not provide the stated function. 
- **Incorrect: Backup configuration** — Backup configuration does not provide the stated function. 
- **Correct: Production configuration** — Production configuration represents the operational settings.

### n10-rc4-3.1-28 — application

Which concept best addresses this requirement: Recover the previously saved settings after a failed change?

- **Incorrect: Golden configuration** — Golden configuration does not provide the stated function. 
- **Incorrect: Rack diagram** — Rack diagram does not provide the stated function. Rack elevations document equipment positions in rack units.
- **Incorrect: SLA** — SLA does not provide the stated function. A service-level agreement defines agreed service commitments.
- **Correct: Backup configuration** — A backup configuration preserves a recoverable copy.

### n10-rc4-3.1-29 — application

Which concept best addresses this requirement: Compare live settings with an approved standard?

- **Incorrect: Warranty record** — Warranty record does not provide the stated function. Warranty records document coverage and support entitlement.
- **Correct: Golden configuration** — A golden configuration is an approved reference baseline.
- **Incorrect: Cable map** — Cable map does not provide the stated function. Cable maps associate cable endpoints and labels.
- **Incorrect: Production configuration** — Production configuration does not provide the stated function. 

### n10-rc4-3.1-30 — application

Which concept best addresses this requirement: Find the approval and implementation history for a requested change?

- **Incorrect: Rack diagram** — Rack diagram does not provide the stated function. Rack elevations document equipment positions in rack units.
- **Incorrect: Heat map** — Heat map does not provide the stated function. 
- **Incorrect: IPAM** — IPAM does not provide the stated function. IP address management tracks address allocations and subnets.
- **Correct: Service request tracking** — Tracking preserves request status and audit history.

