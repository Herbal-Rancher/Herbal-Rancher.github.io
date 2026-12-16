# Objective 5.3 — Network services troubleshooting
Independent N10-009 study material; scope based on objectives version 5.0.
## Diagnostic reference
| Concept or action | Evidence | Interpretation |
|---|---|---|
| Network loop | Broadcast traffic surges after an unmanaged redundant link is added | A Layer 2 loop can circulate frames and destabilize MAC learning. |
| Root bridge selection | An access switch becomes root after its priority is lowered | Spanning Tree Protocol elects the lowest bridge ID. |
| Root port | A non-root switch selects its best path toward the root | The root port is the best path to the root bridge. |
| Alternate port | A redundant RSTP path is available but not forwarding | An alternate port provides a backup path toward the root. |
| Discarding state | RSTP prevents data forwarding on a redundant path | Discarding prevents user frame forwarding while processing relevant control traffic. |
| Learning state | A spanning-tree port learns MAC addresses but does not forward user frames | Learning builds the MAC table before forwarding. |
| Incorrect access VLAN | A workstation gets an address from the wrong departmental subnet | Check access VLAN membership and associated DHCP scope. |
| Trunk allowed VLAN | VLAN 30 works locally but fails across a trunk excluding VLAN 30 | Allow the intended VLAN on the trunk under change control. |
| Native VLAN mismatch | Two trunk endpoints classify untagged frames into different VLANs | Align native VLAN configuration on both ends. |
| ACL deny | Route exists but firewall counters show matching deny entries | Inspect the access control policy for the affected flow. |
| Longest prefix | Routes 10.0.0.0/8 and 10.1.2.0/24 match 10.1.2.9 | The /24 is the most specific matching route. |
| Administrative distance | Two sources offer the same prefix with different administrative distances | Prefer the lower administrative distance when otherwise eligible. |
| Routing table | A router has no matching route or default for a destination | Inspect and correct routing reachability. |
| Default route | A router reaches local networks but lacks a path to unknown destinations | A default route provides a fallback when no more specific route matches. |
| Return route | Forward traffic arrives but remote router lacks a route back | Bidirectional communication requires a valid return path. |
| Address pool exhaustion | DHCP server logs no free leases | Free or expand the authorized address pool after checking utilization. |
| Incorrect gateway | Host reaches same-subnet peers but configured gateway is wrong | Correct the default gateway to the reachable router interface. |
| Incorrect IP address | Host has an address outside its assigned subnet | Correct the host address or DHCP assignment. |
| Duplicate IP | ARP mapping for one IP alternates between two MAC addresses | Investigate duplicate address assignment and resolve the conflict. |
| Incorrect subnet mask | Host treats remote addresses as local and ARPs instead of routing | Correct the prefix length to match the intended subnet. |
| DHCP relay | Clients on a remote subnet send Discover but server never receives it | Configure or repair relay on the routed client subnet. |
| APIPA | Windows host has 169.254.20.5 after DHCP timeout | Investigate DHCP reachability and lease availability. |
| SVI down | VLAN interface is down and no active member ports exist | Verify VLAN existence and active forwarding membership. |
| Port role verification | A redundant path unexpectedly forwards after STP configuration changes | Inspect spanning-tree roles and topology before modifying links. |
| Route next hop | A static route points to an unreachable next hop | Correct next-hop reachability or route configuration. |
| DHCP exclusion | A static printer address is also offered by DHCP | Exclude the static address or use a reservation. |
| ACL direction | A permit rule is applied to the wrong interface direction | Verify policy attachment and traffic direction. |
| VLAN database | An access port references a VLAN absent from the switch database | Create the authorized VLAN and verify membership. |

## Practice and answer explanations

### n10-rc4-refined-5.3-03 — analysis

Hosts in VLAN 20 reach their gateway but cannot reach VLAN 30. The router has connected routes for both VLANs. An inbound ACL on VLAN 20 denies the destination subnet before a permit-any entry. What explains the failure?

- **Incorrect: Native VLAN mismatch** — Gateway reachability and the explicit matching deny make this a weaker explanation.
- **Incorrect: DHCP exhaustion** — Hosts already have working local IP connectivity.
- **Correct: The earlier ACL deny matches the traffic** — ACL rules are evaluated in order; the matching deny prevents the later permit from applying.
- **Incorrect: Missing connected route** — Both connected routes are present.

### n10-rc4-r2-5.3-09 — analysis

A host at 192.168.10.70/26 uses gateway 192.168.10.1. It reaches 192.168.10.80 but not remote networks. The intended gateway for its subnet is .65. What should change?

- **Incorrect: Set the gateway to .127** — .127 is the subnet broadcast address.
- **Incorrect: Set the mask to /24 without authorization** — Changing the mask alters subnet boundaries and may break the design.
- **Incorrect: Change the DNS server** — DNS does not repair an off-subnet gateway.
- **Correct: Set the gateway to 192.168.10.65** — The host belongs to .64–.127; .65 is the intended on-link router.

