# Objective 3.4 — Network Operations
Original study material aligned to N10-009 objectives version 5.0.
## Technical reference
| Concept | Function |
|---|---|
| DHCP reservation | A reservation associates a designated address with a particular client. |
| DHCP exclusion | Exclusions remove specified addresses from dynamic allocation. |
| DHCP scope | A scope defines allocation parameters for a network. |
| DHCP lease time | Lease duration governs temporary address assignment. |
| DHCP option 3 | DHCP option 3 supplies router addresses. |
| DHCP option 6 | DHCP option 6 supplies DNS server addresses. |
| DHCP relay | A relay forwards DHCP messages between client networks and servers. |
| SLAAC | Stateless address autoconfiguration uses router advertisements and host-generated interface identifiers. |
| DNSSEC | DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality. |
| DoH | DNS over HTTPS carries DNS messages over HTTPS. |
| DoT | DNS over TLS protects DNS transport using TLS. |
| A record | An A record contains an IPv4 address. |
| AAAA record | An AAAA record contains an IPv6 address. |
| CNAME record | A canonical name record points an alias to another DNS name. |
| MX record | Mail exchange records identify mail servers and preference values. |
| TXT record | TXT records carry text data, including SPF policies. |
| NS record | Nameserver records designate servers authoritative for a zone. |
| PTR record | Pointer records associate reverse lookup names with target names. |
| Forward lookup zone | Forward zones contain ordinary name-based records. |
| Reverse lookup zone | Reverse zones organize reverse address lookup records. |
| Authoritative server | An authoritative server answers from authoritative zone data. |
| Secondary zone | A secondary zone obtains its authoritative data through zone transfer. |
| Recursive resolver | A recursive resolver performs resolution and caches results. |
| Hosts file | A hosts file provides local static name mappings, subject to resolver order. |
| NTS | Network Time Security protects NTP exchanges using authenticated key establishment and packet protection. |
| NTP | Network Time Protocol synchronizes clocks across networks. |
| PTP | Precision Time Protocol supports high-precision synchronization with suitable infrastructure. |
| Primary zone | The primary zone is the writable source for zone transfers. |
| Non-authoritative response | A cached answer is typically non-authoritative. |
| DHCP ACK | The acknowledgment confirms the lease and parameters. |
| Router advertisement | Router advertisements convey prefix information and router parameters. |

## Practice and explanations

### n10-rc4-3.4-01 — application

An administrator needs to ensure a printer receives the same address through DHCP based on its client identifier. Which resource or method best fits?

- **Correct: DHCP reservation** — A reservation associates a designated address with a particular client.
- **Incorrect: DNS A record** — DNS A record does not specifically satisfy the requested task: ensure a printer receives the same address through DHCP based on its client identifier.
- **Incorrect: Short lease** — Short lease does not specifically satisfy the requested task: ensure a printer receives the same address through DHCP based on its client identifier.
- **Incorrect: DHCP exclusion** — Exclusions remove specified addresses from dynamic allocation. DHCP exclusion does not specifically satisfy the requested task: ensure a printer receives the same address through DHCP based on its client identifier.

### n10-rc4-3.4-02 — application

An administrator needs to prevent the server from dynamically allocating addresses assigned manually to routers. Which resource or method best fits?

- **Incorrect: Lease renewal** — Lease renewal does not specifically satisfy the requested task: prevent the server from dynamically allocating addresses assigned manually to routers.
- **Incorrect: Reservation** — Reservation does not specifically satisfy the requested task: prevent the server from dynamically allocating addresses assigned manually to routers.
- **Incorrect: DNS PTR record** — DNS PTR record does not specifically satisfy the requested task: prevent the server from dynamically allocating addresses assigned manually to routers.
- **Correct: DHCP exclusion** — Exclusions remove specified addresses from dynamic allocation.

### n10-rc4-3.4-03 — application

An administrator needs to define the address pool and associated settings for a client subnet. Which resource or method best fits?

- **Correct: DHCP scope** — A scope defines allocation parameters for a network.
- **Incorrect: DHCP relay** — A relay forwards DHCP messages between client networks and servers. DHCP relay does not specifically satisfy the requested task: define the address pool and associated settings for a client subnet.
- **Incorrect: DNS zone** — DNS zone does not specifically satisfy the requested task: define the address pool and associated settings for a client subnet.
- **Incorrect: Hosts file** — A hosts file provides local static name mappings, subject to resolver order. Hosts file does not specifically satisfy the requested task: define the address pool and associated settings for a client subnet.

