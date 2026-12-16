# Objective 5.5 — Tools and protocols
Independent N10-009 study material; scope based on objectives version 5.0.
## Diagnostic reference
| Concept or action | Evidence | Interpretation |
|---|---|---|
| Protocol analyzer | Inspect TCP flags and application packet sequences in a capture | A protocol analyzer decodes captured frames and packets. |
| ping | Test basic IP reachability with ICMP echo | Ping sends Internet Control Message Protocol echo probes. |
| traceroute/tracert | Identify responding hops along a network path | Traceroute uses increasing TTL or hop limits to elicit hop responses. |
| nslookup | Query a DNS server for a hostname address | Nslookup performs DNS queries. |
| tcpdump | Capture packets from a Linux interface without a GUI | Tcpdump captures and filters packets from the command line. |
| dig | Inspect DNS answer, authority and flags | Dig provides detailed DNS query output. |
| netstat | Inspect local listening sockets and established connections | Netstat reports socket and connection information. |
| ip/ifconfig/ipconfig | Inspect local interface addressing on the appropriate operating system | These commands display local network configuration; syntax varies by OS. |
| arp | Inspect IPv4 neighbor IP-to-MAC mappings | ARP cache tools display local IPv4 address resolution mappings. |
| Nmap | Inventory listening services on an authorized test host | Nmap can discover hosts and exposed ports within authorized scope. |
| LLDP | Identify adjacent devices across different vendors | Link Layer Discovery Protocol advertises directly connected neighbor information. |
| CDP | Identify a directly attached Cisco neighbor using Cisco discovery | Cisco Discovery Protocol provides neighbor information on supported devices. |
| Speed tester | Measure achievable transfer rate to a controlled endpoint | A speed test measures observed throughput, not guaranteed capacity. |
| Toner | Trace an unlabeled copper cable to a patch panel | A tone generator and probe identify a cable path. |
| Cable tester | Check copper wiremap for opens and shorts | A suitable cable tester identifies wiring faults. |
| Network tap | Obtain a copy of traffic on a monitored physical link | A tap provides traffic copies to monitoring equipment. |
| Wi-Fi analyzer | Inspect wireless channels and signal levels | A wireless analyzer helps assess RF conditions. |
| Visual fault locator | Locate a visible break or severe bend in disconnected fiber | A visual fault locator injects visible light for short-range fault identification; use optical safety precautions. |
| show mac-address-table | Find which switch port learned a host MAC | The MAC address table maps learned addresses to VLANs and ports. |
| show route | Inspect installed routes on a network device | The routing table lists installed prefixes and next hops. |
| show interface | Inspect link state and error counters | Interface output provides status and traffic/error statistics. |
| show config | Inspect configured settings on a network device | Configuration display reveals configured parameters; exact command varies. |
| show arp | Inspect router IPv4 neighbor mappings | ARP output associates local IPv4 neighbors with MAC addresses. |
| show vlan | Inspect VLAN existence and access membership | VLAN output identifies configured VLANs and associated ports. |
| show power | Inspect switch power allocation and PoE status | Power display commands reveal budget and port allocation on supported devices. |

## Practice and answer explanations

### n10-rc4-refined-5.5-05 — analysis

A workstation resolves a server name to 192.0.2.10, but the documented server moved to 192.0.2.20. A direct connection to the new address works. Which test best distinguishes a stale recursive cache from an incorrect authoritative record?

- **Correct: Query the recursive and authoritative DNS servers separately** — Comparing answers and TTLs isolates cached data from the authoritative source.
- **Incorrect: Run a cable wiremap test** — Successful direct connectivity makes a physical wiremap fault unlikely.
- **Incorrect: Inspect the switch PoE budget** — The workstation already has network connectivity.
- **Incorrect: Run traceroute only to the old address** — Path information does not identify which DNS server supplied stale data.

### n10-rc4-r2-5.5-14 — analysis

A client resolves an internal name to an obsolete IP. The authoritative server returns the new IP, but the configured recursive resolver returns the old IP with 900 seconds TTL. Which test best isolates the cause?

