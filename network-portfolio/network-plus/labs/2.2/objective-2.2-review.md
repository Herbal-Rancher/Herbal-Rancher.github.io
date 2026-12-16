# Objective 2.2 — Switching technologies

Professional Readiness Edition | Herbal Rancher & Chat Cat (ChatGPT)

Scope: CompTIA Network+ N10-009 Exam Objectives, document version 5.0, objective 2.2. Original instructional content; difficulty labels are internal, not official exam classifications.

[Open the standalone switching learning lab](switching-learning-lab.html)

## Technical reference

| Concept | Meaning and practical implications |
|---|---|
| VLAN database | Defines logical Layer 2 broadcast domains; create the VLAN before assigning ports. |
| SVI (Switch Virtual Interface) | Logical IP interface for a VLAN; management or routing on a capable switch. Inter-VLAN routing requires Layer 3 forwarding and correct gateways. |
| Access port | Classifies ordinary untagged endpoint frames into the access VLAN. |
| 802.1Q trunk | Carries multiple permitted VLANs; four-byte tag includes 12-bit VID, priority and drop eligibility. |
| Native VLAN | Conventionally untagged on a trunk; match both ends. Some platforms support tagging native traffic. |
| Voice VLAN | Compatible phone tags voice traffic while attached PC uses the untagged data VLAN; QoS policy is separate. |
| LACP (Link Aggregation Control Protocol) | Negotiates compatible members of a logical bundle; active initiates, passive responds. Per-flow hashing usually limits a flow to one member. |
| STP (Spanning Tree Protocol) | Lowest bridge ID wins root election; lowest root path cost helps select root ports. Designated ports forward; redundant ports may block. |
| RSTP (Rapid Spanning Tree Protocol) | Discarding, learning, forwarding; faster convergence under suitable conditions. |
| Speed and duplex | Match supported settings; use compatible autonegotiation. Full duplex allows simultaneous send and receive. |
| MTU (Maximum Transmission Unit) | IP packet size limit, including IP header. Standard Ethernet IP MTU is 1500 bytes; untagged frame is 1518 including FCS. |
| Jumbo frames | Above standard Ethernet size; 9000-byte IP MTU is common, not universal. All relevant devices must support the required size. |

## Worked examples and troubleshooting

- VLAN 30 fails across a trunk while VLAN 20 works: verify VLAN 30 exists, access membership, allowed VLAN list and spanning-tree forwarding state. Same-subnet traffic does not require routing.
- Native mismatch: SW1 native 10 sends untagged traffic; SW2 native 20 classifies it into VLAN 20. Match configuration.
- Voice: PC → phone → switch, untagged data VLAN 10 and tagged voice VLAN 20 on the upstream connection.
- STP: three switches form a triangle. One redundant port blocks; after a primary link fails, an eligible backup can forward following convergence. Blocking is not physical failure.
- LACP: four 1 Gbps links, one fails, 3 Gbps aggregate remains assuming no minimum-link requirement. A single hashed flow normally uses one member.
- MTU: 1500/2000/9000-byte IP packets require 1518/2018/9018-byte untagged frames including FCS; add four bytes for a single VLAN tag. For 90,000 bytes of TCP data with 40 bytes of IPv4/TCP headers, standard MTU needs 62 packets; 9000 MTU needs 11. Jumbo frames do not increase physical speed.
- Layer 2 switch may discard oversized frames; IPv4 router may fragment if allowed, or drop and send ICMP fragmentation needed when DF is set. IPv6 routers drop and send ICMPv6 Packet Too Big, not fragment.
- IPv4 DF ping: Windows `ping 192.168.1.20 -f -l 1472`; Linux `ping -M do -s 1472 192.168.1.20`. Subtract 28 bytes for IPv4 and ICMP headers. ICMP filtering can also cause failures.

## Cisco IOS diagnostic commands

| Command | Purpose |
|---|---|
| `show vlan brief` | VLAN database and access membership |
| `show interfaces trunk` | Trunk state, native and allowed VLANs |
| `show interfaces switchport` | Interface mode and VLAN configuration |
| `show mac address-table` | Learned MAC addresses by VLAN and port |
| `show ip interface brief` | SVI and IP interface status |
| `show spanning-tree` | Root, roles, states and costs |
| `show etherchannel summary` | Aggregation member status |
| `show interfaces` | Speed, duplex, errors and counters |

Platform syntax and capabilities vary. Use the interactive lab before independent assessment.

## Question review — all answer choices

### n10-rc4-2.2-01 — Knowledge

What is the width of the IEEE 802.1Q VLAN identifier?

