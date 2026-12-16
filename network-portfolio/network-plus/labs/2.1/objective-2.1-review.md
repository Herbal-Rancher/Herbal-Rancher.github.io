# Objective 2.1 — Routing technologies

Herbal Rancher & Chat Cat | Professional Readiness Edition

Learn. Practice. Test. Retest. Master.

Scope: CompTIA Network+ N10-009, objective 2.1, objectives document version 5.0. Original instructional examples; not official exam questions.

## 1. Follow a packet

A host at 192.168.10.77/24 sends to 192.168.20.8. The host determines that the destination is remote, resolves its default gateway MAC address using Address Resolution Protocol (ARP), and sends an Ethernet frame to that gateway. The router removes the incoming Layer 2 framing, looks up the destination IP in its forwarding information, decrements Time to Live (TTL), and creates new Layer 2 framing for the next hop. Unless translation is configured, the IP source and destination remain unchanged. A return route is also needed.

## 2. Route learning and installation

Connected routes arise from operational interfaces. Static routes are manually configured. Dynamic routing protocols exchange reachability information. A routing protocol selects eligible paths using its own rules; administrative distance (AD) on Cisco IOS helps select among route sources for an identical prefix. Lower AD is preferred. Forwarding then uses the longest matching installed prefix, not the lowest AD across different prefixes.

| Source | Common Cisco IOS AD |
|---|---:|
| Connected | 0 |
| Static | 1 |
| External BGP | 20 |
| Internal EIGRP | 90 |
| OSPF | 110 |
| RIP | 120 |
| Internal BGP | 200 |

Values are configurable. Metrics across protocols are not directly comparable.

## 3. Static and floating static routes

Example Cisco IOS commands (assume reachable next hops):

```text
ip route 172.16.8.0 255.255.255.0 10.0.0.2
ip route 172.16.8.0 255.255.255.0 10.0.0.3 200
ip route 0.0.0.0 0.0.0.0 10.0.0.1
show ip route
```

The second route is a floating backup for the identical prefix. A remote outage may require reachability tracking because the local next hop can remain reachable.

## 4. Dynamic routing

| Protocol | Type | Selection basis |
|---|---|---|
| Open Shortest Path First (OSPF) | Link state | Accumulated cost within comparable path types |
| Enhanced Interior Gateway Routing Protocol (EIGRP) | Advanced distance vector | Composite metric, default bandwidth and delay |
| Border Gateway Protocol (BGP) | Path vector | Policy and path attributes |
| Routing Information Protocol (RIP), supplemental | Distance vector | Hop count |

OSPF builds a link-state database and uses Shortest Path First (SPF). Example: costs 10+10+10 beat 5+40. EIGRP uses Diffusing Update Algorithm (DUAL); a feasible successor is a prequalified loop-free alternate. BGP exchanges reachability between autonomous systems (ASes); external BGP (eBGP) connects different ASes, internal BGP (iBGP) operates within one AS. BGP uses TCP 179. Local preference can override a shorter AS_PATH. Convergence is the process of stabilizing reachability after change.

## 5. Longest prefix match

Destination 192.168.10.77 matches 192.168.0.0/16, 192.168.10.0/24, and 192.168.10.64/26 (range .64–.127). The /26 wins even if learned by OSPF and the /24 is static. If /26 is withdrawn, /24 wins. A default route /0 matches any IPv4 destination but is least specific. Without a match, the router drops the packet.

## 6. Network Address Translation (NAT) and Port Address Translation (PAT)

Static NAT provides a fixed one-to-one mapping. Dynamic NAT allocates addresses from a pool. PAT distinguishes simultaneous flows using translated transport identifiers, allowing many hosts to share an address. Example: 10.0.0.5:51000 becomes 203.0.113.5:62001; 10.0.0.6:51000 becomes 203.0.113.5:62002. Return traffic is reverse-translated using the mapping. NAT is not encryption or a firewall substitute. Inspect with `show ip nat translations`.

## 7. First Hop Redundancy Protocol (FHRP)

Two routers share a Virtual IP (VIP) 192.168.1.1; physical addresses .2 and .3. Hosts use .1 as gateway. Hot Standby Router Protocol (HSRP) or Virtual Router Redundancy Protocol (VRRP) coordinates ownership. Tracking can detect upstream failure; preemption controls whether a preferred router can reclaim its role. Failover does not guarantee preservation of all stateful sessions.

## 8. Subinterfaces and inter-VLAN routing