### n10-rc4-3.4-04 — application

An administrator needs to control how long a client may retain a dynamic address before renewal or expiration. Which resource or method best fits?

- **Incorrect: DNS TTL** — DNS TTL does not specifically satisfy the requested task: control how long a client may retain a dynamic address before renewal or expiration.
- **Incorrect: NTP interval** — NTP interval does not specifically satisfy the requested task: control how long a client may retain a dynamic address before renewal or expiration.
- **Incorrect: DHCP exclusion** — Exclusions remove specified addresses from dynamic allocation. DHCP exclusion does not specifically satisfy the requested task: control how long a client may retain a dynamic address before renewal or expiration.
- **Correct: DHCP lease time** — Lease duration governs temporary address assignment.

### n10-rc4-3.4-05 — application

An administrator needs to provide IPv4 clients with their default router address. Which resource or method best fits?

- **Correct: DHCP option 3** — DHCP option 3 supplies router addresses.
- **Incorrect: Option 51** — Option 51 does not specifically satisfy the requested task: provide IPv4 clients with their default router address.
- **Incorrect: Option 6** — Option 6 does not specifically satisfy the requested task: provide IPv4 clients with their default router address.
- **Incorrect: Option 15** — Option 15 does not specifically satisfy the requested task: provide IPv4 clients with their default router address.

### n10-rc4-3.4-06 — application

An administrator needs to provide IPv4 clients with DNS resolver addresses. Which resource or method best fits?

- **Correct: DHCP option 6** — DHCP option 6 supplies DNS server addresses.
- **Incorrect: Option 15** — Option 15 does not specifically satisfy the requested task: provide IPv4 clients with DNS resolver addresses.
- **Incorrect: Option 3** — Option 3 does not specifically satisfy the requested task: provide IPv4 clients with DNS resolver addresses.
- **Incorrect: Option 51** — Option 51 does not specifically satisfy the requested task: provide IPv4 clients with DNS resolver addresses.

### n10-rc4-3.4-07 — application

An administrator needs to forward client DHCP requests from a subnet without a local DHCP server. Which resource or method best fits?

- **Correct: DHCP relay** — A relay forwards DHCP messages between client networks and servers.
- **Incorrect: DNS forwarder** — DNS forwarder does not specifically satisfy the requested task: forward client DHCP requests from a subnet without a local DHCP server.
- **Incorrect: DHCP exclusion** — Exclusions remove specified addresses from dynamic allocation. DHCP exclusion does not specifically satisfy the requested task: forward client DHCP requests from a subnet without a local DHCP server.
- **Incorrect: NAT overload** — NAT overload does not specifically satisfy the requested task: forward client DHCP requests from a subnet without a local DHCP server.

### n10-rc4-3.4-08 — application

An administrator needs to allow IPv6 hosts to form addresses from advertised prefixes without stateful DHCPv6 address assignment. Which resource or method best fits?

- **Incorrect: DHCPv4** — DHCPv4 does not specifically satisfy the requested task: allow IPv6 hosts to form addresses from advertised prefixes without stateful DHCPv6 address assignment.
- **Incorrect: DNSSEC** — DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality. DNSSEC does not specifically satisfy the requested task: allow IPv6 hosts to form addresses from advertised prefixes without stateful DHCPv6 address assignment.
- **Incorrect: Static IPv4 addressing** — Static IPv4 addressing does not specifically satisfy the requested task: allow IPv6 hosts to form addresses from advertised prefixes without stateful DHCPv6 address assignment.
- **Correct: SLAAC** — Stateless address autoconfiguration uses router advertisements and host-generated interface identifiers.

### n10-rc4-3.4-09 — application

An administrator needs to validate the origin and integrity of signed DNS data. Which resource or method best fits?

- **Incorrect: DoT** — DNS over TLS protects DNS transport using TLS. DoT does not specifically satisfy the requested task: validate the origin and integrity of signed DNS data.
- **Correct: DNSSEC** — DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality.
- **Incorrect: DNS caching** — DNS caching does not specifically satisfy the requested task: validate the origin and integrity of signed DNS data.
- **Incorrect: DoH** — DNS over HTTPS carries DNS messages over HTTPS. DoH does not specifically satisfy the requested task: validate the origin and integrity of signed DNS data.