- **A. 3 bits — Incorrect:** The priority code point uses three bits.
- **B. 16 bits — Incorrect:** The tag protocol identifier is 16 bits.
- **C. 12 bits — Correct:** The VID field is 12 bits.
- **D. 24 bits — Incorrect:** VXLAN uses a 24-bit VNI.

### n10-rc4-2.2-02 — Comprehension

Why does a VLAN reduce the scope of Ethernet broadcasts?

- **A. It eliminates ARP. — Incorrect:** ARP still operates within IPv4 VLANs.
- **B. It defines a separate Layer 2 broadcast domain. — Correct:** Broadcast flooding is limited to eligible ports in that VLAN.
- **C. It reduces the physical link speed. — Incorrect:** Link speed is independent of VLAN membership.
- **D. It encrypts broadcast frames. — Incorrect:** VLAN tagging does not encrypt.

### n10-rc4-2.2-03 — Application

A new workstation sends untagged traffic and must join VLAN 40. Which switchport configuration is appropriate?

- **A. Trunk allowing only VLAN 10 — Incorrect:** This does not place the workstation in VLAN 40.
- **B. Routed port in VLAN 40 — Incorrect:** A routed port is not a Layer 2 access member.
- **C. Access port in VLAN 1 — Incorrect:** This assigns the wrong VLAN.
- **D. Access port in VLAN 40 — Correct:** The ingress access VLAN classifies ordinary untagged endpoint frames.

### n10-rc4-2.2-04 — Analysis

Two PCs in VLAN 30 on different switches cannot communicate. VLAN 30 exists on both switches and local same-VLAN tests succeed. VLAN 10 crosses the same trunk successfully. What should be inspected first?

- **A. Allowed and forwarding VLANs on the trunk — Correct:** The fault is specific to VLAN 30 across the inter-switch path.
- **B. Default route — Incorrect:** Same-subnet traffic does not require a default route.
- **C. Physical link speed alone — Incorrect:** The working VLAN demonstrates the link carries traffic; VLAN-specific state is more relevant.
- **D. DNS suffix — Incorrect:** Name resolution cannot explain failed direct Layer 2 connectivity.

### n10-rc4-2.2-05 — Application

Which Cisco IOS command creates VLAN 70 in global configuration mode?

- **A. switchport access vlan 70 — Incorrect:** This assigns an interface in interface configuration mode.
- **B. interface vlan 70 — Incorrect:** This creates or selects an SVI, not the VLAN database entry.
- **C. encapsulation dot1q 70 — Incorrect:** This configures tagging on a supported subinterface.
- **D. vlan 70 — Correct:** This enters VLAN configuration and creates the VLAN if absent.

### n10-rc4-2.2-06 — Analysis

An access port is assigned VLAN 55, but show vlan brief does not list VLAN 55. What should be verified before changing host IP settings?

- **A. Whether the host uses jumbo frames — Incorrect:** Frame size does not create a missing VLAN.
- **B. Whether the default route uses OSPF — Incorrect:** Routing protocol selection does not create VLAN membership.
- **C. Whether DNS uses TCP — Incorrect:** DNS transport is unrelated to the VLAN database.
- **D. Whether VLAN 55 exists and is active — Correct:** A port cannot provide normal VLAN forwarding if its assigned VLAN is unavailable.

### n10-rc4-2.2-07 — Comprehension

What distinguishes an SVI from a physical switchport?

- **A. An SVI is a logical interface associated with a VLAN. — Correct:** It can provide IP management or Layer 3 gateway functions.
- **B. An SVI is a physical trunk connector. — Incorrect:** It is logical rather than a physical connector.
- **C. An SVI is a MAC address table. — Incorrect:** It is an interface, not a forwarding database.
- **D. An SVI is an LACP member. — Incorrect:** Aggregation members are physical interfaces in this context.

### n10-rc4-2.2-08 — Application

A Layer 2 switch needs remote IP management from the local management subnet. Which interface should receive its management IP?

- **A. Console port — Incorrect:** The console is local management, not an Ethernet IP endpoint.
- **B. Management VLAN SVI — Correct:** An SVI supplies the switch with an IP endpoint in that VLAN.
- **C. Every access port — Incorrect:** Layer 2 access ports do not individually need IP addresses.
- **D. Every trunk member — Incorrect:** Trunk members transport VLANs without individual management IPs.

### n10-rc4-2.2-09 — Analysis

A multilayer switch has operational SVIs for VLANs 10 and 20, correct host gateways and no ACLs. Hosts can ping their own gateways but not each other. IP routing is disabled. What resolves the issue?