A Virtual Local Area Network (VLAN) separates broadcast domains. Router-on-a-stick uses an IEEE 802.1Q trunk and a logical routed interface for each VLAN. Example Cisco IOS:

```text
interface GigabitEthernet0/0
 no shutdown
interface GigabitEthernet0/0.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
interface GigabitEthernet0/0.30
 encapsulation dot1Q 30
 ip address 192.168.30.1 255.255.255.0
```

The switch trunk must carry both VLANs. Hosts use their own subnet gateway. The parent link must be operational. Check `show ip interface brief`, `show interfaces trunk` on the switch, and `show ip route`.

## 9. Guided lab

Open [routing-learning-lab.html](routing-learning-lab.html). Work through route matching, route installation, OSPF cost, PAT and gateway failover independently. All examples are illustrative; no live network changes occur.

## 10. Assessment and explanations

### n10-rc4-2.1-01 — Static routing

A branch has one upstream router at 10.0.0.1. Which route provides access to destinations not otherwise listed?

- **A. 224.0.0.0/4 — Incorrect:** This is multicast address space.
- **B. 10.0.0.1/32 via itself — Incorrect:** A host route does not cover arbitrary destinations.
- **C. 0.0.0.0/0 via 10.0.0.1 — Correct:** A default route matches otherwise unmatched destinations.
- **D. 127.0.0.0/8 — Incorrect:** Loopback addresses are local to a host.

### n10-rc4-2.1-02 — Static routing

A Cisco router needs a static route to 172.16.8.0/24 through 10.0.0.2. Which command is correct?

- **A. ip route 10.0.0.2 255.255.255.0 172.16.8.0 — Incorrect:** The destination and next hop are reversed.
- **B. ip default-gateway 172.16.8.0 — Incorrect:** This is not the required static route on a routing-enabled router.
- **C. ip route 172.16.8.0 255.255.255.0 10.0.0.2 — Correct:** The command specifies destination, mask and next hop.
- **D. ip address 172.16.8.0 255.255.255.0 — Incorrect:** This configures an interface address, not a route.

### n10-rc4-2.1-03 — Static routing

A static route points to a next hop that cannot be resolved through any valid route. Why is it absent from the routing table?

- **A. The destination is private — Incorrect:** Private networks can be routed internally.
- **B. The next hop is unreachable — Correct:** Recursive next-hop resolution must succeed for this route to be usable.
- **C. Static routes require OSPF — Incorrect:** Static routes do not require OSPF.
- **D. The mask must be /32 — Incorrect:** Network routes can use many prefix lengths.

### n10-rc4-2.1-04 — Static routing

An internal OSPF route has AD 110. A backup static route to the identical prefix should activate only when OSPF is withdrawn. Which static AD should be configured?

- **A. 1 — Incorrect:** This would normally override OSPF.
- **B. 90 — Incorrect:** This is lower than OSPF's AD.
- **C. 200 — Correct:** A higher AD makes the static route less preferred.
- **D. 0 — Incorrect:** This is lower than OSPF's AD.

### n10-rc4-2.1-05 — Static routing

A primary static route uses a reachable next hop, but the ISP has failed farther upstream. Why might a floating static route not activate?

- **A. The backup needs a lower AD — Incorrect:** That would make it primary under normal conditions.
- **B. The primary next hop remains reachable; tracking may be needed — Correct:** Local reachability does not prove end-to-end service availability.
- **C. Static routes always detect remote outages — Incorrect:** They do not inherently probe remote service health.
- **D. The backup must use a longer prefix — Incorrect:** That would change forwarding preference rather than provide equivalent-prefix backup.

### n10-rc4-2.1-06 — Static routing

What does a connected route represent?

- **A. A network attached to an operational configured interface — Correct:** The router learns this network from its own interface configuration.
- **B. A network advertised by BGP — Incorrect:** That is a dynamically learned route.
- **C. A manually configured default route — Incorrect:** That is static configuration.
- **D. A NAT translation entry — Incorrect:** Translation state is not a connected route.

### n10-rc4-2.1-07 — Static routing

R1 reaches a remote LAN through R2. Outbound packets arrive, but replies fail because R2 lacks a route to the source LAN. What is needed?

- **A. A longer Ethernet cable — Incorrect:** Forward delivery already works.
- **B. A new VLAN ID on the source host — Incorrect:** The stated issue is missing return routing.
- **C. A lower MTU on every interface — Incorrect:** No size-related failure is described.
- **D. A valid return route on R2 — Correct:** Bidirectional communication requires a usable return path.