- **Incorrect: Inspect switch PoE allocation** — PoE allocation is unrelated to DNS cache state.
- **Incorrect: Run traceroute only to the old IP** — Traceroute tests path behavior, not which resolver holds stale data.
- **Correct: Query the recursive and authoritative servers directly and compare answers and TTL** — Comparing DNS answers and remaining TTL distinguishes cached data from authoritative records.
- **Incorrect: Run a cable continuity test** — Cable continuity cannot explain different DNS answers.

### n10-rc4-r2-5.5-15 — analysis

A server accepts local connections on TCP 443 but remote clients time out. A capture on the server shows incoming SYN packets and outgoing SYN-ACK packets, but no final ACK. Which investigation is most useful?

- **Incorrect: Restart the DNS server** — The client already reaches the server IP.
- **Incorrect: Replace the server certificate** — TLS certificate exchange occurs after the TCP handshake.
- **Incorrect: Check only whether TCP 443 is listening** — The SYN-ACK demonstrates a responding TCP listener.
- **Correct: Capture at the client and inspect the return path for SYN-ACK loss** — The server responds; comparing captures can locate loss or filtering on the return path.

### n10-rc4-r9-5.5-01 — analysis

Windows nslookup app.example 192.0.2.53 returns NXDOMAIN; querying 192.0.2.54 returns 192.0.2.80. What should be compared next?

- **Incorrect: Default gateway MAC** — Both DNS servers responded, so a gateway MAC alone cannot explain the difference.
- **Incorrect: TCP listener on the application** — Name resolution differs before application connection.
- **Incorrect: Cable wiremap** — A wiring fault does not explain two valid but different DNS replies.
- **Correct: Resolver configuration and DNS zone views** — Different resolvers give different existence answers; compare their forwarding, zone and cache state.

### n10-rc4-r9-5.5-02 — application

On Linux, eth0 receives a client connection but the service logs nothing. Which capture command isolates TCP port 443 traffic on that interface?

- **Incorrect: tcpdump -ni lo tcp port 443** — Loopback capture misses traffic arriving on eth0.
- **Incorrect: dig -x 192.0.2.80** — Queries reverse DNS rather than capturing connections.
- **Correct: tcpdump -ni eth0 tcp port 443** — Captures TCP traffic with source or destination port 443 on eth0 without name resolution.
- **Incorrect: ss -lnt** — Lists listening TCP sockets but does not capture incoming packets.

### n10-rc4-r9-5.5-03 — analysis

dig @192.0.2.53 app.example A returns status NOERROR, ANSWER: 0, and an SOA in AUTHORITY. What does this indicate?

- **Incorrect: The A record has TTL zero** — There is no A answer whose TTL can be inspected.
- **Incorrect: The name necessarily does not exist** — NXDOMAIN would indicate nonexistence of the queried name.
- **Correct: No A record returned for the queried name** — NOERROR with an empty answer and SOA is consistent with a negative NODATA response.
- **Incorrect: The resolver timed out** — A DNS response was received.

### n10-rc4-r9-5.5-04 — analysis

Windows netstat -ano shows TCP 127.0.0.1:8080 LISTENING. Remote clients cannot connect to the host LAN address on 8080. What should be checked first?

- **Correct: Service bind address** — The listener is bound only to loopback, not the LAN address.
- **Incorrect: Remote DNS suffix** — Even a correct LAN IP cannot reach a loopback-only listener.
- **Incorrect: Switch trunk allowed VLANs** — The socket output already identifies a local binding limitation.
- **Incorrect: TCP ephemeral port exhaustion** — A listening socket exists; no evidence indicates exhausted client ports.

### n10-rc4-r9-5.5-05 — analysis

Linux ip addr shows eth0 192.168.10.20/24; ip route shows only 192.168.10.0/24 dev eth0. Local peers work but remote destinations fail. What is missing?

- **Correct: A default or appropriate remote route** — Only the connected prefix is installed, so other destinations lack a route.
- **Incorrect: A DNS search domain** — Numeric remote addresses also require a route.
- **Incorrect: An additional local MAC address** — The connected network already works.
- **Incorrect: A longer DHCP lease** — Lease duration does not create a missing route.

### n10-rc4-r9-5.5-06 — analysis

arp -a on a client shows gateway 192.168.1.1 mapped to a MAC different from the documented gateway. What is the best next step?

