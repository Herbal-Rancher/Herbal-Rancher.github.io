# Objective 1.8 — Modern network environments

Independent study guide aligned to CompTIA N10-009 objectives document version 5.0, section 1.8. Technical explanations and scenarios are original instructional expansions, not official exam questions.

## Technical reference

| Technology | Purpose | Key distinction |
|---|---|---|
| SDN — Software-defined networking | Programmable, logically centralized control | Control determines forwarding; data plane forwards |
| SD-WAN — Software-defined wide area network | Application-aware WAN policy across diverse transports | Can select paths using latency, loss and jitter |
| ZTP — Zero-touch provisioning | Automated device bootstrap | Requires trusted enrollment and connectivity |
| VXLAN — Virtual Extensible Local Area Network | Ethernet overlay across routed IP underlay | VTEP (VXLAN tunnel endpoint) encapsulates frames; VNI identifies segment |
| DCI — Data center interconnect | Connect data centers | VXLAN can extend segments but is not mandatory for DCI |
| ZTA — Zero trust architecture | Explicit policy-based access | Authentication verifies identity; authorization grants permissions |
| SASE — Secure Access Service Edge | WAN networking plus security services | SSE focuses on security |
| SSE — Security Service Edge | Cloud-delivered security | Examples: SWG (secure web gateway), CASB (cloud access security broker), ZTNA (zero trust network access) |
| IaC — Infrastructure as Code | Repeatable infrastructure definitions | Desired state is not necessarily actual state |
| Dual stack | Native IPv4 and IPv6 | Both families need configuration and security |
| Tunneling | Encapsulate one protocol in another | Preserves inner packet rather than translating it |
| NAT64 — Network Address Translation 64 | IPv6 clients reach IPv4 services | Often paired with DNS64 for name-based access |

![Architecture comparison](modern-network-architectures.svg)

## Worked scenarios

**SD-WAN:** A voice application requires jitter at or below 30 ms. Link A measures 45 ms and link B 12 ms. Assuming both meet other policy requirements, choose B. A link can be operational yet unsuitable for a particular application. Thresholds here are illustrative, not universal standards.

**VXLAN:** Host A sends an Ethernet frame to a remote segment. Its local VTEP wraps the frame in VXLAN, UDP and outer IP headers. The routed underlay forwards the outer packet. The remote VTEP removes the encapsulation and delivers the frame. Check VNI membership, underlay reachability and MTU. VXLAN does not inherently encrypt traffic.

**Zero trust:** A valid employee credential does not authorize every resource. Evaluate policy, identity and relevant device/context signals; grant only required permissions. Reassess access as appropriate.

**IaC:** Approved VLAN 20 differs from live VLAN 30. Detect drift, investigate whether the change was authorized, review the intended configuration, test remediation and verify the resulting state. A playbook is a reusable task sequence; a template parameterizes configuration; dynamic inventory discovers targets. Stage upgrades, check health and plan rollback. Use branches, reviews and conflict resolution in a central version-controlled repository.

**IPv6:** IPv6 uses 128-bit addresses, mitigating IPv4 address exhaustion. Dual stack supports both families natively; tunnels carry packets across incompatible transit networks; NAT64 translates IPv6 traffic to IPv4, often with DNS64. Check application compatibility and apply security policy to both families.

## Guided interactive lab

[Open the modern network environments lab](modern-network-lab.html).

### Application-aware routing

Bandwidth is capacity, throughput is achieved transfer rate, latency is delay, jitter is variation in delay, and packet loss is missing packets. In the example, broadband offers 500 Mbps and MPLS offers 100 Mbps. Voice and video use broadband when its jitter is at most 30 ms; otherwise they use MPLS (12 ms jitter). Files prefer broadband while it is operational. If broadband fails, all traffic uses MPLS subject to capacity. This is an illustrative policy, not a universal threshold.

### VXLAN packet journey

The underlay includes Layer 1 links, Layer 2 switching and Layer 3 routing. Host A creates an Ethernet frame; ingress VTEP adds VXLAN (VNI 10010), UDP (destination 4789) and outer IP headers; routers forward toward the remote VTEP using the outer IP; egress VTEP removes the added headers and forwards the original frame. A VLAN ID is 12 bits (4,094 commonly usable); a VNI is 24 bits (about 16.7 million identifiers). VXLAN is encapsulation, not encryption.

### Zero trust and configuration drift

Use the lab to evaluate identity, device compliance and authorization independently. For drift, investigate whether a discrepancy is authorized before changing the device or approved baseline. Follow change control and verify the outcome.