### n10-rc4-2.1-08 — Static routing

A single remote host 203.0.113.9 needs a special next hop without changing routes for other hosts. Which prefix should be configured?

- **A. 203.0.0.0/16 — Incorrect:** This covers a much broader range.
- **B. 0.0.0.0/0 — Incorrect:** This is a catch-all route.
- **C. 203.0.113.0/24 — Incorrect:** This affects an entire subnet.
- **D. 203.0.113.9/32 — Correct:** A host route matches exactly one IPv4 address.

### n10-rc4-2.1-09 — Dynamic routing

Which advantage distinguishes dynamic routing from manually maintained static routes?

- **A. No control traffic — Incorrect:** Dynamic protocols generate control traffic.
- **B. Automatic adaptation to learned topology changes — Correct:** Routing protocols exchange reachability and recalculate paths.
- **C. No configuration required — Incorrect:** Protocols require appropriate configuration and policy.
- **D. Guaranteed zero downtime — Incorrect:** Convergence can cause disruption.

### n10-rc4-2.1-10 — Dynamic routing

Which protocol is classified as link state?

- **A. EIGRP — Incorrect:** Enhanced Interior Gateway Routing Protocol is advanced distance vector.
- **B. ARP — Incorrect:** Address Resolution Protocol resolves local IP-to-MAC mappings.
- **C. BGP — Incorrect:** Border Gateway Protocol is path vector.
- **D. OSPF — Correct:** Open Shortest Path First uses link-state information.

### n10-rc4-2.1-11 — Dynamic routing

Which protocol is primarily used to exchange routing information between autonomous systems?

- **A. OSPF — Incorrect:** OSPF is an interior gateway protocol.
- **B. EIGRP — Incorrect:** EIGRP is an interior gateway protocol.
- **C. DHCP — Incorrect:** Dynamic Host Configuration Protocol assigns host configuration.
- **D. BGP — Correct:** Border Gateway Protocol supports inter-AS policy-based routing.

### n10-rc4-2.1-12 — Dynamic routing

What is routing convergence?

- **A. Conversion of private addresses to public addresses — Incorrect:** That is NAT.
- **B. Routers reaching a consistent view of relevant reachability after changes — Correct:** Convergence describes stabilization after topology updates.
- **C. Encryption of every routing update — Incorrect:** Encryption is a separate security capability.
- **D. All routers using the same IP address — Incorrect:** That would create addressing conflicts.

### n10-rc4-2.1-13 — OSPF

OSPF has two paths in the same area with total costs 30 and 50. Which is preferred under ordinary shortest-path selection?

- **A. Cost 50 — Incorrect:** Higher cost is less preferred.
- **B. Cost 30 — Correct:** OSPF prefers the lower accumulated cost.
- **C. The path with more routers — Incorrect:** Hop count alone is not OSPF's metric.
- **D. Both regardless of cost — Incorrect:** Equal-cost multipath requires equal eligible costs.

### n10-rc4-2.1-14 — OSPF

Path A has link costs 10, 10, 10. Path B has link costs 5, 40. Which OSPF path is preferred?

- **A. Both, cost 10 — Incorrect:** Neither path has total cost 10.
- **B. Path B, cost 45 — Incorrect:** Fewer hops do not override higher cost.
- **C. Path A, cost 30 — Correct:** Accumulated cost is lower than 45 despite more hops.
- **D. Path B, cost 5 — Incorrect:** The first link alone does not determine total cost.

### n10-rc4-2.1-15 — OSPF

What information does an OSPF router use to calculate shortest paths within an area?

- **A. Only the default gateway address — Incorrect:** That is insufficient to calculate topology paths.
- **B. DNS resource records — Incorrect:** Name resolution does not provide OSPF topology.
- **C. A link-state database — Correct:** The database represents the area's topology.
- **D. A NAT port table — Incorrect:** Translation mappings are unrelated.

### n10-rc4-2.1-16 — OSPF

Two directly connected OSPF routers have different area IDs on their shared link. Why does adjacency fail?

- **A. Both use private IPs — Incorrect:** Private addressing is valid.
- **B. Their router IDs differ — Incorrect:** Unique router IDs are required, not identical IDs.
- **C. Both have AD 110 — Incorrect:** Administrative distance does not establish adjacency.
- **D. Area configuration must agree on that link — Correct:** Area mismatch prevents ordinary adjacency formation.

### n10-rc4-2.1-17 — OSPF

A redundant OSPF path has equal cost and is eligible for multipath. What may the router do?