- **A. Change both VLAN IDs to 10. — Incorrect:** This removes segmentation rather than enabling routing.
- **B. Configure LACP. — Incorrect:** Aggregation does not enable Layer 3 forwarding.
- **C. Increase the MTU. — Incorrect:** Packet size is not the stated cause.
- **D. Enable IP routing on the multilayer switch. — Correct:** The switch must forward packets between the two connected IP networks.

### n10-rc4-2.2-10 — Analysis

On a typical Cisco switch, VLAN 80 exists and its SVI is not administratively shut down, but no Layer 2 port in VLAN 80 is operational and forwarding. Why might the SVI line protocol remain down?

- **A. The SVI must be a physical port. — Incorrect:** An SVI is a logical interface.
- **B. The SVI requires a public IP. — Incorrect:** Private addresses are valid.
- **C. The SVI requires BGP. — Incorrect:** Routing protocols are not prerequisites for SVI link state.
- **D. SVI autostate requires an eligible active Layer 2 member. — Correct:** Without a forwarding member the VLAN interface may remain down.

### n10-rc4-2.2-11 — Application

A single link must carry VLANs 15, 25 and 35 between switches. What configuration is needed?

- **A. A voice VLAN alone — Incorrect:** Voice VLAN configuration is not a general inter-switch trunk.
- **B. A routed port with no subinterfaces — Incorrect:** This does not extend the three Layer 2 domains.
- **C. An access port in VLAN 15 — Incorrect:** An ordinary access port carries one data VLAN.
- **D. An 802.1Q trunk permitting all three VLANs — Correct:** A trunk multiplexes permitted VLAN traffic.

### n10-rc4-2.2-12 — Comprehension

When an untagged frame enters an ordinary access port in VLAN 25, how does the switch identify its VLAN?

- **A. From the destination TCP port — Incorrect:** Transport ports do not determine ordinary access VLAN membership.
- **B. From the IP subnet mask — Incorrect:** Layer 2 VLAN classification does not require an IP header.
- **C. From the Ethernet FCS — Incorrect:** The FCS detects frame corruption.
- **D. From the ingress port configuration — Correct:** The switch associates the frame with its configured access VLAN.

### n10-rc4-2.2-13 — Application

A frame from VLAN 25 crosses an 802.1Q trunk whose native VLAN is 99. What is normally transmitted?

- **A. An untagged frame — Incorrect:** VLAN 25 is not native.
- **B. An IP packet with no Ethernet header — Incorrect:** The Ethernet trunk still transmits frames.
- **C. A frame tagged with VID 25 — Correct:** Non-native VLAN traffic is conventionally tagged.
- **D. A frame tagged with VID 99 — Incorrect:** The native VLAN does not replace other VLAN IDs.

### n10-rc4-2.2-14 — Analysis

SW1 native VLAN is 10 and SW2 native VLAN is 20. Both use conventional untagged native traffic. What happens to an untagged VLAN 10 frame sent from SW1 to SW2?

- **A. SW2 classifies it into VLAN 20. — Correct:** The receiving port assigns untagged ingress to its own native VLAN.
- **B. SW2 reads VID 10 from the tag. — Incorrect:** The frame has no tag.
- **C. SW2 routes it into VLAN 10. — Incorrect:** Native classification is a Layer 2 operation.
- **D. SW2 automatically changes its native VLAN to 10. — Incorrect:** Native VLAN settings do not automatically synchronize this way.

### n10-rc4-2.2-15 — Application

Which Cisco IOS interface command explicitly sets native VLAN 99 on an existing trunk?

- **A. switchport trunk native vlan 99 — Correct:** This sets the native VLAN on a supported trunk interface.
- **B. switchport access vlan 99 — Incorrect:** This sets access membership.
- **C. switchport voice vlan 99 — Incorrect:** This configures a voice VLAN.
- **D. interface vlan 99 — Incorrect:** This selects an SVI.

### n10-rc4-2.2-16 — Analysis

A trunk already permits VLANs 10 and 20. An administrator must add VLAN 30 without removing existing allowed VLANs on Cisco IOS. Which command is appropriate?

- **A. no switchport — Incorrect:** This converts a supported interface to a routed port.
- **B. switchport trunk allowed vlan add 30 — Correct:** The add keyword preserves the existing list.
- **C. switchport access vlan 30 — Incorrect:** This changes access membership, not the trunk list.
- **D. switchport trunk allowed vlan 30 — Incorrect:** This replaces the allowed list with VLAN 30.

### n10-rc4-2.2-17 — Knowledge

How many bytes does a single 802.1Q tag add to an Ethernet frame?