## Question review

### 1. An SDN controller computes forwarding policies. Which component actually forwards packets at line rate?

Difficulty: comprehension

- **A. Management plane — Incorrect.** Management interfaces configure and monitor devices.
- **B. Source repository — Incorrect.** A repository stores configuration or code, not live packets.
- **C. Data plane — Correct.** The data plane applies forwarding rules to packets.
- **D. Control plane — Incorrect.** The control plane determines forwarding behavior rather than performing ordinary packet forwarding.

### 2. A branch has broadband and MPLS links. Voice must avoid a path experiencing excessive jitter even when that path remains up. Which capability best meets the requirement?

Difficulty: application

- **A. Static default route — Incorrect.** A fixed route does not inherently respond to application-specific jitter.
- **B. VXLAN encapsulation — Incorrect.** Extends logical Layer 2 segments over IP; it does not itself select WAN paths by voice quality.
- **C. Zero-touch provisioning — Incorrect.** Automates initial deployment, not ongoing path quality decisions.
- **D. Application-aware SD-WAN path selection — Correct.** Software-defined WAN can classify voice and select paths using measured quality thresholds.

### 3. A company ships 80 branch appliances directly to offices. Local staff can connect power and Internet but cannot configure routers. Which feature is most appropriate?

Difficulty: application

- **A. Route summarization — Incorrect.** Reduces route advertisements but does not bootstrap devices.
- **B. Zero-touch provisioning — Correct.** An authenticated bootstrap can retrieve centrally assigned configuration with minimal local intervention.
- **C. Port mirroring — Incorrect.** Copies traffic for analysis rather than provisioning appliances.
- **D. Manual console configuration — Incorrect.** Requires local configuration expertise.

### 4. An SD-WAN overlay operates across fiber, cellular and broadband links. Which characteristic does this demonstrate?

Difficulty: comprehension

- **A. Transport agnostic — Correct.** The overlay can use different underlying transport types.
- **B. Layer 2 encapsulation — Incorrect.** This describes wrapping frames, not independence from WAN transport.
- **C. Least privilege — Incorrect.** Limits access permissions, not transport choice.
- **D. Configuration drift — Incorrect.** Drift is divergence from intended configuration.

### 5. A security team must deploy the same application-routing policy to 120 branches without editing each router. Which design feature best addresses this?

Difficulty: application

- **A. IPv6 tunneling — Incorrect.** Carries IPv6 across another network; it does not distribute policy.
- **B. Local SPAN sessions — Incorrect.** Switched Port Analyzer sessions copy traffic locally.
- **C. Central policy management — Correct.** A centrally defined policy can be distributed to managed branch devices.
- **D. Independent static routing — Incorrect.** Requires device-level changes and does not provide centralized policy distribution.

### 6. Which description best identifies VXLAN?

Difficulty: comprehension

- **A. IPv6 addresses translated to IPv4 addresses — Incorrect.** This describes NAT64.
- **B. Routing decisions based on application latency — Incorrect.** This is an SD-WAN capability.
- **C. Ethernet frames encapsulated in UDP/IP packets — Correct.** Virtual Extensible Local Area Network carries Layer 2 frames across a Layer 3 underlay.
- **D. Encrypted remote access to a web application — Incorrect.** This describes a possible access service, not VXLAN itself.

### 7. Two data centers need a common logical Ethernet segment over an existing routed IP interconnect. Which technology is most appropriate?

Difficulty: application

- **A. NAT64 — Incorrect.** Translates between IPv6 and IPv4, not Ethernet segments.
- **B. VXLAN — Correct.** VXLAN tunnel endpoints encapsulate Ethernet frames across the routed underlay; design must account for failure domains.
- **C. 802.1X — Incorrect.** Controls network access authentication.
- **D. DNS round robin — Incorrect.** Distributes name resolution responses, not Layer 2 connectivity.

### 8. Small packets cross a VXLAN overlay successfully, but large packets fail after encapsulation. The underlay MTU is 1500 bytes. What should be investigated first?

Difficulty: analysis

- **A. VNI uniqueness alone — Incorrect.** A Virtual Network Identifier mismatch generally affects segment connectivity, not only large packets.
- **B. User authentication timeout — Incorrect.** Does not explain a repeatable packet-size threshold.
- **C. Underlay MTU and encapsulation overhead — Correct.** Added outer headers increase packet size; verify path Maximum Transmission Unit and supported frame sizes.
- **D. IPv4 address exhaustion — Incorrect.** Does not explain why small packets on the same path succeed.