- **A. Choose the higher AD — Incorrect:** Both paths come from the same protocol.
- **B. Install both next hops for equal-cost multipath — Correct:** Supported ECMP can distribute flows across equal-cost paths.
- **C. Discard both routes — Incorrect:** Equal cost is not inherently invalid.
- **D. Translate destination addresses — Incorrect:** ECMP does not require NAT.

### n10-rc4-2.1-18 — EIGRP

Which algorithm is associated with EIGRP?

- **A. DUAL — Correct:** Diffusing Update Algorithm supports loop-free route selection and convergence.
- **B. DNS64 — Incorrect:** This synthesizes IPv6 DNS records.
- **C. STP — Incorrect:** Spanning Tree Protocol prevents Layer 2 loops.
- **D. SPF — Incorrect:** Shortest Path First is associated with OSPF.

### n10-rc4-2.1-19 — EIGRP

Which parameters are used by default in the classic EIGRP composite metric?

- **A. Hop count only — Incorrect:** That describes RIP's metric.
- **B. Minimum bandwidth and cumulative delay — Correct:** Default K values emphasize bandwidth and delay.
- **C. AS path length only — Incorrect:** That is a BGP attribute.
- **D. VLAN ID and MTU only — Incorrect:** These are not the default metric inputs.

### n10-rc4-2.1-20 — EIGRP

Two eligible EIGRP routes to the same prefix have computed metrics 25600 and 51200. Which is preferred?

- **A. Both always — Incorrect:** Unequal-cost sharing requires additional conditions and configuration.
- **B. 25600 — Correct:** The lower EIGRP metric is preferred.
- **C. 51200 — Incorrect:** Higher metric is less preferred.
- **D. The one with higher VLAN ID — Incorrect:** VLAN identifiers do not select EIGRP paths.

### n10-rc4-2.1-21 — EIGRP

An EIGRP successor fails and a feasible successor is already available. What is the benefit?

- **A. All traffic must use a default route — Incorrect:** An eligible specific backup is available.
- **B. The router must wait for DNS — Incorrect:** DNS is unrelated to EIGRP convergence.
- **C. The backup must be manually configured — Incorrect:** EIGRP can learn feasible successors dynamically.
- **D. A prequalified loop-free backup can be used rapidly — Correct:** The feasibility condition permits a safe alternate path.

### n10-rc4-2.1-22 — BGP

What does the BGP AS_PATH attribute describe?

- **A. A list of NAT ports — Incorrect:** Translation state is unrelated.
- **B. The OSPF cost of each link — Incorrect:** OSPF link costs are not AS_PATH.
- **C. Every physical switch port — Incorrect:** BGP does not list all Layer 2 hops.
- **D. Autonomous systems traversed by a route advertisement — Correct:** It supports policy decisions and AS-level loop prevention.

### n10-rc4-2.1-23 — BGP

A company prefers one ISP for outbound traffic even though another advertises a shorter AS path. Which BGP attribute can express this internal preference?

- **A. Ethernet FCS — Incorrect:** Frame Check Sequence detects frame corruption.
- **B. Local preference — Correct:** Higher local preference can favor an exit before AS path length is considered.
- **C. DHCP lease time — Incorrect:** Lease duration does not influence BGP policy.
- **D. OSPF hello interval — Incorrect:** This controls OSPF neighbor discovery.

### n10-rc4-2.1-24 — BGP

A BGP router receives a route containing its own AS number in AS_PATH. Under ordinary loop-prevention behavior what happens?

- **A. Reject the route — Correct:** The router detects a potential AS-level routing loop.
- **B. Send an ARP broadcast to all ASes — Incorrect:** ARP is local-link resolution.
- **C. Install it as a connected route — Incorrect:** It was learned through BGP, not a local interface.
- **D. Increase the subnet mask — Incorrect:** Prefix length is not changed to prevent this loop.

### n10-rc4-2.1-25 — BGP

What distinguishes eBGP from iBGP?

- **A. eBGP is static and iBGP dynamic — Incorrect:** Both are BGP sessions.
- **B. eBGP uses UDP and iBGP TCP — Incorrect:** Both normally use TCP port 179.
- **C. eBGP uses IPv4 and iBGP uses IPv6 — Incorrect:** Both can carry multiple address families.
- **D. eBGP peers are in different ASes; iBGP peers are in the same AS — Correct:** The distinction is autonomous-system membership.

### n10-rc4-2.1-26 — BGP

A firewall permits ICMP between BGP peers but blocks TCP 179. What is the likely result?