### n10-rc4-r2-5.3-10 — analysis

Clients on VLAN 30 receive 169.254 addresses. A capture shows DHCP Discover broadcasts but no Offer. The server serves VLAN 20 normally; VLAN 30 was recently added and has no relay. What is the best correction?

- **Incorrect: Increase the VLAN 20 lease duration** — Lease duration on another subnet does not forward broadcasts.
- **Incorrect: Disable DNS caching** — DNS caching occurs after address configuration and is unrelated.
- **Correct: Configure DHCP relay on the VLAN 30 gateway** — The relay forwards DHCP requests across the routed boundary to the working server.
- **Incorrect: Assign the server a public address** — Public addressing is unnecessary for DHCP relay.

### n10-rc4-r2-5.3-11 — analysis

Two switches carry VLAN 40 over a trunk. Hosts on switch A communicate locally, but not with VLAN 40 hosts on switch B. The trunk is up and its allowed list is 10,20,30. What is the likely fix?

- **Correct: Add VLAN 40 to the permitted trunk VLANs on both ends** — The trunk excludes VLAN 40, preventing its frames from crossing.
- **Incorrect: Enable port security on the trunk** — Port security does not add missing VLAN membership.
- **Incorrect: Replace the default route** — Same-VLAN communication does not require a default route.
- **Incorrect: Change all hosts to the native VLAN** — Moving hosts changes segmentation instead of repairing the intended trunk.

### n10-rc4-p7-5.3-01 — analysis

SW2 reports Gi0/1 Root FWD and Gi0/2 Altn BLK in show spanning-tree vlan 20. Both links are up and the root is reachable. What should the technician do?

- **Correct: Leave the alternate port in discarding state** — Rapid Spanning Tree Protocol (RSTP) intentionally blocks the redundant path to prevent a loop.
- **Incorrect: Replace Gi0/2 cable** — The link is up and has a valid alternate role.
- **Incorrect: Lower Gi0/2 speed** — Changing speed may alter path cost but is not needed for normal redundancy.
- **Incorrect: Enable forwarding on Gi0/2** — Forcing both paths to forward can create a Layer 2 loop.

### n10-rc4-p7-5.3-02 — application

During RSTP convergence a port reports Learning, its MAC table gains entries, and user traffic still fails through that port. What explains this?

- **Correct: The port has not reached forwarding state** — Learning permits Media Access Control (MAC) address learning but not user-frame forwarding.
- **Incorrect: The port is administratively disabled** — A disabled port would not be learning source addresses.
- **Incorrect: The root bridge is unreachable** — Learning alone does not establish loss of root reachability.
- **Incorrect: The trunk has no native VLAN** — Native VLAN configuration does not explain the observed learning state.

### n10-rc4-p7-5.3-03 — analysis

A finance PC receives 10.20.30.45/24 instead of 10.20.10.0/24. show interfaces Gi0/8 switchport reports Access Mode VLAN: 30; approved finance VLAN is 10. What should be corrected first?

- **Incorrect: Finance DHCP scope size** — A larger scope cannot move the client into VLAN 10.
- **Incorrect: PC default gateway only** — The client remains in the wrong broadcast domain.
- **Incorrect: Trunk native VLAN** — The directly attached access port membership is the demonstrated discrepancy.
- **Correct: Access VLAN on Gi0/8** — The port places untagged client traffic in VLAN 30, so its DHCP broadcast reaches that scope.

### n10-rc4-p7-5.3-04 — analysis

VLAN 30 hosts communicate on each switch but not between switches. show interfaces trunk lists allowed VLANs 10,20 on both ends; VLAN 30 exists on both. What change is appropriate?

- **Incorrect: Change both access ports to VLAN 20** — This would move hosts out of their required segment.
- **Correct: Add VLAN 30 to the authorized trunk allowed list** — The trunk currently excludes the VLAN despite local membership.
- **Incorrect: Replace the trunk cable** — Other VLANs cross the link, and the allowed list explains the selective failure.
- **Incorrect: Create VLAN 30 again** — It already exists on both switches.

### n10-rc4-p7-5.3-05 — analysis

A trunk has native VLAN 10 on SW1 and native VLAN 99 on SW2; native traffic is untagged. Tagged VLAN 20 works. What explains the untagged traffic crossing segments?

- **Incorrect: Missing VLAN 20 on trunk** — Tagged VLAN 20 is working.
- **Correct: Native VLAN mismatch** — Each endpoint assigns received untagged frames to a different VLAN.
- **Incorrect: Incorrect host subnet mask** — Host addressing cannot change the switch classification of incoming untagged frames.
- **Incorrect: Duplex mismatch** — Duplex problems do not selectively reclassify untagged frames.

### n10-rc4-p7-5.3-06 — analysis