### n10-rc4-3.4-10 — application

An administrator needs to encrypt DNS queries between a client and resolver using HTTPS. Which resource or method best fits?

- **Incorrect: Plain UDP DNS** — Plain UDP DNS does not specifically satisfy the requested task: encrypt DNS queries between a client and resolver using HTTPS.
- **Incorrect: DNSSEC** — DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality. DNSSEC does not specifically satisfy the requested task: encrypt DNS queries between a client and resolver using HTTPS.
- **Correct: DoH** — DNS over HTTPS carries DNS messages over HTTPS.
- **Incorrect: NTP** — NTP does not specifically satisfy the requested task: encrypt DNS queries between a client and resolver using HTTPS.

### n10-rc4-3.4-11 — application

An administrator needs to encrypt DNS queries using a dedicated TLS transport, normally TCP port 853. Which resource or method best fits?

- **Correct: DoT** — DNS over TLS protects DNS transport using TLS.
- **Incorrect: PTP** — PTP does not specifically satisfy the requested task: encrypt DNS queries using a dedicated TLS transport, normally TCP port 853.
- **Incorrect: DNSSEC** — DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality. DNSSEC does not specifically satisfy the requested task: encrypt DNS queries using a dedicated TLS transport, normally TCP port 853.
- **Incorrect: Plain TCP DNS** — Plain TCP DNS does not specifically satisfy the requested task: encrypt DNS queries using a dedicated TLS transport, normally TCP port 853.

### n10-rc4-3.4-12 — application

An administrator needs to map a hostname to an IPv4 address. Which resource or method best fits?

- **Incorrect: PTR record** — Pointer records associate reverse lookup names with target names. PTR record does not specifically satisfy the requested task: map a hostname to an IPv4 address.
- **Correct: A record** — An A record contains an IPv4 address.
- **Incorrect: AAAA record** — An AAAA record contains an IPv6 address. AAAA record does not specifically satisfy the requested task: map a hostname to an IPv4 address.
- **Incorrect: MX record** — Mail exchange records identify mail servers and preference values. MX record does not specifically satisfy the requested task: map a hostname to an IPv4 address.

### n10-rc4-3.4-13 — application

An administrator needs to map a hostname to an IPv6 address. Which resource or method best fits?

- **Incorrect: A record** — An A record contains an IPv4 address. A record does not specifically satisfy the requested task: map a hostname to an IPv6 address.
- **Correct: AAAA record** — An AAAA record contains an IPv6 address.
- **Incorrect: NS record** — Nameserver records designate servers authoritative for a zone. NS record does not specifically satisfy the requested task: map a hostname to an IPv6 address.
- **Incorrect: CNAME record** — A canonical name record points an alias to another DNS name. CNAME record does not specifically satisfy the requested task: map a hostname to an IPv6 address.

### n10-rc4-3.4-14 — application

An administrator needs to make an ordinary hostname alias refer to another canonical hostname. Which resource or method best fits?

- **Correct: CNAME record** — A canonical name record points an alias to another DNS name.
- **Incorrect: MX record** — Mail exchange records identify mail servers and preference values. MX record does not specifically satisfy the requested task: make an ordinary hostname alias refer to another canonical hostname.
- **Incorrect: PTR record** — Pointer records associate reverse lookup names with target names. PTR record does not specifically satisfy the requested task: make an ordinary hostname alias refer to another canonical hostname.
- **Incorrect: A record** — An A record contains an IPv4 address. A record does not specifically satisfy the requested task: make an ordinary hostname alias refer to another canonical hostname.

### n10-rc4-3.4-15 — application

An administrator needs to identify mail exchangers for a domain. Which resource or method best fits?

- **Correct: MX record** — Mail exchange records identify mail servers and preference values.
- **Incorrect: TXT record** — TXT records carry text data, including SPF policies. TXT record does not specifically satisfy the requested task: identify mail exchangers for a domain.
- **Incorrect: NS record** — Nameserver records designate servers authoritative for a zone. NS record does not specifically satisfy the requested task: identify mail exchangers for a domain.
- **Incorrect: PTR record** — Pointer records associate reverse lookup names with target names. PTR record does not specifically satisfy the requested task: identify mail exchangers for a domain.