- **A. BGP uses UDP 179 — Incorrect:** BGP normally uses TCP.
- **B. BGP uses ICMP instead — Incorrect:** ICMP does not transport BGP updates.
- **C. The BGP session cannot establish normally — Correct:** Reachability alone does not permit the required TCP session.
- **D. OSPF automatically replaces BGP — Incorrect:** No such automatic substitution is implied.

### n10-rc4-2.1-27 — Route selection

Installed routes include 10.0.0.0/8 and 10.20.0.0/16. Which matches destination 10.20.5.9 most specifically?

- **A. Both equally — Incorrect:** Prefix lengths differ.
- **B. 10.0.0.0/8 — Incorrect:** It is less specific.
- **C. 10.20.0.0/16 — Correct:** Both match, but /16 is longer.
- **D. Neither — Incorrect:** Both contain the destination.

### n10-rc4-2.1-28 — Route selection

Installed routes are 192.168.25.0/24 and 192.168.25.64/27. Which forwards traffic to 192.168.25.77?

- **A. Default route — Incorrect:** A more specific route exists.
- **B. 192.168.25.224/27 — Incorrect:** This range does not contain .77.
- **C. 192.168.25.0/24 — Incorrect:** It matches but is less specific.
- **D. 192.168.25.64/27 — Correct:** The /27 spans .64 through .95.

### n10-rc4-2.1-29 — Route selection

A static /24 has AD 1 and an installed OSPF /26 has AD 110. The destination matches both. Which is used for forwarding?

- **A. OSPF /26 — Correct:** Longest prefix match governs forwarding among installed routes.
- **B. Both equally — Incorrect:** The prefixes are not equally specific.
- **C. Static /24 — Incorrect:** AD is not compared across different matching prefixes at forwarding time.
- **D. Neither — Incorrect:** Both match and are installed.

### n10-rc4-2.1-30 — Route selection

A Cisco router learns the same /24 through internal EIGRP and OSPF with default AD values. Which source is preferred?

- **A. The route with the numerically smaller IP — Incorrect:** Destination prefix is identical.
- **B. Internal EIGRP — Correct:** AD 90 is lower than OSPF's 110.
- **C. Both always — Incorrect:** Different source preferences do not automatically permit multipath.
- **D. OSPF — Incorrect:** AD 110 is higher.

### n10-rc4-2.1-31 — Route selection

An OSPF metric is 20 and an EIGRP metric is 25600 for the same prefix. Why should these numbers not be directly compared?

- **A. Both metrics represent milliseconds — Incorrect:** Neither is simply a measured delay in milliseconds.
- **B. OSPF always wins because 20 is smaller — Incorrect:** The numerical comparison is invalid across protocols.
- **C. Protocols calculate metrics differently; route-source preference is evaluated separately — Correct:** Different metric scales are not equivalent.
- **D. EIGRP always wins because its metric is larger — Incorrect:** Larger metric is not a universal preference.

### n10-rc4-2.1-32 — Route selection

An installed 172.16.8.0/21 route and a default route exist. Destination is 172.16.15.9. Which is used?

- **A. 172.16.8.0/21 — Correct:** The third-octet range is 8 through 15.
- **B. 172.16.16.0/21 — Incorrect:** That range begins at 16.
- **C. 172.16.15.0/24 — Incorrect:** This route was not listed.
- **D. Default route — Incorrect:** The /21 matches more specifically.

### n10-rc4-2.1-33 — Route selection

The routing table has 10.4.0.0/16 only, with no default. A packet arrives for 10.5.1.1. What happens?

- **A. The router drops the packet because no route matches — Correct:** It may also generate an ICMP unreachable subject to policy.
- **B. It broadcasts to all interfaces — Incorrect:** Routers do not flood unmatched IP packets.
- **C. It creates a static route automatically — Incorrect:** A missing route does not create one.
- **D. It forwards using 10.4.0.0/16 — Incorrect:** The destination is outside that prefix.

### n10-rc4-2.1-34 — Route selection

A /32 host route is withdrawn while a matching /24 remains installed. What happens to packets for that host?

- **A. They must be dropped — Incorrect:** A matching route remains.
- **B. The /24 changes to /32 — Incorrect:** Withdrawal does not modify another prefix.
- **C. The router compares all MAC addresses — Incorrect:** IP prefix matching is the relevant decision.
- **D. They use the /24 route — Correct:** The next most specific installed match becomes preferred.

### n10-rc4-2.1-35 — Route selection