- **A. 14 bytes — Incorrect:** This is the ordinary untagged Ethernet header size.
- **B. 2 bytes — Incorrect:** This is only half of the tag.
- **C. 4 bytes — Correct:** The tag consists of two 16-bit fields.
- **D. 8 bytes — Incorrect:** A single tag is four bytes.

### n10-rc4-2.2-18 — Comprehension

What is the purpose of the 802.1Q Priority Code Point (PCP)?

- **A. Detect frame corruption — Incorrect:** The FCS detects corruption.
- **B. Indicate Layer 2 traffic priority — Correct:** The three-bit PCP field supports traffic classification.
- **C. Identify the IP protocol — Incorrect:** The IP header contains its protocol or next-header field.
- **D. Identify the VLAN — Incorrect:** The VID field identifies VLAN membership.

### n10-rc4-2.2-19 — Application

An IP phone and attached PC share one switch connection. The PC must use VLAN 10 and the phone VLAN 20. Which configuration is appropriate?

- **A. Two routed ports on the same cable — Incorrect:** This is not the ordinary phone pass-through design.
- **B. Native VLAN 10 only — Incorrect:** This does not configure the phone voice VLAN.
- **C. Access VLAN 20 only — Incorrect:** This does not separate the PC data traffic.
- **D. Data access VLAN 10 and voice VLAN 20 — Correct:** A compatible phone can tag voice traffic while ordinary PC traffic remains untagged.

### n10-rc4-2.2-20 — Analysis

A PC connected through an IP phone works, but the phone receives an address from the data subnet. The phone is configured to learn voice VLAN settings from the switch. What should be checked?

- **A. STP root bridge MAC alone — Incorrect:** Root election does not assign voice VLANs.
- **B. The PC DNS cache — Incorrect:** The PC cache does not determine phone VLAN tagging.
- **C. The WAN default route — Incorrect:** The issue occurs during local VLAN/address assignment.
- **D. Voice VLAN assignment and phone discovery configuration — Correct:** The phone may not have learned or used the intended voice VLAN.

### n10-rc4-2.2-21 — Comprehension

Why is a separate voice VLAN useful?

- **A. It doubles physical bandwidth. — Incorrect:** VLANs share physical capacity.
- **B. It guarantees zero jitter. — Incorrect:** Congestion and other factors can still introduce jitter.
- **C. It enables separate traffic classification and policy. — Correct:** Segmentation supports distinct QoS and security policies; it does not guarantee quality by itself.
- **D. It encrypts every voice packet. — Incorrect:** VLAN membership does not provide encryption.

### n10-rc4-2.2-22 — Application

Which Cisco IOS command displays learned MAC addresses and associated VLANs and ports?

- **A. show ip route — Incorrect:** This shows Layer 3 routes.
- **B. show mac address-table — Correct:** The forwarding database maps learned MAC addresses within VLAN contexts.
- **C. show ip interface brief — Incorrect:** This summarizes IP interfaces.
- **D. show clock — Incorrect:** This shows device time.

### n10-rc4-2.2-23 — Analysis

A switch learns source MAC AA on port 3 in VLAN 10. A known unicast frame in VLAN 10 arrives on port 7 destined for AA. What does the switch do?

- **A. Forward toward port 7 — Incorrect:** That is the ingress port, not the learned destination.
- **B. Forward toward port 3 — Correct:** The destination lookup identifies the learned egress port in that VLAN.
- **C. Route to the default gateway — Incorrect:** The destination is known at Layer 2.
- **D. Flood every VLAN — Incorrect:** Known unicast does not require flooding across VLANs.

### n10-rc4-2.2-24 — Application

An unknown unicast frame arrives in VLAN 50. Where does a normal learning switch flood it?

- **A. Only the ingress port — Incorrect:** The switch does not flood back through ingress.
- **B. Every physical port regardless of VLAN — Incorrect:** VLAN boundaries constrain flooding.
- **C. Eligible forwarding ports in VLAN 50 except ingress — Correct:** Unknown unicast flooding remains within the VLAN.
- **D. Only the default gateway — Incorrect:** Unknown Layer 2 destinations are not automatically routed.

### n10-rc4-2.2-25 — Knowledge

What does LACP stand for?

- **A. Link Address Configuration Protocol — Incorrect:** LACP does not configure IP addresses.
- **B. Logical Access Connection Protocol — Incorrect:** This is not the standardized name.
- **C. Link Aggregation Control Protocol — Correct:** LACP negotiates aggregation membership.
- **D. Local Access Control Protocol — Incorrect:** This is not the expansion of LACP.

### n10-rc4-2.2-26 — Comprehension

How does link aggregation differ from a set of independent redundant switch links?