### n10-rc4-3.4-16 — application

An administrator needs to publish an SPF sender authorization policy in DNS. Which resource or method best fits?

- **Incorrect: MX record** — Mail exchange records identify mail servers and preference values. MX record does not specifically satisfy the requested task: publish an SPF sender authorization policy in DNS.
- **Incorrect: A record** — An A record contains an IPv4 address. A record does not specifically satisfy the requested task: publish an SPF sender authorization policy in DNS.
- **Correct: TXT record** — TXT records carry text data, including SPF policies.
- **Incorrect: PTR record** — Pointer records associate reverse lookup names with target names. PTR record does not specifically satisfy the requested task: publish an SPF sender authorization policy in DNS.

### n10-rc4-3.4-17 — application

An administrator needs to identify authoritative nameservers for a DNS zone. Which resource or method best fits?

- **Incorrect: AAAA record** — An AAAA record contains an IPv6 address. AAAA record does not specifically satisfy the requested task: identify authoritative nameservers for a DNS zone.
- **Incorrect: MX record** — Mail exchange records identify mail servers and preference values. MX record does not specifically satisfy the requested task: identify authoritative nameservers for a DNS zone.
- **Correct: NS record** — Nameserver records designate servers authoritative for a zone.
- **Incorrect: PTR record** — Pointer records associate reverse lookup names with target names. PTR record does not specifically satisfy the requested task: identify authoritative nameservers for a DNS zone.

### n10-rc4-3.4-18 — application

An administrator needs to resolve an IP address to a hostname through reverse DNS. Which resource or method best fits?

- **Incorrect: MX record** — Mail exchange records identify mail servers and preference values. MX record does not specifically satisfy the requested task: resolve an IP address to a hostname through reverse DNS.
- **Incorrect: A record** — An A record contains an IPv4 address. A record does not specifically satisfy the requested task: resolve an IP address to a hostname through reverse DNS.
- **Correct: PTR record** — Pointer records associate reverse lookup names with target names.
- **Incorrect: AAAA record** — An AAAA record contains an IPv6 address. AAAA record does not specifically satisfy the requested task: resolve an IP address to a hostname through reverse DNS.

### n10-rc4-3.4-19 — application

An administrator needs to resolve names to address records in a managed namespace. Which resource or method best fits?

- **Incorrect: Hosts file** — A hosts file provides local static name mappings, subject to resolver order. Hosts file does not specifically satisfy the requested task: resolve names to address records in a managed namespace.
- **Incorrect: DHCP scope** — A scope defines allocation parameters for a network. DHCP scope does not specifically satisfy the requested task: resolve names to address records in a managed namespace.
- **Correct: Forward lookup zone** — Forward zones contain ordinary name-based records.
- **Incorrect: Reverse lookup zone** — Reverse zones organize reverse address lookup records. Reverse lookup zone does not specifically satisfy the requested task: resolve names to address records in a managed namespace.

### n10-rc4-3.4-20 — application

An administrator needs to manage PTR records for a delegated address range. Which resource or method best fits?

- **Incorrect: DHCP scope** — A scope defines allocation parameters for a network. DHCP scope does not specifically satisfy the requested task: manage PTR records for a delegated address range.
- **Incorrect: NTP pool** — NTP pool does not specifically satisfy the requested task: manage PTR records for a delegated address range.
- **Correct: Reverse lookup zone** — Reverse zones organize reverse address lookup records.
- **Incorrect: Forward lookup zone** — Forward zones contain ordinary name-based records. Forward lookup zone does not specifically satisfy the requested task: manage PTR records for a delegated address range.

### n10-rc4-3.4-21 — application

An administrator needs to return zone data for which the server is responsible. Which resource or method best fits?

- **Incorrect: NTP server** — NTP server does not specifically satisfy the requested task: return zone data for which the server is responsible.
- **Incorrect: Recursive resolver** — A recursive resolver performs resolution and caches results. Recursive resolver does not specifically satisfy the requested task: return zone data for which the server is responsible.
- **Incorrect: DHCP relay** — A relay forwards DHCP messages between client networks and servers. DHCP relay does not specifically satisfy the requested task: return zone data for which the server is responsible.
- **Correct: Authoritative server** — An authoritative server answers from authoritative zone data.