- **Correct: Verify the gateway MAC and redundancy state against trusted switch/router data** — A changed mapping may reflect legitimate failover or spoofing; corroboration is needed.
- **Incorrect: Declare ARP poisoning proven** — A MAC change alone does not establish malicious activity.
- **Incorrect: Replace the gateway immediately** — The mapping could be legitimate and replacement is premature.
- **Incorrect: Clear all DNS records** — DNS records do not determine local ARP mappings.

### n10-rc4-r9-5.5-07 — analysis

An authorized Nmap TCP scan reports 22 open, 443 closed, 8443 filtered. Which interpretation is supported?

- **Incorrect: 22 proves the SSH version is current** — Port state alone cannot establish software version or patch status.
- **Incorrect: All three services are listening** — Closed and filtered do not establish a listener.
- **Incorrect: 8443 is definitely closed** — Filtered is not equivalent to closed.
- **Correct: 22 accepts connections; 443 rejects probes; 8443 cannot be classified as open or closed due to filtering or lack of response** — These are distinct TCP scan states.

### n10-rc4-r9-5.5-08 — application

A mixed-vendor switch uplink has no CDP neighbor, but LLDP is enabled on both ends. Which command should be tried on Cisco IOS?

- **Incorrect: show cdp neighbors detail** — CDP may not be supported by the other vendor.
- **Incorrect: show ip arp** — Shows IP-to-MAC mappings rather than advertised neighbor identity.
- **Incorrect: show ip route** — Shows routing prefixes, not directly advertised chassis information.
- **Correct: show lldp neighbors detail** — Displays standards-based Link Layer Discovery Protocol neighbor information.

### n10-rc4-r9-5.5-09 — application

Cisco show cdp neighbors lists SW2 on local Gi1/0/24, remote Gi0/1. Which interface on SW2 should be inspected for this link?

- **Incorrect: Gi1/0/24** — This is the local interface.
- **Incorrect: Vlan1** — The management SVI is not the advertised physical port.
- **Correct: Gi0/1** — The Port ID field identifies the remote interface.
- **Incorrect: Gi0/24** — No such remote port is indicated.

### n10-rc4-r9-5.5-10 — analysis

An internet speed test reports 90 Mb/s on a 1 Gb/s LAN. A controlled local iperf3 test reports 940 Mb/s. What is the next useful investigation?

- **Incorrect: Replace all LAN cables** — The local result does not support a widespread LAN capacity fault.
- **Incorrect: Force the LAN to 100 Mb/s** — This would reduce capacity without addressing the WAN limitation.
- **Correct: Test the WAN path and provider capacity** — The local test supports healthy LAN throughput; the internet test includes additional bottlenecks.
- **Incorrect: Increase DNS TTL** — DNS caching does not explain sustained transfer rates.

### n10-rc4-r9-5.5-11 — application

An unlabeled disconnected copper run must be identified among 48 patch-panel ports before certification. Which tool is best for identification?

- **Incorrect: Cable certifier only** — Certification measures channel performance; identification is the immediate task.
- **Incorrect: Visual fault locator** — This injects visible light into fiber, not copper.
- **Correct: Tone generator and probe** — A compatible toner traces the cable to its termination.
- **Incorrect: Wi-Fi analyzer** — Measures radio conditions rather than tracing copper.

### n10-rc4-r9-5.5-12 — analysis

A wiremap tester reports pins 1 and 2 open on a copper run. What should be done before replacing the switch?

- **Incorrect: Increase interface MTU** — Frame size does not repair an open pair.
- **Correct: Inspect and test the cable terminations and conductors** — An open wiremap indicates missing electrical continuity in the tested path.
- **Incorrect: Force full duplex** — Duplex settings do not repair wiring.
- **Incorrect: Change the access VLAN** — VLAN configuration cannot restore conductor continuity.

### n10-rc4-r9-5.5-13 — application

A switch mirror destination is oversubscribed and drops monitoring copies. The team needs to observe both directions of a physical link. Which approach is appropriate?

- **Incorrect: Use a DNS query log** — DNS logs omit most link traffic.
- **Correct: Use a suitable network tap and capture system sized for both directions** — A tap provides link copies; capture capacity must still be adequate.
- **Incorrect: Add another mirror source to the same saturated destination** — This increases demand on the bottleneck.
- **Incorrect: Use ARP cache snapshots** — These do not capture packet sequences.