- **A. All members must be blocked except one. — Incorrect:** Eligible bundle members can forward.
- **B. Compatible members form one logical link. — Correct:** STP can treat the bundle as one logical connection.
- **C. It removes the need for STP throughout the network. — Incorrect:** Loops can still exist outside the bundle.
- **D. Each member becomes a separate IP subnet. — Incorrect:** Layer 2 aggregation does not require separate IP subnets.

### n10-rc4-2.2-27 — Application

Four 1 Gbps members form a working LACP bundle. One fails; no minimum-link requirement applies. What is the remaining nominal aggregate capacity in one direction?

- **A. 4 Gbps — Incorrect:** The failed member contributes no capacity.
- **B. 6 Gbps — Incorrect:** This incorrectly counts both directions.
- **C. 1 Gbps — Incorrect:** This is one member capacity, not aggregate capacity.
- **D. 3 Gbps — Correct:** Three operational members remain.

### n10-rc4-2.2-28 — Analysis

A four-member 1 Gbps bundle carries one long-lived TCP flow using conventional per-flow hashing. Why might throughput remain below 1 Gbps?

- **A. The flow is normally assigned to one member. — Correct:** Hashing preserves flow ordering and does not generally stripe a single flow across all members.
- **B. The native VLAN determines the flow speed. — Incorrect:** Native VLAN classification does not set physical throughput.
- **C. LACP limits all bundles to 100 Mbps. — Incorrect:** There is no such general limit.
- **D. STP always blocks three members. — Incorrect:** STP treats the correctly formed bundle as one link.

### n10-rc4-2.2-29 — Application

Two switches use LACP passive mode on both ends. No aggregation forms. What is the appropriate change?

- **A. Set at least one end to active. — Correct:** Active mode initiates LACP negotiation.
- **B. Change the management IP. — Incorrect:** Management addressing does not initiate LACP.
- **C. Set both ends to passive again. — Incorrect:** Neither passive end initiates negotiation.
- **D. Disable every member interface. — Incorrect:** Disabled interfaces cannot aggregate.

### n10-rc4-2.2-30 — Analysis

Three trunk members join an EtherChannel but a fourth is suspended. Its allowed VLAN list differs from the other members. What should be corrected?

- **A. Change only the host gateway. — Incorrect:** Host addressing does not fix bundle consistency.
- **B. Make member trunk parameters compatible. — Correct:** Aggregation requires compatible member configuration.
- **C. Disable STP globally. — Incorrect:** This creates loop risk without resolving the mismatch.
- **D. Increase the fourth member IP MTU only. — Incorrect:** The stated mismatch concerns VLAN configuration.

### n10-rc4-2.2-31 — Application

Which Cisco IOS command summarizes port-channel member status?

- **A. show arp — Incorrect:** This displays IP-to-MAC mappings.
- **B. show etherchannel summary — Correct:** It reports groups and member flags.
- **C. show ip route — Incorrect:** This displays routing entries.
- **D. show vlan brief — Incorrect:** This lists VLANs and access membership.

### n10-rc4-2.2-32 — Knowledge

What is the primary purpose of Spanning Tree Protocol (STP)?

- **A. Assign IP addresses — Incorrect:** DHCP performs dynamic IP configuration.
- **B. Encrypt Ethernet frames — Incorrect:** STP does not provide encryption.
- **C. Translate IP addresses — Incorrect:** NAT performs address translation.
- **D. Prevent Layer 2 forwarding loops — Correct:** STP selects a loop-free logical topology.

### n10-rc4-2.2-33 — Comprehension

Why can a Layer 2 broadcast loop persist?

- **A. Ethernet FCS prevents repeated forwarding. — Incorrect:** FCS detects corruption, not forwarding loops.
- **B. STP adds a new broadcast to each frame. — Incorrect:** STP exchanges control messages, not copies of every broadcast.
- **C. Every switch decrements the IP TTL of broadcasts. — Incorrect:** Layer 2 forwarding does not decrement IP TTL.
- **D. Ordinary Ethernet frames lack a per-switch hop-limit field. — Correct:** A loop can repeatedly circulate and replicate frames.

### n10-rc4-2.2-34 — Application

Three switches have bridge priorities 4096, 8192 and 32768 in the same STP instance. Which becomes root, assuming normal election?

- **A. Priority 8192 switch — Incorrect:** Its priority is higher than 4096.
- **B. Priority 32768 switch — Incorrect:** It has the highest listed priority.
- **C. The switch with the most ports — Incorrect:** Port count is not the root election criterion.
- **D. Priority 4096 switch — Correct:** The lowest bridge ID wins; priority is compared before MAC.