### n10-rc4-3.4-22 — application

An administrator needs to maintain a read-only authoritative copy transferred from another DNS server. Which resource or method best fits?

- **Incorrect: Hosts file** — A hosts file provides local static name mappings, subject to resolver order. Hosts file does not specifically satisfy the requested task: maintain a read-only authoritative copy transferred from another DNS server.
- **Incorrect: Recursive cache** — Recursive cache does not specifically satisfy the requested task: maintain a read-only authoritative copy transferred from another DNS server.
- **Incorrect: Primary zone** — Primary zone does not specifically satisfy the requested task: maintain a read-only authoritative copy transferred from another DNS server.
- **Correct: Secondary zone** — A secondary zone obtains its authoritative data through zone transfer.

### n10-rc4-3.4-23 — application

An administrator needs to obtain a final DNS answer on behalf of a client by querying other servers as needed. Which resource or method best fits?

- **Correct: Recursive resolver** — A recursive resolver performs resolution and caches results.
- **Incorrect: Authoritative-only server** — Authoritative-only server does not specifically satisfy the requested task: obtain a final DNS answer on behalf of a client by querying other servers as needed.
- **Incorrect: NTP peer** — NTP peer does not specifically satisfy the requested task: obtain a final DNS answer on behalf of a client by querying other servers as needed.
- **Incorrect: DHCP relay** — A relay forwards DHCP messages between client networks and servers. DHCP relay does not specifically satisfy the requested task: obtain a final DNS answer on behalf of a client by querying other servers as needed.

### n10-rc4-3.4-24 — application

An administrator needs to override a test hostname locally without changing shared DNS. Which resource or method best fits?

- **Incorrect: DNS primary zone** — DNS primary zone does not specifically satisfy the requested task: override a test hostname locally without changing shared DNS.
- **Correct: Hosts file** — A hosts file provides local static name mappings, subject to resolver order.
- **Incorrect: DHCP scope** — A scope defines allocation parameters for a network. DHCP scope does not specifically satisfy the requested task: override a test hostname locally without changing shared DNS.
- **Incorrect: NTP configuration** — NTP configuration does not specifically satisfy the requested task: override a test hostname locally without changing shared DNS.

### n10-rc4-3.4-25 — application

An administrator needs to authenticate NTP time synchronization using modern cryptographic mechanisms. Which resource or method best fits?

- **Incorrect: DNSSEC** — DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality. DNSSEC does not specifically satisfy the requested task: authenticate NTP time synchronization using modern cryptographic mechanisms.
- **Incorrect: PTP** — PTP does not specifically satisfy the requested task: authenticate NTP time synchronization using modern cryptographic mechanisms.
- **Incorrect: Unauthenticated NTP** — Unauthenticated NTP does not specifically satisfy the requested task: authenticate NTP time synchronization using modern cryptographic mechanisms.
- **Correct: NTS** — Network Time Security protects NTP exchanges using authenticated key establishment and packet protection.

### n10-rc4-r3-3.4-08 — application

A printer uses DHCP and must keep its address after replacement of its network adapter. The reservation uses the old MAC address. What should be changed?

- **Correct: Update the reservation to the new client identifier** — The reservation must match the identifier presented by the replacement adapter.
- **Incorrect: Remove the entire scope** — Removing the scope disrupts other clients.
- **Incorrect: Extend the lease indefinitely** — A longer lease cannot make the new identifier match the reservation.
- **Incorrect: Change the DNS record only** — DNS does not control DHCP address allocation.

### n10-rc4-r3-3.4-09 — analysis

An internal DNS name resolves correctly through the authoritative server but returns NXDOMAIN from a recursive resolver immediately after the record was created. What should be investigated?

- **Incorrect: The authoritative server's Ethernet duplex** — A duplex issue does not explain a valid negative response from one resolver.
- **Incorrect: The DHCP default gateway option** — The resolver is reachable and returning DNS responses.
- **Incorrect: The client's subnet broadcast address** — Broadcast addressing does not explain the different DNS answers.
- **Correct: Negative caching and its remaining lifetime** — Recursive resolvers can cache negative answers until their negative TTL expires.

### n10-rc4-r3-3.4-10 — application

IPv6 clients form global addresses from router advertisements but cannot resolve names. The advertisements contain no recursive DNS server option and no DHCPv6 DNS configuration is available. What is missing?