### 9. What is the purpose of a VXLAN Network Identifier (VNI)?

Difficulty: knowledge

- **A. Store a user credential — Incorrect.** It is not an authentication secret.
- **B. Identify a logical overlay segment — Correct.** The VNI distinguishes VXLAN segments.
- **C. Specify a TCP destination port — Incorrect.** VNI is an overlay segment identifier, not a transport port.
- **D. Identify a physical switch port — Incorrect.** Physical port identifiers are separate.

### 10. An employee connects from a corporate office but requests a sensitive payroll application. Under zero trust, what should happen?

Difficulty: application

- **A. Evaluate identity, device and access policy before granting access — Correct.** Zero trust does not grant implicit trust based solely on network location.
- **B. Allow all requests from the office subnet — Incorrect.** Network location alone is insufficient.
- **C. Grant administrator access after authentication — Incorrect.** Authentication does not imply administrative authorization.
- **D. Disable encryption for internal requests — Incorrect.** Internal location does not eliminate the need to protect data.

### 11. A user authenticates successfully but is denied access to a database reserved for administrators. Which distinction explains the outcome?

Difficulty: analysis

- **A. Authentication failed because access was denied — Incorrect.** Successful identity verification can coexist with denied permissions.
- **B. Routing failed because the database is restricted — Incorrect.** A policy denial is not evidence of a routing failure.
- **C. Encryption failed because the user lacks a role — Incorrect.** Encryption and role authorization are distinct controls.
- **D. Authentication succeeded; authorization denied the requested resource — Correct.** Authentication verifies identity; authorization determines permitted actions.

### 12. A monitoring service needs read-only access to switch statistics. Which permission design best follows zero trust principles?

Difficulty: application

- **A. Trust all services on the management VLAN — Incorrect.** Location alone should not confer blanket authorization.
- **B. Share the network administrator account — Incorrect.** Shared broad credentials undermine accountability and least privilege.
- **C. Grant full configuration access — Incorrect.** Unnecessary write privileges increase risk.
- **D. Grant only the required read permissions — Correct.** Least privilege limits the service to its necessary operations.

### 13. Which distinction between SASE and SSE is most accurate?

Difficulty: comprehension

- **A. SSE includes WAN routing but SASE excludes it — Incorrect.** This reverses the usual distinction.
- **B. SASE combines WAN networking and security services; SSE focuses on security services — Correct.** Secure Access Service Edge integrates networking with cloud-delivered security; Security Service Edge is its security-focused counterpart.
- **C. SASE is only a local firewall appliance — Incorrect.** SASE is an architectural approach, not just one local appliance.
- **D. Both are Ethernet encapsulation protocols — Incorrect.** Neither is a Layer 2 encapsulation protocol.

### 14. An organization already has WAN connectivity and wants cloud-delivered secure web access, SaaS visibility and identity-based private application access. Which architecture most directly addresses the security-only requirement?

Difficulty: application

- **A. NAT64 — Incorrect.** Provides IPv6-to-IPv4 translation.
- **B. Traditional WAN routing alone — Incorrect.** Connectivity alone does not provide the requested security services.
- **C. VXLAN — Incorrect.** Provides overlay segmentation, not these cloud security services.
- **D. SSE — Correct.** Security Service Edge combines security capabilities such as secure web gateway, cloud access security broker and zero trust network access.

### 15. A team wants repeatable VLAN and interface configurations for hundreds of switches, with site-specific variables. Which approach is best?

Difficulty: application

- **A. Copy a single running configuration unchanged — Incorrect.** Site-specific addresses and identifiers may conflict.
- **B. Manual configuration on every switch — Incorrect.** Increases inconsistency and repetitive work.
- **C. Packet capture replay — Incorrect.** Replays traffic rather than declaring device configuration.
- **D. Reusable IaC templates and playbooks — Correct.** Infrastructure as Code uses repeatable definitions and automation with parameters.

### 16. A nightly compliance check detects that an administrator manually changed an access port from VLAN 20 to VLAN 30, contrary to the approved configuration. What has occurred?

Difficulty: analysis

- **A. Zero-touch provisioning — Incorrect.** Describes initial automated deployment.
- **B. Configuration drift — Correct.** Actual state differs from the approved desired state; investigate and reconcile through change control.
- **C. Transport independence — Incorrect.** Describes operation across different underlying networks.
- **D. Version branching — Incorrect.** Branching creates an independent line of source changes.

### 17. An automation job must target newly deployed switches without maintaining a hand-edited host list. What should the engineer use?