### n10-rc4-2.2-35 — Analysis

Two switches have equal STP priority and system ID extension. Their MAC addresses end in 0010 and 0020 respectively, with all earlier digits equal. Which wins root election?

- **A. Both become root in the same connected instance — Incorrect:** A stable connected instance elects one root.
- **B. The switch ending in 0020 — Incorrect:** Its MAC is higher.
- **C. The switch with the highest link speed — Incorrect:** Link speed affects path cost, not this bridge ID tie.
- **D. The switch ending in 0010 — Correct:** The lower MAC breaks the bridge ID tie.

### n10-rc4-2.2-36 — Application

A non-root switch has two candidate paths to the root with total costs 19 and 38. All other selection factors are equal. Which port becomes its root port?

- **A. Neither port — Incorrect:** A reachable root requires a selected root path.
- **B. The port on the cost 19 path — Correct:** STP prefers lower root path cost.
- **C. The port on the cost 38 path — Incorrect:** This path has higher cost.
- **D. Both ports — Incorrect:** A non-root bridge normally has one root port per instance.

### n10-rc4-2.2-37 — Comprehension

What is the function of a designated port in a converged spanning tree?

- **A. Perform NAT. — Incorrect:** STP does not translate IP addresses.
- **B. Provide the selected forwarding path for a segment toward the root. — Correct:** The designated bridge offers the best root information on that segment.
- **C. Assign VLAN IDs to endpoints. — Incorrect:** Access configuration assigns VLAN membership.
- **D. Always block user frames. — Incorrect:** Designated ports normally forward in stable operation.

### n10-rc4-2.2-38 — Analysis

A redundant STP port is blocking while its physical link is up. The primary path fails. What should happen after successful convergence if the backup path is eligible?

- **A. The switch must change all VLAN IDs. — Incorrect:** VLAN membership need not change.
- **B. The blocked cable must be replaced. — Incorrect:** Blocking does not imply physical failure.
- **C. The root bridge must always be replaced. — Incorrect:** A path failure does not necessarily change the root.
- **D. The redundant port can transition to forwarding. — Correct:** STP recalculates the loop-free topology.

### n10-rc4-2.2-39 — Knowledge

Which three port states are used by Rapid Spanning Tree Protocol (RSTP)?

- **A. Up, down, administratively down — Incorrect:** These describe interface status rather than RSTP states.
- **B. Active, passive, suspended — Incorrect:** These are aggregation-related terms.
- **C. Discarding, learning, forwarding — Correct:** RSTP consolidates traditional non-forwarding states into discarding.
- **D. Listening, blocking, forwarding — Incorrect:** These omit learning and use legacy state names.

### n10-rc4-2.2-40 — Comprehension

What does an STP learning-state port do?

- **A. Forward all user frames without learning. — Incorrect:** That is not the learning state.
- **B. Assign IP addresses to clients. — Incorrect:** DHCP handles IP assignment.
- **C. Learn source MAC addresses without forwarding user frames. — Correct:** Learning prepares the forwarding database before forwarding.
- **D. Disable the physical link. — Incorrect:** The link can remain operational.

### n10-rc4-2.2-41 — Analysis

A new redundant cable is connected and broadcast traffic spikes while MAC addresses rapidly move between ports. What is the most likely explanation?

- **A. A Layer 2 forwarding loop — Correct:** Broadcast replication and MAC flapping are characteristic symptoms.
- **B. A larger MTU alone — Incorrect:** Frame size does not explain cyclic MAC movement.
- **C. A correctly blocked STP port — Incorrect:** A blocked port prevents the loop.
- **D. A normal static route — Incorrect:** Static routing does not create this Layer 2 pattern.

### n10-rc4-2.2-42 — Application

Which command should a Cisco technician use to identify the root bridge and port roles for VLAN 20?

- **A. show spanning-tree vlan 20 — Correct:** It displays the spanning-tree instance and port information.
- **B. show ip route 20 — Incorrect:** This is a routing inquiry, not STP.
- **C. show interfaces trunk — Incorrect:** This reports trunk VLAN information, not complete root election details.
- **D. show mac address-table — Incorrect:** This shows learned addresses rather than STP roles.

### n10-rc4-2.2-43 — Analysis

An edge access port configured with BPDU Guard receives a BPDU from an unauthorized switch. What is the expected protective behavior on typical Cisco IOS?

- **A. The port is placed into an error-disabled state. — Correct:** BPDU Guard protects edge ports from unexpected bridge participation.
- **B. The switch disables every VLAN. — Incorrect:** The protection targets the affected interface.
- **C. The port becomes root automatically. — Incorrect:** Guard prevents that participation.
- **D. The port becomes a trunk automatically. — Incorrect:** BPDU reception does not negotiate a trunk.