- **Incorrect: A larger IPv6 prefix than /64** — Changing the prefix does not provide resolver information.
- **Incorrect: An IPv4 NAT pool** — NAT does not advertise DNS resolvers.
- **Correct: A mechanism to supply DNS resolver addresses** — SLAAC address formation does not by itself guarantee DNS resolver configuration.
- **Incorrect: A DHCPv4 reservation for every client** — IPv4 reservations do not supply IPv6 resolver settings in this scenario.

### n10-rc4-3.4-29 — comprehension

Which operational task is the best match for DHCP option 6?

- **Incorrect: Define the address pool and associated settings for a client subnet** — This task is better matched to DHCP scope. A scope defines allocation parameters for a network.
- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.
- **Incorrect: Prevent the server from dynamically allocating addresses assigned manually to routers** — This task is better matched to DHCP exclusion. Exclusions remove specified addresses from dynamic allocation.
- **Correct: Provide IPv4 clients with DNS resolver addresses** — DHCP option 6 supplies DNS server addresses.

### n10-rc4-3.4-30 — comprehension

Which operational task is the best match for DHCP relay?

- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.
- **Incorrect: Define the address pool and associated settings for a client subnet** — This task is better matched to DHCP scope. A scope defines allocation parameters for a network.
- **Incorrect: Prevent the server from dynamically allocating addresses assigned manually to routers** — This task is better matched to DHCP exclusion. Exclusions remove specified addresses from dynamic allocation.
- **Correct: Forward client DHCP requests from a subnet without a local DHCP server** — A relay forwards DHCP messages between client networks and servers.

### n10-rc4-3.4-31 — comprehension

Which operational task is the best match for SLAAC?

- **Correct: Allow IPv6 hosts to form addresses from advertised prefixes without stateful DHCPv6 address assignment** — Stateless address autoconfiguration uses router advertisements and host-generated interface identifiers.
- **Incorrect: Prevent the server from dynamically allocating addresses assigned manually to routers** — This task is better matched to DHCP exclusion. Exclusions remove specified addresses from dynamic allocation.
- **Incorrect: Validate the origin and integrity of signed DNS data** — This task is better matched to DNSSEC. DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality.
- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.

### n10-rc4-3.4-32 — comprehension

Which operational task is the best match for DNSSEC?

- **Incorrect: Encrypt DNS queries using a dedicated TLS transport, normally TCP port 853** — This task is better matched to DoT. DNS over TLS protects DNS transport using TLS.
- **Incorrect: Encrypt DNS queries between a client and resolver using HTTPS** — This task is better matched to DoH. DNS over HTTPS carries DNS messages over HTTPS.
- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.
- **Correct: Validate the origin and integrity of signed DNS data** — DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality.

### n10-rc4-3.4-33 — comprehension

Which operational task is the best match for DoH?

- **Correct: Encrypt DNS queries between a client and resolver using HTTPS** — DNS over HTTPS carries DNS messages over HTTPS.
- **Incorrect: Validate the origin and integrity of signed DNS data** — This task is better matched to DNSSEC. DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality.
- **Incorrect: Prevent the server from dynamically allocating addresses assigned manually to routers** — This task is better matched to DHCP exclusion. Exclusions remove specified addresses from dynamic allocation.
- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.

### n10-rc4-3.4-34 — comprehension

Which operational task is the best match for DoT?

- **Incorrect: Prevent the server from dynamically allocating addresses assigned manually to routers** — This task is better matched to DHCP exclusion. Exclusions remove specified addresses from dynamic allocation.
- **Correct: Encrypt DNS queries using a dedicated TLS transport, normally TCP port 853** — DNS over TLS protects DNS transport using TLS.
- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.
- **Incorrect: Validate the origin and integrity of signed DNS data** — This task is better matched to DNSSEC. DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality.

### n10-rc4-3.4-35 — comprehension

Which operational task is the best match for CNAME record?

- **Incorrect: Identify mail exchangers for a domain** — This task is better matched to MX record. Mail exchange records identify mail servers and preference values.
- **Correct: Make an ordinary hostname alias refer to another canonical hostname** — A canonical name record points an alias to another DNS name.
- **Incorrect: Map a hostname to an IPv4 address** — This task is better matched to A record. An A record contains an IPv4 address.
- **Incorrect: Resolve an IP address to a hostname through reverse DNS** — This task is better matched to PTR record. Pointer records associate reverse lookup names with target names.