### n10-rc4-r9-5.5-14 — application

A Wi-Fi analyzer shows three nearby 2.4 GHz 20 MHz APs on channels 1, 6 and 6. A new AP is planned in the same area. Which conventional US channel is the best initial candidate?

- **Incorrect: 6** — Adds co-channel contention to the two existing APs.
- **Incorrect: 8** — Overlaps channel 6 and channel 11 spectrum.
- **Incorrect: 3** — Overlaps channel 1 and channel 6.
- **Correct: 11** — Channel 11 avoids overlap with 1 and 6 at 20 MHz; verify actual utilization before deployment.

### n10-rc4-r9-5.5-15 — application

A disconnected short fiber patch cord is suspected of a severe bend. Which tool can help visually locate escaping light without looking into the connector?

- **Incorrect: Network toner** — A copper tone probe does not locate optical leakage.
- **Correct: Visual fault locator** — Visible light can reveal some bends or breaks; follow laser safety procedures.
- **Incorrect: Copper wiremap tester** — Tests electrical conductors, not optical fiber.
- **Incorrect: Optical power meter alone** — Measures received power but does not visually locate the bend.

### n10-rc4-r9-5.5-16 — analysis

show mac address-table lists VLAN 20 MAC 0011.2233.4455 on Gi1/0/48, an uplink. What is the next step to locate the endpoint?

- **Incorrect: Assume the endpoint is directly attached to Gi1/0/48** — A learned MAC on an uplink may be behind another switch.
- **Correct: Inspect the downstream switch MAC table for VLAN 20** — The uplink indicates the learned direction, not necessarily the endpoint access port.
- **Incorrect: Inspect only the default route** — Layer 3 routes do not identify the downstream access port.
- **Incorrect: Disable Gi1/0/48** — This could disrupt multiple downstream devices.

### n10-rc4-r9-5.5-17 — application

Cisco show ip route contains 10.20.0.0/16 via 192.0.2.1 and 10.20.30.0/24 via 192.0.2.2. Which next hop is selected for 10.20.30.8?

- **Incorrect: Both equally** — Different prefix lengths do not form equal-cost paths for this lookup.
- **Incorrect: No route** — Two installed prefixes match the destination.
- **Correct: 192.0.2.2** — The /24 is the longest matching installed prefix.
- **Incorrect: 192.0.2.1** — The /16 matches but is less specific.

### n10-rc4-r9-5.5-18 — analysis

show interfaces Gi0/1 reports up/up, increasing CRC errors, and no output drops. Which investigation is best supported?

- **Incorrect: Extend DHCP leases** — Address leases do not explain frame corruption.
- **Correct: Inspect the physical path and link settings** — CRC errors indicate corrupted received frames; check cable, optics and interface settings.
- **Incorrect: Change DNS forwarders** — DNS does not explain interface CRC counters.
- **Incorrect: Increase egress queue size** — No output drops are observed.

### n10-rc4-r9-5.5-19 — analysis

After a reboot, a Cisco switch loses a newly configured VLAN access-port assignment. Which comparison is most useful?

- **Incorrect: show ip arp versus show ip route** — Neither displays saved interface configuration.
- **Correct: show running-config versus show startup-config** — Compare active and saved interface configuration to identify unsaved changes.
- **Incorrect: show cdp neighbors only** — Neighbor advertisements do not show saved access-port assignments.
- **Incorrect: show interfaces counters only** — Counters cannot establish whether settings were saved.

### n10-rc4-r9-5.5-20 — analysis

A router show ip arp entry for 192.0.2.25 is incomplete on its directly connected VLAN. What should be checked next?

- **Incorrect: Increase the routing protocol metric** — The destination is directly connected.
- **Correct: Capture ARP requests and replies on that VLAN and verify endpoint connectivity** — Incomplete resolution means the router lacks a usable MAC mapping; capture helps isolate why.
- **Incorrect: Add a public DNS record** — ARP resolves local IPv4 neighbors independently of DNS.
- **Incorrect: Assume the remote application is down** — ARP failure occurs before application connectivity can be evaluated.

### n10-rc4-r9-5.5-21 — application