### n10-rc4-2.2-44 — Comprehension

Why is RSTP commonly preferred over legacy STP?

- **A. It routes between IP subnets. — Incorrect:** It remains a Layer 2 protocol.
- **B. It removes all physical redundancy. — Incorrect:** Redundant links are retained.
- **C. It can converge more rapidly after topology changes. — Correct:** RSTP uses improved transition mechanisms on suitable links.
- **D. It guarantees zero packet loss during every failure. — Incorrect:** Convergence can still interrupt traffic.

### n10-rc4-2.2-45 — Application

Two Ethernet devices support compatible autonegotiation. What is the usual recommended configuration?

- **A. Force incompatible speeds. — Incorrect:** The link may not establish.
- **B. Force half duplex at one end only. — Incorrect:** This risks mismatch.
- **C. Disable negotiation and choose different duplex settings. — Incorrect:** Inconsistent duplex can degrade performance.
- **D. Enable autonegotiation at both ends. — Correct:** Compatible negotiation establishes mutually supported speed and duplex.

### n10-rc4-2.2-46 — Analysis

A 100 Mbps copper link shows late collisions on its half-duplex end and frame errors on its full-duplex end. What should be corrected?

- **A. STP root priority — Incorrect:** Root selection does not correct physical duplex.
- **B. Duplex mismatch — Correct:** The observed incompatible modes explain collisions and errors.
- **C. DNS server address — Incorrect:** Name resolution does not explain interface errors.
- **D. VLAN database — Incorrect:** VLAN entries do not determine duplex.

### n10-rc4-2.2-47 — Comprehension

What does full-duplex Ethernet permit?

- **A. A guaranteed doubling of single-flow throughput — Incorrect:** Full duplex does not double one-direction link rate.
- **B. Only one direction at a time — Incorrect:** This describes half duplex.
- **C. Transmission only — Incorrect:** This describes simplex.
- **D. Simultaneous transmission and reception — Correct:** Full duplex supports both directions at once without normal Ethernet collisions.

### n10-rc4-2.2-48 — Application

A 1 Gbps full-duplex link is operating at nominal line rate in both directions. What is the nominal rate in each direction?

- **A. 500 Mbps — Incorrect:** Full duplex does not divide the rate between directions.
- **B. 100 Mbps — Incorrect:** The stated link rate is 1 Gbps.
- **C. 2 Gbps — Incorrect:** That is the sum of both directions, not each direction.
- **D. 1 Gbps — Correct:** Each direction can operate at the stated link rate.

### n10-rc4-2.2-49 — Analysis

A workstation NIC and switch support 1 Gbps, but the negotiated link is 100 Mbps. Duplex is consistent. What should be checked before replacing the switch?

- **A. The VLAN native ID — Incorrect:** Native VLAN does not set link speed.
- **B. The STP root MAC — Incorrect:** Root election does not determine negotiated speed.
- **C. Cable pair integrity and negotiation settings — Correct:** 1000BASE-T needs all four pairs and compatible negotiation.
- **D. The DNS record type — Incorrect:** DNS does not negotiate Ethernet speed.

### n10-rc4-2.2-50 — Application

Which Cisco IOS command is most useful for checking interface speed, duplex and error counters together?

- **A. show vlan brief — Incorrect:** This primarily displays VLAN membership.
- **B. show interfaces — Correct:** It displays operational interface statistics and settings.
- **C. show spanning-tree — Incorrect:** This primarily displays loop-prevention state.
- **D. show ip route — Incorrect:** This displays routes.

### n10-rc4-2.2-51 — Knowledge

What does MTU stand for?

- **A. Maximum Transmission Unit — Correct:** MTU describes the maximum packet size supported at an interface in the IP context.
- **B. Maximum Trunk Utilization — Incorrect:** MTU is a size limit, not utilization.
- **C. Minimum Transfer Utility — Incorrect:** This is not the expansion.
- **D. Media Translation Unit — Incorrect:** MTU is not an address translation function.

### n10-rc4-2.2-52 — Application

An untagged Ethernet frame carries a 1500-byte IP packet. Excluding preamble and interframe gap, what is its size including FCS?

- **A. 1514 bytes — Incorrect:** This omits the FCS.
- **B. 1500 bytes — Incorrect:** This excludes Ethernet overhead.
- **C. 1522 bytes — Incorrect:** This includes an additional four-byte VLAN tag not present here.
- **D. 1518 bytes — Correct:** Add the 14-byte Ethernet header and 4-byte FCS.