### n10-rc4-3.4-36 — comprehension

Which operational task is the best match for MX record?

- **Incorrect: Publish an SPF sender authorization policy in DNS** — This task is better matched to TXT record. TXT records carry text data, including SPF policies.
- **Incorrect: Identify authoritative nameservers for a DNS zone** — This task is better matched to NS record. Nameserver records designate servers authoritative for a zone.
- **Correct: Identify mail exchangers for a domain** — Mail exchange records identify mail servers and preference values.
- **Incorrect: Resolve an IP address to a hostname through reverse DNS** — This task is better matched to PTR record. Pointer records associate reverse lookup names with target names.

### n10-rc4-3.4-37 — comprehension

Which operational task is the best match for TXT record?

- **Incorrect: Identify mail exchangers for a domain** — This task is better matched to MX record. Mail exchange records identify mail servers and preference values.
- **Correct: Publish an SPF sender authorization policy in DNS** — TXT records carry text data, including SPF policies.
- **Incorrect: Resolve an IP address to a hostname through reverse DNS** — This task is better matched to PTR record. Pointer records associate reverse lookup names with target names.
- **Incorrect: Map a hostname to an IPv4 address** — This task is better matched to A record. An A record contains an IPv4 address.

### n10-rc4-3.4-38 — comprehension

Which operational task is the best match for PTR record?

- **Correct: Resolve an IP address to a hostname through reverse DNS** — Pointer records associate reverse lookup names with target names.
- **Incorrect: Map a hostname to an IPv4 address** — This task is better matched to A record. An A record contains an IPv4 address.
- **Incorrect: Map a hostname to an IPv6 address** — This task is better matched to AAAA record. An AAAA record contains an IPv6 address.
- **Incorrect: Identify mail exchangers for a domain** — This task is better matched to MX record. Mail exchange records identify mail servers and preference values.

### n10-rc4-3.4-39 — comprehension

Which operational task is the best match for Forward lookup zone?

- **Correct: Resolve names to address records in a managed namespace** — Forward zones contain ordinary name-based records.
- **Incorrect: Manage PTR records for a delegated address range** — This task is better matched to Reverse lookup zone. Reverse zones organize reverse address lookup records.
- **Incorrect: Define the address pool and associated settings for a client subnet** — This task is better matched to DHCP scope. A scope defines allocation parameters for a network.
- **Incorrect: Override a test hostname locally without changing shared DNS** — This task is better matched to Hosts file. A hosts file provides local static name mappings, subject to resolver order.

### n10-rc4-3.4-40 — comprehension

Which operational task is the best match for Reverse lookup zone?

- **Incorrect: Define the address pool and associated settings for a client subnet** — This task is better matched to DHCP scope. A scope defines allocation parameters for a network.
- **Correct: Manage PTR records for a delegated address range** — Reverse zones organize reverse address lookup records.
- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.
- **Incorrect: Resolve names to address records in a managed namespace** — This task is better matched to Forward lookup zone. Forward zones contain ordinary name-based records.

### n10-rc4-3.4-41 — comprehension

Which operational task is the best match for Authoritative server?

- **Incorrect: Obtain a final DNS answer on behalf of a client by querying other servers as needed** — This task is better matched to Recursive resolver. A recursive resolver performs resolution and caches results.
- **Correct: Return zone data for which the server is responsible** — An authoritative server answers from authoritative zone data.
- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.
- **Incorrect: Forward client DHCP requests from a subnet without a local DHCP server** — This task is better matched to DHCP relay. A relay forwards DHCP messages between client networks and servers.

### n10-rc4-3.4-42 — comprehension

Which operational task is the best match for Secondary zone?

- **Incorrect: Prevent the server from dynamically allocating addresses assigned manually to routers** — This task is better matched to DHCP exclusion. Exclusions remove specified addresses from dynamic allocation.
- **Correct: Maintain a read-only authoritative copy transferred from another DNS server** — A secondary zone obtains its authoritative data through zone transfer.
- **Incorrect: Override a test hostname locally without changing shared DNS** — This task is better matched to Hosts file. A hosts file provides local static name mappings, subject to resolver order.
- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.