A client can ping its gateway but TCP 443 to 10.40.0.8 fails. show ip route contains 10.40.0.0/24; the inbound ACL deny tcp any host 10.40.0.8 eq 443 counter increases with each attempt. What is the best next action?

- **Incorrect: Extend the DHCP lease** — The client already has working gateway connectivity.
- **Incorrect: Change the server DNS record** — The test uses the destination IP directly.
- **Correct: Review the matching ACL rule against authorized policy** — The Access Control List (ACL) counter directly associates the deny with the failed flow.
- **Incorrect: Add a default route** — A specific destination route already exists.

### n10-rc4-p7-5.3-07 — application

A router has installed routes 10.0.0.0/8 via A, 10.1.0.0/16 via B, 10.1.2.0/24 via C, and 0.0.0.0/0 via D. Which next hop forwards 10.1.2.9?

- **Incorrect: B** — The /16 matches but is less specific than /24.
- **Correct: C** — The /24 is the longest matching installed prefix.
- **Incorrect: D** — The default is used only when no more specific route matches.
- **Incorrect: A** — The /8 matches but is less specific.

### n10-rc4-p7-5.3-08 — application

A Cisco router learns 172.20.0.0/16 from OSPF (AD 110) and internal EIGRP (AD 90). Both paths are eligible. Which route should be installed?

- **Incorrect: Whichever has the smaller numerical protocol metric** — Metrics from different protocols are not directly comparable.
- **Incorrect: Both because prefix lengths match** — Equal prefix lengths alone do not establish equal-cost multipath across protocols.
- **Correct: Internal EIGRP** — Administrative distance (AD) 90 is preferred over 110 for the same prefix.
- **Incorrect: OSPF** — Its AD is higher in this example.

### n10-rc4-p7-5.3-09 — application

A router has only connected routes 192.168.10.0/24 and 192.168.20.0/24. A packet arrives for 192.168.30.8. What happens without another route?

- **Correct: The router drops the packet for lack of a matching route** — Neither connected prefix matches and no default is installed; an ICMP unreachable may be generated.
- **Incorrect: The router ARPs for 192.168.30.8 on VLAN 10** — The destination is not on that connected subnet.
- **Incorrect: The router floods the packet out both interfaces** — Layer 3 forwarding does not flood unknown unicast destinations like a switch.
- **Incorrect: The router chooses the numerically nearest subnet** — Routing uses prefix matches, not numerical proximity.

### n10-rc4-p7-5.3-10 — application

A branch router reaches all internal prefixes. show ip route says Gateway of last resort is not set; no route matches external test IPs. The ISP next hop is reachable. What route is missing for general external access?

- **Incorrect: A connected route to every Internet subnet** — Connected routes describe directly attached networks.
- **Incorrect: A host route to the local gateway** — The ISP next hop is already reachable.
- **Correct: An authorized default route toward the ISP** — 0.0.0.0/0 provides a fallback for otherwise unmatched IPv4 destinations.
- **Incorrect: A reverse DNS record** — DNS records do not supply forwarding paths.

### n10-rc4-p7-5.3-11 — analysis

Capture at a remote server shows incoming ICMP echo requests and outgoing replies. Its gateway has no route to the source subnet 10.12.0.0/24 and no default. What should be corrected?

- **Incorrect: Forward routing at the client** — Requests already arrive at the server.
- **Incorrect: Client DNS settings** — The observed exchange uses IP packets and fails on the return path.
- **Correct: Return routing toward 10.12.0.0/24** — The reply cannot be forwarded by the remote gateway without a matching route.
- **Incorrect: Server ICMP configuration** — The server generates replies.

### n10-rc4-p7-5.3-12 — analysis

DHCP scope 10.5.0.0/24 reports 200 usable pool addresses, 200 active leases and zero free. Discover reaches the server but no Offer returns. What is the best response?

- **Correct: Audit leases and expand or reclaim authorized pool capacity** — The server has no available address; verify legitimate use before reclaiming or expanding.
- **Incorrect: Change the client DNS server** — DNS does not allocate leases.
- **Incorrect: Add DHCP relay** — Discover already reaches the server.
- **Incorrect: Increase lease duration** — Longer leases may worsen exhaustion.

### n10-rc4-p7-5.3-13 — analysis

A PC has 192.168.8.40/24, gateway 192.168.8.254. It reaches local peers; ARP for .254 remains incomplete. Approved router interface is 192.168.8.1 and responds to ping. What should be corrected?

- **Incorrect: Switch trunk native VLAN** — The PC reaches the correct local router interface.
- **Correct: Default gateway to 192.168.8.1** — The configured next hop is unreachable while the approved gateway is reachable.
- **Incorrect: DNS suffix** — The failure occurs before remote name resolution matters.
- **Incorrect: Subnet mask to /16** — Local connectivity works and /24 is the approved network.

### n10-rc4-p7-5.3-14 — analysis