Cisco show vlan brief lists Gi1/0/7 under VLAN 10; the endpoint should be in VLAN 20, which exists. Which configuration should be verified?

- **Incorrect: Default route on the core** — Routing does not change ingress access VLAN classification.
- **Correct: Access VLAN assignment on Gi1/0/7** — The output indicates membership in VLAN 10; confirm interface mode and intended assignment.
- **Incorrect: PoE allocation on Gi1/0/7** — Power allocation does not assign VLAN membership.
- **Incorrect: DNS resolver address** — DNS does not determine switch port VLAN membership.

### n10-rc4-r9-5.5-22 — analysis

Cisco show power inline reports 370 W available, 350 W used, 20 W remaining. A new device requires 30 W of PSE allocation. What is the best next step?

- **Incorrect: Assume the device is defective** — The reported budget already explains why allocation may fail.
- **Incorrect: Change the voice VLAN** — VLAN configuration does not increase available power.
- **Correct: Review power allocations and increase available budget or move the device to suitable capacity** — The requested allocation exceeds remaining aggregate capacity by 10 W.
- **Incorrect: Increase the port speed** — Ethernet speed does not create additional PoE budget.

### n10-rc4-r4-5.5-15 — analysis

A client reaches a web server by IP but not name. dig against the configured resolver returns NXDOMAIN; the authoritative server returns the correct A record. What should be examined?

- **Incorrect: Default gateway replacement** — The client can reach the server and DNS infrastructure.
- **Incorrect: TCP duplex settings** — Successful IP access argues against a basic link fault.
- **Correct: Resolver negative cache and forwarding configuration** — The discrepancy isolates resolution behavior between the client resolver and authoritative source.
- **Incorrect: Switch PoE allocation** — Power allocation does not explain conflicting DNS answers.

### n10-rc4-r4-5.5-16 — analysis

A packet capture shows repeated TCP SYNs to port 443 without SYN-ACK. ICMP echo to the same server succeeds. Which conclusion is justified?

- **Incorrect: DNS is necessarily broken** — The observed packets already target an IP address.
- **Incorrect: The server is definitely powered off** — ICMP replies contradict that conclusion.
- **Correct: IP reachability exists but TCP connection establishment fails** — The capture narrows the problem to the TCP service or filtering path; it does not prove which one.
- **Incorrect: HTTPS certificates are expired** — TLS negotiation has not begun.

### n10-rc4-5.5-28 — comprehension

An incident review proposes traceroute/tracert as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Inventory listening services on an authorized test host** — This observation instead supports Nmap. Nmap can discover hosts and exposed ports within authorized scope.
- **Correct: Identify responding hops along a network path** — Traceroute uses increasing TTL or hop limits to elicit hop responses.
- **Incorrect: Inspect DNS answer, authority and flags** — This observation instead supports dig. Dig provides detailed DNS query output.
- **Incorrect: Query a DNS server for a hostname address** — This observation instead supports nslookup. Nslookup performs DNS queries.

### n10-rc4-5.5-29 — comprehension

An incident review proposes nslookup as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Identify adjacent devices across different vendors** — This observation instead supports LLDP. Link Layer Discovery Protocol advertises directly connected neighbor information.
- **Incorrect: Capture packets from a Linux interface without a GUI** — This observation instead supports tcpdump. Tcpdump captures and filters packets from the command line.
- **Incorrect: Inspect local listening sockets and established connections** — This observation instead supports netstat. Netstat reports socket and connection information.
- **Correct: Query a DNS server for a hostname address** — Nslookup performs DNS queries.

### n10-rc4-5.5-30 — comprehension

An incident review proposes tcpdump as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Inspect DNS answer, authority and flags** — This observation instead supports dig. Dig provides detailed DNS query output.
- **Incorrect: Identify a directly attached Cisco neighbor using Cisco discovery** — This observation instead supports CDP. Cisco Discovery Protocol provides neighbor information on supported devices.
- **Correct: Capture packets from a Linux interface without a GUI** — Tcpdump captures and filters packets from the command line.
- **Incorrect: Inspect local interface addressing on the appropriate operating system** — This observation instead supports ip/ifconfig/ipconfig. These commands display local network configuration; syntax varies by OS.