What does administrative distance represent on Cisco IOS?

- **A. Number of host bits — Incorrect:** That is derived from prefix length.
- **B. Packet latency — Incorrect:** It is not measured in milliseconds.
- **C. Physical cable length — Incorrect:** It is not a distance measurement.
- **D. Preference for a route source — Correct:** Lower values are preferred for competing valid routes to the same prefix.

### n10-rc4-2.1-36 — Route selection

A Cisco routing entry reads O 10.9.0.0/16 [110/30] via 192.0.2.2. What does 30 represent?

- **A. Next-hop IP — Incorrect:** That is 192.0.2.2.
- **B. Prefix length — Incorrect:** That is 16.
- **C. Administrative distance — Incorrect:** That is 110.
- **D. OSPF metric — Correct:** The bracketed values are administrative distance and metric.

### n10-rc4-2.1-37 — NAT

An internal server must have a stable one-to-one public address mapping. Which mechanism fits?

- **A. OSPF — Incorrect:** This exchanges routing information.
- **B. DHCP relay — Incorrect:** This forwards DHCP messages.
- **C. Static NAT — Correct:** A fixed mapping associates internal and external addresses.
- **D. Dynamic NAT pool only — Incorrect:** Pool assignments need not remain stable.

### n10-rc4-2.1-38 — NAT

A pool of five public addresses supports dynamic one-to-one NAT. All five are in use. What happens to a sixth simultaneous mapping request?

- **A. It automatically uses PAT — Incorrect:** PAT requires appropriate configuration.
- **B. It changes the OSPF metric — Incorrect:** Routing metrics do not expand the pool.
- **C. It cannot obtain a mapping until capacity is available — Correct:** One-to-one pool capacity is exhausted.
- **D. It automatically receives a sixth public address — Incorrect:** The configured pool has only five.

### n10-rc4-2.1-39 — NAT

A server is reachable internally but inbound connections to its public NAT address fail. The mapping is correct. What should be checked next?

- **A. Disable all security controls permanently — Incorrect:** This is unsafe and unnecessary.
- **B. Firewall policy and upstream reachability — Correct:** NAT does not automatically permit inbound traffic or ensure routing.
- **C. Only the server's MAC vendor — Incorrect:** Vendor identity does not establish reachability.
- **D. The number of OSPF areas regardless of topology — Incorrect:** No evidence identifies OSPF areas as the issue.

### n10-rc4-2.1-40 — NAT

Which statement about NAT and security is accurate?

- **A. NAT encrypts payloads — Incorrect:** NAT does not inherently encrypt.
- **B. NAT authenticates users — Incorrect:** It does not establish identity.
- **C. NAT is address translation, not a substitute for firewall policy — Correct:** Translation and access enforcement are distinct functions.
- **D. NAT guarantees protection from malware — Incorrect:** It cannot guarantee endpoint security.

### n10-rc4-2.1-41 — PAT

Many private clients must share one public IPv4 address for outbound TCP sessions. Which mechanism fits?

- **A. DNS round robin — Incorrect:** This distributes name resolution responses.
- **B. VLAN tagging — Incorrect:** This identifies Layer 2 segments.
- **C. PAT — Correct:** Port Address Translation distinguishes flows using transport identifiers.
- **D. Static one-to-one NAT — Incorrect:** This requires distinct external addresses for simultaneous one-to-one mappings.

### n10-rc4-2.1-42 — PAT

Two clients use source TCP port 51000 to reach the same remote HTTPS server through one public IP. How can PAT distinguish them?

- **A. Assign distinct translated source ports — Correct:** Unique translated flow mappings permit correct return delivery.
- **B. Change both destination ports to 80 — Incorrect:** This changes the requested service.
- **C. Assign both the same translated tuple — Incorrect:** Identical tuples would be ambiguous.
- **D. Use identical internal IPs — Incorrect:** That introduces addressing conflicts.

### n10-rc4-2.1-43 — PAT

A PAT entry maps 10.0.0.5:51000 to 203.0.113.5:62001. A reply arrives for the translated endpoint. What is restored?

- **A. Destination 203.0.113.5:51000 — Incorrect:** The public IP would remain incorrectly translated.
- **B. Source 10.0.0.5:51000 — Incorrect:** The internal endpoint is the reply destination.
- **C. Destination 10.0.0.5:51000 — Correct:** The reverse mapping restores the internal destination tuple.
- **D. Destination 10.0.0.5:62001 — Incorrect:** The original internal port must be restored.

### n10-rc4-2.1-44 — PAT