An endpoint on VLAN 50 has static 10.50.1.20/24. The approved VLAN 50 subnet is 10.50.0.0/24, gateway 10.50.0.1. Other hosts work. What is the best correction?

- **Incorrect: Move all working hosts to VLAN 51** — The problem is isolated to the misaddressed endpoint.
- **Incorrect: Expand the mask to /16 on this endpoint** — That creates inconsistent on-link decisions rather than correcting assignment.
- **Incorrect: Change the gateway to 10.50.1.1** — No router at that address is established.
- **Correct: Assign an unused authorized 10.50.0.x/24 address** — The static address is outside the intended subnet; the gateway must be on-link.

### n10-rc4-p7-5.3-15 — analysis

Two inventory-managed endpoints both show static 10.7.0.25. ARP for .25 alternates between their MAC addresses and sessions reset. What should be done?

- **Incorrect: Replace the gateway** — The duplicate is on the endpoints.
- **Correct: Assign a unique authorized address to one endpoint** — The confirmed duplicate causes unstable IP-to-MAC resolution.
- **Incorrect: Increase DHCP lease time** — Both addresses are static.
- **Incorrect: Clear ARP repeatedly** — The conflict will recreate the unstable mapping.

### n10-rc4-p7-5.3-16 — analysis

PC 10.1.10.20 uses /16 instead of approved /24. A capture shows ARP for 10.1.20.30 rather than frames to its gateway. What fixes the behavior?

- **Incorrect: Change the remote server gateway** — The source never sends the packet to its own gateway.
- **Incorrect: Clear the switch MAC table** — The host makes the incorrect on-link decision before switching.
- **Correct: Restore the /24 mask** — The /16 incorrectly treats 10.1.20.30 as on-link; /24 makes it remote.
- **Incorrect: Add a DNS A record** — The destination IP is already known.

### n10-rc4-p7-5.3-17 — analysis

Clients in new VLAN 60 send DHCP Discover. Server logs show no requests from VLAN 60; the server works for other VLANs. The VLAN 60 routed interface has no helper address. What is the best correction?

- **Incorrect: Enable DNS forwarding** — DNS forwarding is unrelated to DHCP broadcast relay.
- **Incorrect: Expand another VLAN scope** — The server never receives the affected requests.
- **Incorrect: Set all clients to the server IP** — That creates address conflicts and does not restore DHCP.
- **Correct: Configure DHCP relay on VLAN 60 gateway** — Relay forwards client broadcasts to the remote Dynamic Host Configuration Protocol server.

### n10-rc4-p7-5.3-18 — application

Windows ipconfig shows 169.254.20.5/16, no gateway, DHCP enabled. Link is up. What conclusion is justified before further tests?

- **Correct: The client has self-assigned a link-local address after failing to obtain a lease** — Automatic Private IP Addressing (APIPA) indicates unsuccessful DHCP acquisition, not a specific root cause.
- **Incorrect: The DHCP pool is definitely exhausted** — Exhaustion is possible but relay, filtering or server failures can also cause this.
- **Incorrect: The cable is definitely disconnected** — Link is reported up.
- **Incorrect: DNS is definitely unavailable on the server** — The output does not establish DNS server health.

### n10-rc4-p7-5.3-19 — analysis

On a Cisco switch using normal SVI autostate, show ip interface brief reports Vlan40 up/down. VLAN 40 exists, but all member ports are down and no forwarding trunk carries it. What should be checked first?

- **Incorrect: Change the SVI IP address** — An IP change does not restore Layer 2 membership.
- **Incorrect: Disable spanning tree globally** — This risks loops and does not address absent active membership.
- **Correct: Restore an authorized active forwarding member of VLAN 40** — The Switch Virtual Interface (SVI) line protocol depends on active Layer 2 membership under the stated autostate behavior.
- **Incorrect: Add a default route** — Routing cannot bring the VLAN line protocol up.

### n10-rc4-p7-5.3-20 — analysis

After a redundant link is added, broadcast counters surge and MAC addresses flap between uplinks. STP is disabled on the affected VLAN. What is the safest immediate containment?

- **Incorrect: Increase trunk bandwidth** — More capacity does not stop circulating frames.
- **Correct: Isolate the newly added redundant link under incident procedures** — Breaking the suspected Layer 2 loop restores a loop-free topology before controlled STP remediation.
- **Incorrect: Clear the MAC table** — The loop will continue and relearn unstable entries.
- **Incorrect: Change the DHCP scope** — Address allocation does not remove the loop.

### n10-rc4-p7-5.3-21 — analysis

A static route to 10.90.0.0/24 is configured via 192.168.99.2 but absent from show ip route. No connected or recursive route reaches 192.168.99.2. What should be investigated?

- **Incorrect: Remote host firewall** — A remote firewall cannot explain the missing local route.
- **Incorrect: Lower the static route administrative distance** — Preference does not make an unreachable next hop resolvable.
- **Correct: Next-hop reachability or an incorrect next-hop address** — The configured next hop cannot be resolved, preventing installation on the stated router.
- **Incorrect: Destination DNS record** — DNS does not resolve the configured numeric next hop.