### n10-rc4-5.5-31 — comprehension

An incident review proposes dig as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Inspect IPv4 neighbor IP-to-MAC mappings** — This observation instead supports arp. ARP cache tools display local IPv4 address resolution mappings.
- **Incorrect: Inspect local listening sockets and established connections** — This observation instead supports netstat. Netstat reports socket and connection information.
- **Incorrect: Measure achievable transfer rate to a controlled endpoint** — This observation instead supports Speed tester. A speed test measures observed throughput, not guaranteed capacity.
- **Correct: Inspect DNS answer, authority and flags** — Dig provides detailed DNS query output.

### n10-rc4-5.5-32 — comprehension

An incident review proposes netstat as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: Inspect local listening sockets and established connections** — Netstat reports socket and connection information.
- **Incorrect: Inspect local interface addressing on the appropriate operating system** — This observation instead supports ip/ifconfig/ipconfig. These commands display local network configuration; syntax varies by OS.
- **Incorrect: Trace an unlabeled copper cable to a patch panel** — This observation instead supports Toner. A tone generator and probe identify a cable path.
- **Incorrect: Inventory listening services on an authorized test host** — This observation instead supports Nmap. Nmap can discover hosts and exposed ports within authorized scope.

### n10-rc4-5.5-33 — comprehension

An incident review proposes ip/ifconfig/ipconfig as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Inspect IPv4 neighbor IP-to-MAC mappings** — This observation instead supports arp. ARP cache tools display local IPv4 address resolution mappings.
- **Correct: Inspect local interface addressing on the appropriate operating system** — These commands display local network configuration; syntax varies by OS.
- **Incorrect: Check copper wiremap for opens and shorts** — This observation instead supports Cable tester. A suitable cable tester identifies wiring faults.
- **Incorrect: Identify adjacent devices across different vendors** — This observation instead supports LLDP. Link Layer Discovery Protocol advertises directly connected neighbor information.

### n10-rc4-5.5-34 — comprehension

An incident review proposes arp as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: Inspect IPv4 neighbor IP-to-MAC mappings** — ARP cache tools display local IPv4 address resolution mappings.
- **Incorrect: Inventory listening services on an authorized test host** — This observation instead supports Nmap. Nmap can discover hosts and exposed ports within authorized scope.
- **Incorrect: Obtain a copy of traffic on a monitored physical link** — This observation instead supports Network tap. A tap provides traffic copies to monitoring equipment.
- **Incorrect: Identify a directly attached Cisco neighbor using Cisco discovery** — This observation instead supports CDP. Cisco Discovery Protocol provides neighbor information on supported devices.

### n10-rc4-5.5-35 — comprehension

An incident review proposes Nmap as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Measure achievable transfer rate to a controlled endpoint** — This observation instead supports Speed tester. A speed test measures observed throughput, not guaranteed capacity.
- **Correct: Inventory listening services on an authorized test host** — Nmap can discover hosts and exposed ports within authorized scope.
- **Incorrect: Identify adjacent devices across different vendors** — This observation instead supports LLDP. Link Layer Discovery Protocol advertises directly connected neighbor information.
- **Incorrect: Inspect wireless channels and signal levels** — This observation instead supports Wi-Fi analyzer. A wireless analyzer helps assess RF conditions.

### n10-rc4-5.5-36 — comprehension

An incident review proposes LLDP as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Identify a directly attached Cisco neighbor using Cisco discovery** — This observation instead supports CDP. Cisco Discovery Protocol provides neighbor information on supported devices.
- **Correct: Identify adjacent devices across different vendors** — Link Layer Discovery Protocol advertises directly connected neighbor information.
- **Incorrect: Locate a visible break or severe bend in disconnected fiber** — This observation instead supports Visual fault locator. A visual fault locator injects visible light for short-range fault identification; use optical safety precautions.
- **Incorrect: Trace an unlabeled copper cable to a patch panel** — This observation instead supports Toner. A tone generator and probe identify a cable path.

### n10-rc4-5.5-37 — comprehension