### n10-rc4-2.2-53 — Application

An Ethernet frame carries a 1500-byte IP packet and one 802.1Q tag. What is its size including FCS, excluding preamble and gap?

- **A. 1504 bytes — Incorrect:** This omits ordinary Ethernet header and FCS.
- **B. 1522 bytes — Correct:** 1500 + 14 + 4 tag + 4 FCS = 1522.
- **C. 1500 bytes — Incorrect:** This is the IP packet size alone.
- **D. 1518 bytes — Incorrect:** This omits the tag.

### n10-rc4-2.2-54 — Comprehension

Why can jumbo frames improve bulk-transfer efficiency?

- **A. They reduce per-packet overhead and processing for the same data volume. — Correct:** Larger payloads require fewer frames when supported end to end.
- **B. They eliminate TCP acknowledgments. — Incorrect:** TCP still acknowledges data.
- **C. They increase the physical link clock rate. — Incorrect:** MTU does not change negotiated link speed.
- **D. They guarantee lower latency for every application. — Incorrect:** Large frames can increase serialization delay.

### n10-rc4-2.2-55 — Application

With IPv4 and TCP headers of 20 bytes each, what is the maximum TCP payload in a 9000-byte IP packet?

- **A. 8972 bytes — Incorrect:** This subtracts IPv4 and ICMP headers, not TCP.
- **B. 8960 bytes — Correct:** Subtract 40 bytes of IP and TCP headers.
- **C. 8980 bytes — Incorrect:** This subtracts only one header.
- **D. 9000 bytes — Incorrect:** This includes both headers.

### n10-rc4-2.2-56 — Analysis

Two storage endpoints use 9000-byte IP MTUs. An intermediate Layer 2 switch supports only standard Ethernet frames. Small pings work but large frames are lost. What explains this?

- **A. DNS rejects large frames. — Incorrect:** DNS is not involved in frame-size enforcement.
- **B. The switch fragments the IP packet automatically. — Incorrect:** Layer 2 forwarding does not perform IP fragmentation.
- **C. The endpoints need a faster CPU only. — Incorrect:** The stated path frame-size limit is the obstruction.
- **D. The intermediate switch discards oversized frames. — Correct:** Layer 2 switches do not fragment IP packets to fit Ethernet limits.

### n10-rc4-2.2-57 — Application

What Windows IPv4 ping payload tests a 1500-byte IP MTU with the DF flag and no IP options?

- **A. 1480 bytes — Incorrect:** This omits the ICMP header.
- **B. 1500 bytes — Incorrect:** This would produce a 1528-byte IP packet.
- **C. 1460 bytes — Incorrect:** This is the usual TCP payload for a 1500-byte IPv4 MTU.
- **D. 1472 bytes — Correct:** 1500 minus 20-byte IPv4 and 8-byte ICMP headers equals 1472.

### n10-rc4-2.2-58 — Analysis

A router receives a 2000-byte IPv4 packet with DF set and has an outgoing MTU of 1500. What is the normal behavior?

- **A. Fragment it into smaller packets. — Incorrect:** DF explicitly prohibits this.
- **B. Forward it unchanged through the smaller MTU. — Incorrect:** The outgoing interface cannot carry it intact.
- **C. Remove the TCP header. — Incorrect:** Routers do not solve MTU constraints by stripping transport headers.
- **D. Drop it and send ICMP fragmentation needed. — Correct:** DF prohibits fragmentation; the message supports path MTU discovery.

### n10-rc4-2.2-59 — Analysis

An IPv6 router receives a packet larger than its outgoing MTU. What is the normal response?

- **A. Remove the IPv6 header. — Incorrect:** This would not preserve the packet.
- **B. Fragment it at the router. — Incorrect:** IPv6 fragmentation is performed by the source, not forwarding routers.
- **C. Convert it to IPv4 automatically. — Incorrect:** MTU does not trigger automatic protocol translation.
- **D. Drop it and send ICMPv6 Packet Too Big. — Correct:** IPv6 routers do not fragment forwarded packets.

### n10-rc4-2.2-60 — Analysis

Small IPv4 DF pings succeed across a path but larger ones fail. ICMP may be filtered. What is the best next investigation?

- **A. Increase only the source MTU. — Incorrect:** This can worsen a path-size mismatch.
- **B. Disable all firewall rules permanently. — Incorrect:** This is unnecessary and unsafe; investigate targeted evidence.
- **C. Conclude that the destination is offline. — Incorrect:** Small successful tests contradict this.
- **D. Compare interface and path MTUs and inspect packet captures or counters. — Correct:** Multiple evidence sources help distinguish size limits from ICMP filtering.