### n10-rc4-p7-5.3-22 — analysis

A printer is statically configured as 10.9.0.50. DHCP lease logs show .50 assigned to a laptop; the scope includes .50 with no exclusion. What prevents recurrence?

- **Incorrect: Shorten all leases** — The server can still allocate .50.
- **Correct: Exclude .50 from dynamic allocation and resolve the existing conflict** — An exclusion prevents future dynamic assignment of the static address; the current lease must also be corrected.
- **Incorrect: Add a second default gateway** — Gateway redundancy does not prevent duplicate addresses.
- **Incorrect: Clear only the printer ARP cache** — The duplicate assignment remains.

### n10-rc4-p7-5.3-23 — analysis

A router ACL intended to filter traffic entering Gi0/0 is attached outbound on Gi0/0. Captures confirm the prohibited flow enters Gi0/0 and exits Gi0/1. What explains the zero deny counter?

- **Incorrect: The ACL needs a broader source wildcard** — The policy is not traversed in its current direction.
- **Incorrect: The destination route is missing** — The capture shows packets exiting Gi0/1.
- **Correct: The ACL is attached in the wrong direction** — An outbound ACL on Gi0/0 does not inspect packets entering that interface and leaving Gi0/1.
- **Incorrect: The source uses an incorrect mask** — The observed routed flow reaches the router and exits as described.

### n10-rc4-p7-5.3-24 — analysis

A switch port is configured access VLAN 70. show vlan brief omits VLAN 70; the port is inactive while physical link is up. Approved design requires VLAN 70. What should be done?

- **Incorrect: Change the DHCP lease duration** — DHCP cannot restore missing Layer 2 VLAN membership.
- **Incorrect: Change the port to trunk mode** — A host access port should remain in its approved role.
- **Correct: Create or restore authorized VLAN 70 and verify port membership** — The access port references a missing VLAN, preventing normal forwarding.
- **Incorrect: Replace the endpoint NIC** — Physical link is up and switch configuration explains inactivity.

### n10-rc4-r3-5.3-19 — analysis

Two hosts on different switches use the same static IP. Each works when the other is disconnected; the gateway ARP entry alternates between two MAC addresses. What should be corrected?

- **Incorrect: Increase the spanning-tree root priority** — Root priority does not resolve duplicate addressing.
- **Correct: Assign unique IP addresses and verify ARP stability** — Alternating MAC mappings and isolation tests support a duplicate IP conflict.
- **Incorrect: Extend the DHCP lease** — Both hosts are statically configured.
- **Incorrect: Replace the DNS forwarder** — DNS forwarding does not control local ARP mappings.

### n10-rc4-r4-5.3-09 — analysis

A host at 10.1.4.70/26 uses gateway 10.1.4.1. Other hosts in 10.1.4.64/26 use 10.1.4.65 successfully. What correction is indicated?

- **Incorrect: Change DNS to 10.1.4.1** — DNS cannot repair an off-subnet default gateway.
- **Incorrect: Set gateway to 10.1.4.127** — That is the subnet broadcast address.
- **Correct: Set gateway to 10.1.4.65** — The local subnet spans .64 through .127; .65 is the working on-link router.
- **Incorrect: Set gateway to 10.1.4.64** — That is the network address.

### n10-rc4-r4-5.3-10 — analysis

Two switches carry VLANs 10 and 20. VLAN 10 works across their trunk; VLAN 20 works locally but not across it. The trunk allowed list is 10 only. What should be changed?

- **Correct: Add VLAN 20 to the authorized trunk allowed list at both ends** — The evidence isolates VLAN 20 forwarding across the trunk.
- **Incorrect: Disable STP** — The working VLAN and explicit list indicate a configuration issue, not a need to remove loop protection.
- **Incorrect: Change all access ports to VLAN 10** — This destroys intended segmentation.
- **Incorrect: Change native VLAN to 20 only** — Native VLAN selection does not replace the allowed list.

### n10-rc4-r4-5.3-11 — analysis

A DHCP scope has 100 addresses, 100 active leases, and no free entries. Existing clients work; new clients receive link-local addresses. What is the best immediate investigation?

- **Correct: Review lease utilization and reclaim or expand authorized capacity** — The server has no available leases; capacity must be addressed without creating overlaps.
- **Incorrect: Enable another uncoordinated DHCP server** — Overlapping allocations can create conflicts.
- **Incorrect: Change the trunk native VLAN** — Existing clients and server statistics point to exhaustion.
- **Incorrect: Replace DNS forwarders** — DNS does not allocate addresses.

### n10-rc4-5.3-33 — comprehension