Difficulty: application

- **A. Static inventory file only — Incorrect.** Requires manual updates to reflect new devices.
- **B. Dynamic inventory — Correct.** Queries an authoritative source to discover current devices and attributes.
- **C. A VXLAN VNI — Incorrect.** Identifies an overlay segment rather than an automation target list.
- **D. A Git merge conflict — Incorrect.** Indicates incompatible source edits, not device discovery.

### 18. A firmware upgrade must be applied to 200 switches with minimal risk. Which automation strategy is best?

Difficulty: analysis

- **A. Overwrite the approved baseline before testing — Incorrect.** Makes it harder to compare intended and actual behavior.
- **B. Upgrade every switch simultaneously without checks — Incorrect.** Maximizes the potential outage scope.
- **C. Validate on a pilot group, stage rollout and verify health with rollback planning — Correct.** Controlled batches and verification reduce the blast radius of an unsuccessful upgrade.
- **D. Disable monitoring until all upgrades finish — Incorrect.** Removes evidence needed to detect failures.

### 19. Two engineers need to develop different network configuration changes independently before review. Which source-control feature supports this?

Difficulty: application

- **A. Dynamic inventory — Incorrect.** Discovers managed devices, not independent source changes.
- **B. Zero-touch provisioning — Incorrect.** Bootstraps devices rather than isolating code edits.
- **C. Branches — Correct.** Branches isolate lines of development until changes are reviewed and integrated.
- **D. NAT64 — Incorrect.** Translates IP versions.

### 20. Two branches modify the same interface description differently. Git reports a merge conflict. What is the best next action?

Difficulty: analysis

- **A. Deploy both versions simultaneously — Incorrect.** A device cannot reliably implement contradictory desired values.
- **B. Ignore the conflict and assume Git chose the correct value — Incorrect.** A reported conflict requires resolution before a normal merge completes.
- **C. Delete the central repository — Incorrect.** Destroys history without resolving the intended configuration.
- **D. Review both changes, resolve the conflict and validate the merged configuration — Correct.** Conflicting intent requires deliberate reconciliation and testing.

### 21. Why use a central version-controlled repository for network configuration definitions?

Difficulty: comprehension

- **A. Eliminate all authentication requirements — Incorrect.** Repository access still needs security controls.
- **B. Track changes and maintain a shared reviewed source of truth — Correct.** Version history supports accountability, comparison and recovery of prior definitions.
- **C. Guarantee every device is always compliant — Incorrect.** A repository alone does not enforce live device state.
- **D. Replace all network monitoring — Incorrect.** Version control tracks definitions, not operational health.

### 22. An enterprise wants endpoints to communicate natively with both IPv4 and IPv6 services during migration. Which method is most suitable?

Difficulty: application

- **A. Dual stack — Correct.** Hosts and network devices run both protocol families with appropriate addressing and routing.
- **B. IPv4-only routing — Incorrect.** Cannot provide native IPv6 connectivity.
- **C. VXLAN alone — Incorrect.** Overlay encapsulation does not automatically enable both IP stacks.
- **D. IPv6-only NAT64 — Incorrect.** Supports IPv6 clients reaching IPv4 services but does not give endpoints native IPv4 connectivity.

### 23. Two IPv6-capable sites must exchange IPv6 packets across an intermediate network that routes only IPv4. Which technique can meet this requirement?

Difficulty: application

- **A. NAT64 — Incorrect.** Translates between protocol families instead of preserving IPv6 packets end to end.
- **B. IPv6-over-IPv4 tunneling — Correct.** Encapsulates IPv6 packets for transit across IPv4 infrastructure.
- **C. Dual stack on endpoints alone — Incorrect.** Does not make the intervening IPv4-only network route native IPv6.
- **D. SSE — Incorrect.** Provides security services rather than IP-version transport compatibility.

### 24. An IPv6-only client needs to reach an IPv4-only web server using its DNS name. Which combination is typically used?

Difficulty: analysis

- **A. VXLAN and a VNI — Incorrect.** Layer 2 overlay segmentation does not translate IP versions.
- **B. DNS64 and NAT64 — Correct.** DNS64 can synthesize an AAAA record from an A record; Network Address Translation 64 translates traffic to the IPv4 server.
- **C. Dual stack on the IPv4-only server without changes — Incorrect.** An IPv4-only server cannot use native IPv6 without enabling it.
- **D. IPv6-over-IPv4 tunnel alone — Incorrect.** A tunnel preserves IPv6 packets; the IPv4-only server still cannot process them.