An incident review proposes CDP as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Check copper wiremap for opens and shorts** — This observation instead supports Cable tester. A suitable cable tester identifies wiring faults.
- **Correct: Identify a directly attached Cisco neighbor using Cisco discovery** — Cisco Discovery Protocol provides neighbor information on supported devices.
- **Incorrect: Find which switch port learned a host MAC** — This observation instead supports show mac-address-table. The MAC address table maps learned addresses to VLANs and ports.
- **Incorrect: Measure achievable transfer rate to a controlled endpoint** — This observation instead supports Speed tester. A speed test measures observed throughput, not guaranteed capacity.

### n10-rc4-5.5-38 — comprehension

An incident review proposes Speed tester as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Inspect installed routes on a network device** — This observation instead supports show route. The routing table lists installed prefixes and next hops.
- **Correct: Measure achievable transfer rate to a controlled endpoint** — A speed test measures observed throughput, not guaranteed capacity.
- **Incorrect: Obtain a copy of traffic on a monitored physical link** — This observation instead supports Network tap. A tap provides traffic copies to monitoring equipment.
- **Incorrect: Trace an unlabeled copper cable to a patch panel** — This observation instead supports Toner. A tone generator and probe identify a cable path.

### n10-rc4-5.5-39 — comprehension

An incident review proposes Toner as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Check copper wiremap for opens and shorts** — This observation instead supports Cable tester. A suitable cable tester identifies wiring faults.
- **Incorrect: Inspect wireless channels and signal levels** — This observation instead supports Wi-Fi analyzer. A wireless analyzer helps assess RF conditions.
- **Incorrect: Inspect link state and error counters** — This observation instead supports show interface. Interface output provides status and traffic/error statistics.
- **Correct: Trace an unlabeled copper cable to a patch panel** — A tone generator and probe identify a cable path.

### n10-rc4-5.5-40 — comprehension

An incident review proposes Cable tester as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Obtain a copy of traffic on a monitored physical link** — This observation instead supports Network tap. A tap provides traffic copies to monitoring equipment.
- **Incorrect: Inspect configured settings on a network device** — This observation instead supports show config. Configuration display reveals configured parameters; exact command varies.
- **Incorrect: Locate a visible break or severe bend in disconnected fiber** — This observation instead supports Visual fault locator. A visual fault locator injects visible light for short-range fault identification; use optical safety precautions.
- **Correct: Check copper wiremap for opens and shorts** — A suitable cable tester identifies wiring faults.

### n10-rc4-5.5-41 — comprehension

An incident review proposes Network tap as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Inspect wireless channels and signal levels** — This observation instead supports Wi-Fi analyzer. A wireless analyzer helps assess RF conditions.
- **Incorrect: Find which switch port learned a host MAC** — This observation instead supports show mac-address-table. The MAC address table maps learned addresses to VLANs and ports.
- **Correct: Obtain a copy of traffic on a monitored physical link** — A tap provides traffic copies to monitoring equipment.
- **Incorrect: Inspect router IPv4 neighbor mappings** — This observation instead supports show arp. ARP output associates local IPv4 neighbors with MAC addresses.

### n10-rc4-5.5-42 — comprehension

An incident review proposes Wi-Fi analyzer as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Locate a visible break or severe bend in disconnected fiber** — This observation instead supports Visual fault locator. A visual fault locator injects visible light for short-range fault identification; use optical safety precautions.
- **Incorrect: Inspect VLAN existence and access membership** — This observation instead supports show vlan. VLAN output identifies configured VLANs and associated ports.
- **Incorrect: Inspect installed routes on a network device** — This observation instead supports show route. The routing table lists installed prefixes and next hops.
- **Correct: Inspect wireless channels and signal levels** — A wireless analyzer helps assess RF conditions.

### n10-rc4-5.5-43 — comprehension

An incident review proposes Visual fault locator as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Find which switch port learned a host MAC** — This observation instead supports show mac-address-table. The MAC address table maps learned addresses to VLANs and ports.
- **Incorrect: Inspect link state and error counters** — This observation instead supports show interface. Interface output provides status and traffic/error statistics.
- **Incorrect: Inspect switch power allocation and PoE status** — This observation instead supports show power. Power display commands reveal budget and port allocation on supported devices.
- **Correct: Locate a visible break or severe bend in disconnected fiber** — A visual fault locator injects visible light for short-range fault identification; use optical safety precautions.