An incident review proposes Discarding state as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: VLAN 30 works locally but fails across a trunk excluding VLAN 30** — This observation instead supports Trunk allowed VLAN. Allow the intended VLAN on the trunk under change control.
- **Correct: RSTP prevents data forwarding on a redundant path** — Discarding prevents user frame forwarding while processing relevant control traffic.
- **Incorrect: Two sources offer the same prefix with different administrative distances** — This observation instead supports Administrative distance. Prefer the lower administrative distance when otherwise eligible.
- **Incorrect: A spanning-tree port learns MAC addresses but does not forward user frames** — This observation instead supports Learning state. Learning builds the MAC table before forwarding.

### n10-rc4-5.3-34 — comprehension

An incident review proposes Learning state as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: A spanning-tree port learns MAC addresses but does not forward user frames** — Learning builds the MAC table before forwarding.
- **Incorrect: Two trunk endpoints classify untagged frames into different VLANs** — This observation instead supports Native VLAN mismatch. Align native VLAN configuration on both ends.
- **Incorrect: A router has no matching route or default for a destination** — This observation instead supports Routing table. Inspect and correct routing reachability.
- **Incorrect: A workstation gets an address from the wrong departmental subnet** — This observation instead supports Incorrect access VLAN. Check access VLAN membership and associated DHCP scope.

### n10-rc4-5.3-35 — comprehension

An incident review proposes Incorrect access VLAN as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: VLAN 30 works locally but fails across a trunk excluding VLAN 30** — This observation instead supports Trunk allowed VLAN. Allow the intended VLAN on the trunk under change control.
- **Incorrect: Route exists but firewall counters show matching deny entries** — This observation instead supports ACL deny. Inspect the access control policy for the affected flow.
- **Correct: A workstation gets an address from the wrong departmental subnet** — Check access VLAN membership and associated DHCP scope.
- **Incorrect: A router reaches local networks but lacks a path to unknown destinations** — This observation instead supports Default route. A default route provides a fallback when no more specific route matches.

### n10-rc4-5.3-36 — comprehension

An incident review proposes Trunk allowed VLAN as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Two trunk endpoints classify untagged frames into different VLANs** — This observation instead supports Native VLAN mismatch. Align native VLAN configuration on both ends.
- **Incorrect: Forward traffic arrives but remote router lacks a route back** — This observation instead supports Return route. Bidirectional communication requires a valid return path.
- **Incorrect: Routes 10.0.0.0/8 and 10.1.2.0/24 match 10.1.2.9** — This observation instead supports Longest prefix. The /24 is the most specific matching route.
- **Correct: VLAN 30 works locally but fails across a trunk excluding VLAN 30** — Allow the intended VLAN on the trunk under change control.

### n10-rc4-5.3-37 — comprehension

An incident review proposes Native VLAN mismatch as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Route exists but firewall counters show matching deny entries** — This observation instead supports ACL deny. Inspect the access control policy for the affected flow.
- **Incorrect: DHCP server logs no free leases** — This observation instead supports Address pool exhaustion. Free or expand the authorized address pool after checking utilization.
- **Incorrect: Two sources offer the same prefix with different administrative distances** — This observation instead supports Administrative distance. Prefer the lower administrative distance when otherwise eligible.
- **Correct: Two trunk endpoints classify untagged frames into different VLANs** — Align native VLAN configuration on both ends.

### n10-rc4-5.3-38 — comprehension

An incident review proposes ACL deny as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: Route exists but firewall counters show matching deny entries** — Inspect the access control policy for the affected flow.
- **Incorrect: A router has no matching route or default for a destination** — This observation instead supports Routing table. Inspect and correct routing reachability.
- **Incorrect: Host reaches same-subnet peers but configured gateway is wrong** — This observation instead supports Incorrect gateway. Correct the default gateway to the reachable router interface.
- **Incorrect: Routes 10.0.0.0/8 and 10.1.2.0/24 match 10.1.2.9** — This observation instead supports Longest prefix. The /24 is the most specific matching route.

### n10-rc4-5.3-39 — comprehension

An incident review proposes Longest prefix as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Two sources offer the same prefix with different administrative distances** — This observation instead supports Administrative distance. Prefer the lower administrative distance when otherwise eligible.
- **Incorrect: Host has an address outside its assigned subnet** — This observation instead supports Incorrect IP address. Correct the host address or DHCP assignment.
- **Incorrect: A router reaches local networks but lacks a path to unknown destinations** — This observation instead supports Default route. A default route provides a fallback when no more specific route matches.
- **Correct: Routes 10.0.0.0/8 and 10.1.2.0/24 match 10.1.2.9** — The /24 is the most specific matching route.

### n10-rc4-5.3-40 — comprehension

An incident review proposes Administrative distance as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A router has no matching route or default for a destination** — This observation instead supports Routing table. Inspect and correct routing reachability.
- **Correct: Two sources offer the same prefix with different administrative distances** — Prefer the lower administrative distance when otherwise eligible.
- **Incorrect: Forward traffic arrives but remote router lacks a route back** — This observation instead supports Return route. Bidirectional communication requires a valid return path.
- **Incorrect: ARP mapping for one IP alternates between two MAC addresses** — This observation instead supports Duplicate IP. Investigate duplicate address assignment and resolve the conflict.