### n10-rc4-3.4-43 — comprehension

Which operational task is the best match for Recursive resolver?

- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.
- **Incorrect: Forward client DHCP requests from a subnet without a local DHCP server** — This task is better matched to DHCP relay. A relay forwards DHCP messages between client networks and servers.
- **Incorrect: Prevent the server from dynamically allocating addresses assigned manually to routers** — This task is better matched to DHCP exclusion. Exclusions remove specified addresses from dynamic allocation.
- **Correct: Obtain a final DNS answer on behalf of a client by querying other servers as needed** — A recursive resolver performs resolution and caches results.

### n10-rc4-3.4-44 — comprehension

Which operational task is the best match for Hosts file?

- **Incorrect: Prevent the server from dynamically allocating addresses assigned manually to routers** — This task is better matched to DHCP exclusion. Exclusions remove specified addresses from dynamic allocation.
- **Incorrect: Define the address pool and associated settings for a client subnet** — This task is better matched to DHCP scope. A scope defines allocation parameters for a network.
- **Incorrect: Ensure a printer receives the same address through DHCP based on its client identifier** — This task is better matched to DHCP reservation. A reservation associates a designated address with a particular client.
- **Correct: Override a test hostname locally without changing shared DNS** — A hosts file provides local static name mappings, subject to resolver order.

### n10-rc4-3.4-45 — application

Which concept best addresses this requirement: Synchronize ordinary server clocks over an IP network?

- **Incorrect: PTP** — PTP does not provide the stated function. 
- **Incorrect: DNSSEC** — DNSSEC does not provide the stated function. DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality.
- **Correct: NTP** — Network Time Protocol synchronizes clocks across networks.
- **Incorrect: DHCP** — DHCP does not provide the stated function. 

### n10-rc4-3.4-46 — application

Which concept best addresses this requirement: Synchronize industrial clocks with submicrosecond precision using suitable hardware?

- **Correct: PTP** — Precision Time Protocol supports high-precision synchronization with suitable infrastructure.
- **Incorrect: DNSSEC** — DNSSEC does not provide the stated function. DNS Security Extensions provide cryptographic data authentication and integrity, not confidentiality.
- **Incorrect: DHCP** — DHCP does not provide the stated function. 
- **Incorrect: Ordinary NTP** — Ordinary NTP does not provide the stated function. 

### n10-rc4-3.4-47 — application

Which concept best addresses this requirement: Edit the original writable authoritative zone data in a conventional primary-secondary design?

- **Incorrect: Hosts file** — Hosts file does not provide the stated function. A hosts file provides local static name mappings, subject to resolver order.
- **Correct: Primary zone** — The primary zone is the writable source for zone transfers.
- **Incorrect: Recursive cache** — Recursive cache does not provide the stated function. 
- **Incorrect: Secondary zone** — Secondary zone does not provide the stated function. A secondary zone obtains its authoritative data through zone transfer.

### n10-rc4-3.4-48 — application

Which concept best addresses this requirement: Identify a DNS answer returned from a recursive resolver cache?

- **Incorrect: DHCP offer** — DHCP offer does not provide the stated function. 
- **Correct: Non-authoritative response** — A cached answer is typically non-authoritative.
- **Incorrect: NTP response** — NTP response does not provide the stated function. 
- **Incorrect: Authoritative zone answer** — Authoritative zone answer does not provide the stated function. 

### n10-rc4-3.4-49 — application

Which concept best addresses this requirement: Identify the server message confirming a requested IPv4 lease in DORA?

- **Correct: DHCP ACK** — The acknowledgment confirms the lease and parameters.
- **Incorrect: DHCP Offer** — DHCP Offer does not provide the stated function. 
- **Incorrect: DHCP Discover** — DHCP Discover does not provide the stated function. 
- **Incorrect: DHCP Request** — DHCP Request does not provide the stated function. 

### n10-rc4-3.4-50 — application

Which concept best addresses this requirement: Identify the IPv6 message supplying a prefix for SLAAC?

- **Incorrect: ARP reply** — ARP reply does not provide the stated function. 
- **Incorrect: DNS response** — DNS response does not provide the stated function. 
- **Correct: Router advertisement** — Router advertisements convey prefix information and router parameters.
- **Incorrect: DHCPv4 Offer** — DHCPv4 Offer does not provide the stated function. 