New outbound sessions fail during peak demand, but established PAT sessions continue. Logs report translation allocation failures. What is likely?

- **A. Translation resource exhaustion — Correct:** Port or state capacity may prevent new mappings.
- **B. A broken cable to all clients — Incorrect:** Existing traffic would also be affected.
- **C. An incorrect default gateway on every host — Incorrect:** Established sessions still work and logs identify allocation failure.
- **D. A VLAN native mismatch on every link — Incorrect:** The evidence points to translation capacity.

### n10-rc4-2.1-45 — PAT

Which Cisco command is useful for inspecting active NAT and PAT mappings?

- **A. show ip ospf neighbor — Incorrect:** It displays OSPF neighbors.
- **B. show spanning-tree — Incorrect:** It displays STP state.
- **C. show vlan brief — Incorrect:** It displays VLAN membership.
- **D. show ip nat translations — Correct:** It displays translation entries.

### n10-rc4-2.1-46 — FHRP

What is the primary purpose of a First Hop Redundancy Protocol?

- **A. Replace DNS — Incorrect:** It does not resolve names.
- **B. Increase host subnet size — Incorrect:** It does not alter subnet capacity.
- **C. Encrypt all LAN frames — Incorrect:** It is not a link encryption protocol.
- **D. Provide a resilient default gateway — Correct:** Multiple routers coordinate a shared gateway identity.

### n10-rc4-2.1-47 — FHRP

Two routers use physical IPs 192.168.1.2 and .3 with a shared virtual IP .1. What default gateway should clients use?

- **A. 192.168.1.2 only — Incorrect:** This bypasses the shared gateway benefit.
- **B. 192.168.1.1 — Correct:** The virtual IP remains the gateway across failover.
- **C. 192.168.1.3 only — Incorrect:** This pins clients to one physical router.
- **D. 192.168.1.255 — Incorrect:** This is the broadcast address for a /24, not the VIP.

### n10-rc4-2.1-48 — FHRP

An HSRP active router fails. A healthy standby takes over. What client change is normally required?

- **A. Change all host IP addresses — Incorrect:** Host addressing is unchanged.
- **B. Change every subnet mask — Incorrect:** The subnet remains the same.
- **C. Replace DNS records — Incorrect:** Gateway failover is unrelated to DNS.
- **D. None; retain the virtual gateway IP — Correct:** The redundancy protocol transfers gateway responsibility.

### n10-rc4-2.1-49 — FHRP

An active gateway loses its upstream link but remains healthy on the LAN. What feature can help trigger gateway failover?

- **A. A new SSID — Incorrect:** Wireless naming is unrelated.
- **B. A higher client MTU — Incorrect:** Frame size does not detect upstream reachability.
- **C. A larger DHCP pool — Incorrect:** Address capacity does not detect upstream failure.
- **D. Upstream interface or reachability tracking — Correct:** Tracking can reduce priority or otherwise trigger a role change.

### n10-rc4-2.1-50 — FHRP

Which protocol is an open-standard first-hop redundancy protocol?

- **A. HSRP — Incorrect:** Hot Standby Router Protocol originated as Cisco proprietary technology.
- **B. VRRP — Correct:** Virtual Router Redundancy Protocol is standardized.
- **C. LACP — Incorrect:** Link Aggregation Control Protocol bundles links.
- **D. BGP — Incorrect:** BGP exchanges routing reachability.

### n10-rc4-2.1-51 — FHRP

A preferred HSRP router recovers, but the current active router stays active. Which setting controls whether the preferred router can reclaim the role?

- **A. PAT overload — Incorrect:** This controls translation sharing.
- **B. OSPF cost — Incorrect:** This does not directly control HSRP role preemption.
- **C. Native VLAN — Incorrect:** This controls untagged trunk traffic.
- **D. Preemption — Correct:** When configured, a higher-priority router can reclaim the active role.

### n10-rc4-2.1-52 — Subinterfaces

Why use router subinterfaces with an 802.1Q trunk?

- **A. Increase physical port speed — Incorrect:** Logical interfaces do not increase line rate.
- **B. Combine all VLANs into one broadcast domain — Incorrect:** Subinterfaces preserve separate Layer 3 networks.
- **C. Provide separate Layer 3 interfaces for multiple VLANs on one physical link — Correct:** Each subinterface can terminate a tagged VLAN.
- **D. Eliminate IP routing — Incorrect:** Inter-VLAN communication still requires routing.

### n10-rc4-2.1-53 — Subinterfaces