### n10-rc4-5.3-41 — comprehension

An incident review proposes Routing table as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: A router has no matching route or default for a destination** — Inspect and correct routing reachability.
- **Incorrect: A router reaches local networks but lacks a path to unknown destinations** — This observation instead supports Default route. A default route provides a fallback when no more specific route matches.
- **Incorrect: Host treats remote addresses as local and ARPs instead of routing** — This observation instead supports Incorrect subnet mask. Correct the prefix length to match the intended subnet.
- **Incorrect: DHCP server logs no free leases** — This observation instead supports Address pool exhaustion. Free or expand the authorized address pool after checking utilization.

### n10-rc4-5.3-42 — comprehension

An incident review proposes Default route as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Forward traffic arrives but remote router lacks a route back** — This observation instead supports Return route. Bidirectional communication requires a valid return path.
- **Incorrect: Host reaches same-subnet peers but configured gateway is wrong** — This observation instead supports Incorrect gateway. Correct the default gateway to the reachable router interface.
- **Correct: A router reaches local networks but lacks a path to unknown destinations** — A default route provides a fallback when no more specific route matches.
- **Incorrect: Clients on a remote subnet send Discover but server never receives it** — This observation instead supports DHCP relay. Configure or repair relay on the routed client subnet.

### n10-rc4-5.3-43 — comprehension

An incident review proposes Return route as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: DHCP server logs no free leases** — This observation instead supports Address pool exhaustion. Free or expand the authorized address pool after checking utilization.
- **Incorrect: Windows host has 169.254.20.5 after DHCP timeout** — This observation instead supports APIPA. Investigate DHCP reachability and lease availability.
- **Correct: Forward traffic arrives but remote router lacks a route back** — Bidirectional communication requires a valid return path.
- **Incorrect: Host has an address outside its assigned subnet** — This observation instead supports Incorrect IP address. Correct the host address or DHCP assignment.

### n10-rc4-5.3-44 — comprehension

An incident review proposes Address pool exhaustion as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: ARP mapping for one IP alternates between two MAC addresses** — This observation instead supports Duplicate IP. Investigate duplicate address assignment and resolve the conflict.
- **Correct: DHCP server logs no free leases** — Free or expand the authorized address pool after checking utilization.
- **Incorrect: VLAN interface is down and no active member ports exist** — This observation instead supports SVI down. Verify VLAN existence and active forwarding membership.
- **Incorrect: Host reaches same-subnet peers but configured gateway is wrong** — This observation instead supports Incorrect gateway. Correct the default gateway to the reachable router interface.

### n10-rc4-5.3-45 — comprehension

An incident review proposes Incorrect gateway as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A redundant path unexpectedly forwards after STP configuration changes** — This observation instead supports Port role verification. Inspect spanning-tree roles and topology before modifying links.
- **Correct: Host reaches same-subnet peers but configured gateway is wrong** — Correct the default gateway to the reachable router interface.
- **Incorrect: Host has an address outside its assigned subnet** — This observation instead supports Incorrect IP address. Correct the host address or DHCP assignment.
- **Incorrect: Host treats remote addresses as local and ARPs instead of routing** — This observation instead supports Incorrect subnet mask. Correct the prefix length to match the intended subnet.

### n10-rc4-5.3-46 — comprehension

An incident review proposes Incorrect IP address as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: Host has an address outside its assigned subnet** — Correct the host address or DHCP assignment.
- **Incorrect: Clients on a remote subnet send Discover but server never receives it** — This observation instead supports DHCP relay. Configure or repair relay on the routed client subnet.
- **Incorrect: ARP mapping for one IP alternates between two MAC addresses** — This observation instead supports Duplicate IP. Investigate duplicate address assignment and resolve the conflict.
- **Incorrect: A static route points to an unreachable next hop** — This observation instead supports Route next hop. Correct next-hop reachability or route configuration.

### n10-rc4-5.3-47 — comprehension

An incident review proposes Duplicate IP as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: ARP mapping for one IP alternates between two MAC addresses** — Investigate duplicate address assignment and resolve the conflict.
- **Incorrect: Windows host has 169.254.20.5 after DHCP timeout** — This observation instead supports APIPA. Investigate DHCP reachability and lease availability.
- **Incorrect: Host treats remote addresses as local and ARPs instead of routing** — This observation instead supports Incorrect subnet mask. Correct the prefix length to match the intended subnet.
- **Incorrect: A static printer address is also offered by DHCP** — This observation instead supports DHCP exclusion. Exclude the static address or use a reservation.

### n10-rc4-5.3-48 — comprehension