### n10-rc4-5.5-44 — comprehension

An incident review proposes show mac-address-table as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: Find which switch port learned a host MAC** — The MAC address table maps learned addresses to VLANs and ports.
- **Incorrect: Inspect TCP flags and application packet sequences in a capture** — This observation instead supports Protocol analyzer. A protocol analyzer decodes captured frames and packets.
- **Incorrect: Inspect configured settings on a network device** — This observation instead supports show config. Configuration display reveals configured parameters; exact command varies.
- **Incorrect: Inspect installed routes on a network device** — This observation instead supports show route. The routing table lists installed prefixes and next hops.

### n10-rc4-5.5-45 — comprehension

An incident review proposes show route as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Inspect link state and error counters** — This observation instead supports show interface. Interface output provides status and traffic/error statistics.
- **Incorrect: Inspect router IPv4 neighbor mappings** — This observation instead supports show arp. ARP output associates local IPv4 neighbors with MAC addresses.
- **Incorrect: Test basic IP reachability with ICMP echo** — This observation instead supports ping. Ping sends Internet Control Message Protocol echo probes.
- **Correct: Inspect installed routes on a network device** — The routing table lists installed prefixes and next hops.

### n10-rc4-5.5-46 — comprehension

An incident review proposes show interface as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: Inspect link state and error counters** — Interface output provides status and traffic/error statistics.
- **Incorrect: Inspect VLAN existence and access membership** — This observation instead supports show vlan. VLAN output identifies configured VLANs and associated ports.
- **Incorrect: Inspect configured settings on a network device** — This observation instead supports show config. Configuration display reveals configured parameters; exact command varies.
- **Incorrect: Identify responding hops along a network path** — This observation instead supports traceroute/tracert. Traceroute uses increasing TTL or hop limits to elicit hop responses.

### n10-rc4-5.5-47 — comprehension

An incident review proposes show config as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Inspect router IPv4 neighbor mappings** — This observation instead supports show arp. ARP output associates local IPv4 neighbors with MAC addresses.
- **Correct: Inspect configured settings on a network device** — Configuration display reveals configured parameters; exact command varies.
- **Incorrect: Inspect switch power allocation and PoE status** — This observation instead supports show power. Power display commands reveal budget and port allocation on supported devices.
- **Incorrect: Query a DNS server for a hostname address** — This observation instead supports nslookup. Nslookup performs DNS queries.

### n10-rc4-5.5-48 — comprehension

An incident review proposes show arp as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: Inspect router IPv4 neighbor mappings** — ARP output associates local IPv4 neighbors with MAC addresses.
- **Incorrect: Inspect TCP flags and application packet sequences in a capture** — This observation instead supports Protocol analyzer. A protocol analyzer decodes captured frames and packets.
- **Incorrect: Capture packets from a Linux interface without a GUI** — This observation instead supports tcpdump. Tcpdump captures and filters packets from the command line.
- **Incorrect: Inspect VLAN existence and access membership** — This observation instead supports show vlan. VLAN output identifies configured VLANs and associated ports.

### n10-rc4-5.5-49 — comprehension

An incident review proposes show vlan as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Inspect DNS answer, authority and flags** — This observation instead supports dig. Dig provides detailed DNS query output.
- **Correct: Inspect VLAN existence and access membership** — VLAN output identifies configured VLANs and associated ports.
- **Incorrect: Inspect switch power allocation and PoE status** — This observation instead supports show power. Power display commands reveal budget and port allocation on supported devices.
- **Incorrect: Test basic IP reachability with ICMP echo** — This observation instead supports ping. Ping sends Internet Control Message Protocol echo probes.

### n10-rc4-5.5-50 — comprehension

An incident review proposes show power as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Identify responding hops along a network path** — This observation instead supports traceroute/tracert. Traceroute uses increasing TTL or hop limits to elicit hop responses.
- **Incorrect: Inspect TCP flags and application packet sequences in a capture** — This observation instead supports Protocol analyzer. A protocol analyzer decodes captured frames and packets.
- **Incorrect: Inspect local listening sockets and established connections** — This observation instead supports netstat. Netstat reports socket and connection information.
- **Correct: Inspect switch power allocation and PoE status** — Power display commands reveal budget and port allocation on supported devices.