VLAN 30 uses 192.168.30.0/24. Which Cisco subinterface configuration associates it with VLAN 30?

- **A. switchport access vlan 30 on a routed subinterface — Incorrect:** This is a switchport command, not router subinterface encapsulation.
- **B. ip route 192.168.30.0 255.255.255.0 192.168.30.1 — Incorrect:** A static route does not create VLAN termination.
- **C. encapsulation dot1Q 20 and the same IP — Incorrect:** The tag selects VLAN 20 instead.
- **D. encapsulation dot1Q 30 and ip address 192.168.30.1 255.255.255.0 — Correct:** The tag and gateway address match the VLAN.

### n10-rc4-2.1-54 — Subinterfaces

VLAN 20 hosts can reach their gateway, but VLAN 30 hosts cannot. The router has correct subinterfaces. The trunk allows only VLAN 20. What is the fix?

- **A. Allow VLAN 30 on the trunk — Correct:** Its tagged frames must traverse the link.
- **B. Change VLAN 30 hosts to /16 — Incorrect:** This does not permit tagged frames.
- **C. Remove VLAN 20 from the trunk — Incorrect:** This breaks working traffic.
- **D. Configure PAT on the router — Incorrect:** Translation does not fix missing VLAN transport.

### n10-rc4-2.1-55 — Subinterfaces

All router-on-a-stick VLAN gateways become unreachable after the parent physical interface is shut down. Why?

- **A. Subinterfaces depend on the parent link — Correct:** Logical interfaces cannot carry traffic over a disabled parent.
- **B. OSPF AD changed — Incorrect:** Administrative distance does not restore physical connectivity.
- **C. Each VLAN independently exhausted DHCP — Incorrect:** The shared failure follows the parent shutdown.
- **D. All VLAN IDs became invalid — Incorrect:** Shutdown does not change VLAN IDs.

### n10-rc4-2.1-56 — Subinterfaces

A VLAN 10 host sends traffic to VLAN 20 through router-on-a-stick. What happens at the router?

- **A. Broadcast the packet to every VLAN — Incorrect:** Normal unicast routing does not flood all VLANs.
- **B. Route the IP packet and reframe it for VLAN 20 — Correct:** The router terminates the incoming Layer 2 frame and creates an outgoing frame for the destination VLAN.
- **C. Forward the original frame unchanged across VLANs — Incorrect:** Routing requires new Layer 2 encapsulation.
- **D. Replace the destination IP with the VLAN ID — Incorrect:** VLAN IDs are not IP destinations.

### n10-rc4-2.1-57 — Troubleshooting

A router can ping its directly connected next hop but cannot reach a remote network. Which command best checks whether a route exists?

- **A. show clock — Incorrect:** This displays time.
- **B. show users — Incorrect:** This displays logged-in sessions.
- **C. show ip route — Correct:** It displays installed IPv4 routes and next hops.
- **D. show mac address-table — Incorrect:** This examines Layer 2 forwarding on a switch.

### n10-rc4-2.1-58 — Troubleshooting

A traceroute repeatedly alternates between two routers until probes expire. What is a likely explanation?

- **A. A routing loop — Correct:** Packets repeatedly traverse the same routers until TTL expires.
- **B. A DNS alias — Incorrect:** DNS aliases do not create IP forwarding loops.
- **C. A normal single-hop route — Incorrect:** Repeated routers contradict a single-hop path.
- **D. A successful NAT translation — Incorrect:** Translation alone does not cause repeated hops.

### n10-rc4-2.1-59 — Troubleshooting

After a route change, a router forwards traffic to the wrong ISP only for one small destination subnet. The default route is correct. What should be examined?

- **A. More-specific installed prefixes — Correct:** A specific route overrides the default for matching destinations.
- **B. The switch port speed — Incorrect:** This does not select an ISP by destination prefix.
- **C. Only the default route AD — Incorrect:** Default preference does not override a more specific match.
- **D. The DHCP lease duration — Incorrect:** This does not explain destination-specific forwarding.

### n10-rc4-2.1-60 — Troubleshooting

A routing table contains the correct remote prefix but the outgoing interface is experiencing packet loss. Which conclusion is justified?

- **A. Correct route selection does not guarantee successful delivery — Correct:** Forwarding also depends on link and next-hop health.
- **B. NAT must be disabled — Incorrect:** No translation issue is established.
- **C. The routing table must be empty — Incorrect:** A correct route is present.
- **D. The destination must be multicast — Incorrect:** Packet loss does not imply multicast.