An incident review proposes Incorrect subnet mask as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A permit rule is applied to the wrong interface direction** — This observation instead supports ACL direction. Verify policy attachment and traffic direction.
- **Incorrect: VLAN interface is down and no active member ports exist** — This observation instead supports SVI down. Verify VLAN existence and active forwarding membership.
- **Correct: Host treats remote addresses as local and ARPs instead of routing** — Correct the prefix length to match the intended subnet.
- **Incorrect: Clients on a remote subnet send Discover but server never receives it** — This observation instead supports DHCP relay. Configure or repair relay on the routed client subnet.

### n10-rc4-5.3-49 — comprehension

An incident review proposes DHCP relay as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Windows host has 169.254.20.5 after DHCP timeout** — This observation instead supports APIPA. Investigate DHCP reachability and lease availability.
- **Correct: Clients on a remote subnet send Discover but server never receives it** — Configure or repair relay on the routed client subnet.
- **Incorrect: An access port references a VLAN absent from the switch database** — This observation instead supports VLAN database. Create the authorized VLAN and verify membership.
- **Incorrect: A redundant path unexpectedly forwards after STP configuration changes** — This observation instead supports Port role verification. Inspect spanning-tree roles and topology before modifying links.

### n10-rc4-5.3-50 — comprehension

An incident review proposes APIPA as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A static route points to an unreachable next hop** — This observation instead supports Route next hop. Correct next-hop reachability or route configuration.
- **Correct: Windows host has 169.254.20.5 after DHCP timeout** — Investigate DHCP reachability and lease availability.
- **Incorrect: VLAN interface is down and no active member ports exist** — This observation instead supports SVI down. Verify VLAN existence and active forwarding membership.
- **Incorrect: Broadcast traffic surges after an unmanaged redundant link is added** — This observation instead supports Network loop. A Layer 2 loop can circulate frames and destabilize MAC learning.

### n10-rc4-5.3-51 — comprehension

An incident review proposes SVI down as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A static printer address is also offered by DHCP** — This observation instead supports DHCP exclusion. Exclude the static address or use a reservation.
- **Incorrect: An access switch becomes root after its priority is lowered** — This observation instead supports Root bridge selection. Spanning Tree Protocol elects the lowest bridge ID.
- **Incorrect: A redundant path unexpectedly forwards after STP configuration changes** — This observation instead supports Port role verification. Inspect spanning-tree roles and topology before modifying links.
- **Correct: VLAN interface is down and no active member ports exist** — Verify VLAN existence and active forwarding membership.

### n10-rc4-5.3-52 — comprehension

An incident review proposes Port role verification as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A non-root switch selects its best path toward the root** — This observation instead supports Root port. The root port is the best path to the root bridge.
- **Correct: A redundant path unexpectedly forwards after STP configuration changes** — Inspect spanning-tree roles and topology before modifying links.
- **Incorrect: A permit rule is applied to the wrong interface direction** — This observation instead supports ACL direction. Verify policy attachment and traffic direction.
- **Incorrect: A static route points to an unreachable next hop** — This observation instead supports Route next hop. Correct next-hop reachability or route configuration.

### n10-rc4-5.3-53 — comprehension

An incident review proposes Route next hop as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A redundant RSTP path is available but not forwarding** — This observation instead supports Alternate port. An alternate port provides a backup path toward the root.
- **Incorrect: An access port references a VLAN absent from the switch database** — This observation instead supports VLAN database. Create the authorized VLAN and verify membership.
- **Correct: A static route points to an unreachable next hop** — Correct next-hop reachability or route configuration.
- **Incorrect: A static printer address is also offered by DHCP** — This observation instead supports DHCP exclusion. Exclude the static address or use a reservation.

### n10-rc4-5.3-54 — comprehension

An incident review proposes DHCP exclusion as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: A static printer address is also offered by DHCP** — Exclude the static address or use a reservation.
- **Incorrect: RSTP prevents data forwarding on a redundant path** — This observation instead supports Discarding state. Discarding prevents user frame forwarding while processing relevant control traffic.
- **Incorrect: A permit rule is applied to the wrong interface direction** — This observation instead supports ACL direction. Verify policy attachment and traffic direction.
- **Incorrect: Broadcast traffic surges after an unmanaged redundant link is added** — This observation instead supports Network loop. A Layer 2 loop can circulate frames and destabilize MAC learning.

### n10-rc4-5.3-55 — comprehension

An incident review proposes ACL direction as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: A permit rule is applied to the wrong interface direction** — Verify policy attachment and traffic direction.
- **Incorrect: An access switch becomes root after its priority is lowered** — This observation instead supports Root bridge selection. Spanning Tree Protocol elects the lowest bridge ID.
- **Incorrect: A spanning-tree port learns MAC addresses but does not forward user frames** — This observation instead supports Learning state. Learning builds the MAC table before forwarding.
- **Incorrect: An access port references a VLAN absent from the switch database** — This observation instead supports VLAN database. Create the authorized VLAN and verify membership.

