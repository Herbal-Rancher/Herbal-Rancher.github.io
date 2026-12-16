# Objective 1.7 — IPv4 network addressing

Independent study guide aligned to the supplied N10-009 objectives, version 5.0, section 1.7. Examples and explanations are original instructional material.

[Open standalone interactive subnetting lab](subnetting-lab.html)

## Technical reference

The mask identifies bit positions; the IP address supplies values. Network bits remain constant within a subnet, not necessarily 1. Host bits all zero identify the network; all one identify broadcast in conventional subnets. /31 point-to-point links (RFC 3021) and /32 host routes are exceptions.

| Prefix | Mask | Block size | Usable hosts | Networks within /24 |
|---|---|---:|---:|---:|
| /24 | 255.255.255.0 | 256 | 254 | 1 |
| /25 | 255.255.255.128 | 128 | 126 | 2 |
| /26 | 255.255.255.192 | 64 | 62 | 4 |
| /27 | 255.255.255.224 | 32 | 30 | 8 |
| /28 | 255.255.255.240 | 16 | 14 | 16 |
| /29 | 255.255.255.248 | 8 | 6 | 32 |
| /30 | 255.255.255.252 | 4 | 2 | 64 |

Subnet count = 2^(new prefix − parent prefix). Host capacity = 2^(32 − prefix) − 2 for conventional subnets.

## Address types and historical classes

| Type | Range / example | Meaning |
|---|---|---|
| RFC 1918 private | 10/8, 172.16/12, 192.168/16 | Internal unicast |
| APIPA (Automatic Private IP Addressing) | 169.254/16 | IPv4 link-local; may indicate DHCP (Dynamic Host Configuration Protocol) failure |
| Loopback | 127/8 | Local stack |
| Public unicast | 8.8.8.8 | Globally scoped; routing determines reachability |
| Class A | First octet 1–126 | Historical /8 |
| Class B | 128–191 | Historical /16 |
| Class C | 192–223 | Historical /24 |
| Class D | 224–239 | Multicast |
| Class E | 240–255 | Historically reserved; includes special-use addresses |

CIDR (Classless Inter-Domain Routing) uses explicit prefixes instead of historical class defaults. Non-private does not automatically mean public unicast.

## Worked examples

192.168.25.77/27: 01001101 AND 11100000 = 01000000 (.64). Broadcast .95, usable .65–.94. All eight /27 blocks have the same mask.

192.168.1.130: /25 through /30 all start at .128, but end at .255, .191, .159, .143, .135 and .131 respectively.

10.20.31.200/23: mask 255.255.254.0, network 10.20.30.0, broadcast 10.20.31.255, 510 usable hosts.

## VLSM (Variable Length Subnet Masking)

Allocate largest first within 192.168.10.0/24.

| Need | Network | Usable range (last octet) | Broadcast |
|---:|---|---|---|
| 100 | .0/25 | .1–.126 | .127 |
| 50 | .128/26 | .129–.190 | .191 |
| 25 | .192/27 | .193–.222 | .223 |
| 10 | .224/28 | .225–.238 | .239 |
| Reserved | .240/28 | .241–.254 | .255 |

## Troubleshooting

Use `ipconfig /all` (Windows) or `ip addr` and `ip route` (Linux) to verify address, prefix and gateway. Check for overlapping networks, reserved addresses, inconsistent masks and DHCP failures before changing configuration.

## Question review

### n10-rc4-1.7-01 — Application

A department needs 58 workstations, a printer and a gateway. What is the smallest suitable prefix?

- **A. /28 — Incorrect:** Only 14 usable addresses.
- **B. /27 — Incorrect:** Only 30 usable addresses.
- **C. /26 — Correct:** A /26 supplies 62 usable addresses for 60 interfaces.
- **D. /25 — Incorrect:** 126 usable addresses, but unnecessarily large.

### n10-rc4-1.7-02 — Application

Why is 192.168.20.63/26 unsuitable as a conventional host address?

- **A. Broadcast address — Correct:** The block spans .0–.63; all six host bits are 1.
- **B. Public address — Incorrect:** 192.168.0.0/16 is private.
- **C. Network address — Incorrect:** The network starts at .0.
- **D. Loopback address — Incorrect:** Loopback is 127.0.0.0/8.

### n10-rc4-1.7-03 — Analysis

A host is 192.168.50.70/26 with gateway 192.168.50.1. What is wrong under ordinary on-link gateway rules?

- **A. Host is public — Incorrect:** 192.168.0.0/16 is private.
- **B. Host is broadcast — Incorrect:** Broadcast is .127.
- **C. Gateway is outside the local subnet — Correct:** The host is in .64/26, but the gateway is in .0/26.
- **D. Only two hosts fit — Incorrect:** A /26 supports 62 usable hosts.

### n10-rc4-1.7-04 — Analysis

A DHCP-enabled Windows client assigns itself 169.254.44.18 while peers have valid leases. What should be investigated?

- **A. IPv6 loopback — Incorrect:** ::1 is unrelated to IPv4 link-local addressing.
- **B. Client DHCP communication path — Correct:** Automatic Private IP Addressing (APIPA) suggests failure to obtain a DHCP lease; check the client, VLAN, relay and server path.
- **C. Public DNS registration — Incorrect:** DNS registration does not assign a lease.
- **D. TCP port exhaustion — Incorrect:** DHCP uses UDP, not TCP.

### n10-rc4-1.7-05 — Application

Which summary covers exactly 10.40.0.0/24 through 10.40.3.0/24?

- **A. 10.40.0.0/21 — Incorrect:** Covers eight /24s.
- **B. 10.40.0.0/22 — Correct:** Four aligned /24s form one /22.
- **C. 10.40.0.0/23 — Incorrect:** Covers two /24s.
- **D. 10.40.0.0/24 — Incorrect:** Covers one /24.

### n10-rc4-1.7-06 — Comprehension

Which address is outside RFC 1918 private ranges?

- **A. 172.31.255.1 — Incorrect:** Within 172.16.0.0/12.
- **B. 10.200.5.1 — Incorrect:** Within 10.0.0.0/8.
- **C. 192.168.200.1 — Incorrect:** Within 192.168.0.0/16.
- **D. 172.32.0.1 — Correct:** The private 172 range ends at 172.31.255.255.

### n10-rc4-1.7-07 — Analysis

Hosts .30/27 and .33/27 share a switch on 192.168.5.0/24. What is needed for ordinary communication?

- **A. Layer 3 routing and appropriate gateway configuration — Correct:** The hosts occupy .0/27 and .32/27.
- **B. Larger MTU — Incorrect:** Frame size does not change subnet membership.
- **C. DNS CNAME — Incorrect:** An alias does not provide routing.
- **D. Another Layer 2 switch only — Incorrect:** Layer 2 switching alone does not route.

### n10-rc4-1.7-08 — Application

Two routers support RFC 3021 on a point-to-point link. Which prefix conserves the most addresses?

- **A. /32 — Incorrect:** Identifies only one address.
- **B. /31 — Correct:** RFC 3021 allows both /31 addresses as endpoints.
- **C. /30 — Incorrect:** Allocates four addresses.
- **D. /29 — Incorrect:** Allocates eight addresses.

### n10-rc4-1.7-09 — Comprehension

A /27 mask ends in binary 11100000. Which network bits may an IP address have within a /24 parent?

- **A. 010 only — Incorrect:** That selects only the third subnet.
- **B. 111 only — Incorrect:** That selects only the last subnet.
- **C. Any of 000 through 111 — Correct:** Mask ones identify positions, not required IP bit values.
- **D. 000 only — Incorrect:** That selects only the first subnet.

### n10-rc4-1.7-10 — Application

For 192.168.25.77/27, which last-octet binary AND result identifies the network?

- **A. 01011111 — Incorrect:** This sets host bits to one, giving broadcast.
- **B. 11100000 — Incorrect:** This is the mask, not the network.
- **C. 01001101 — Incorrect:** This retains host bits.
- **D. 01000000 — Correct:** 01001101 AND 11100000 equals 01000000 (64).

### n10-rc4-1.7-11 — Analysis

Why does 192.168.1.130 have network .128 with both /25 and /29?

- **A. The mask is unchanged — Incorrect:** /25 and /29 have different masks.
- **B. Both aligned blocks start at .128 — Correct:** Nested aligned blocks can share their starting address.
- **C. The host count is unchanged — Incorrect:** 126 versus 6 usable hosts.
- **D. The broadcast is unchanged — Incorrect:** Broadcast changes from .255 to .135.

### n10-rc4-1.7-12 — Application

How many /27 networks fit in a /16 parent?

- **A. 30 — Incorrect:** This is usable hosts per /27.
- **B. 2048 — Correct:** 27−16=11 borrowed bits; 2^11=2048.
- **C. 8 — Incorrect:** This assumes a /24 parent.
- **D. 32 — Incorrect:** This is total addresses per /27.

### n10-rc4-1.7-13 — Analysis

A /24 must be split into at least 12 equal networks, each with at least 12 usable addresses. Which prefix works?

- **A. /27 — Incorrect:** Only eight networks.
- **B. /29 — Incorrect:** Only six usable hosts.
- **C. /28 — Correct:** A /28 gives 16 networks and 14 usable hosts each.
- **D. /26 — Incorrect:** Only four networks.

### n10-rc4-1.7-14 — Knowledge

Which historical class includes 150.20.4.1?

- **A. Class A — Incorrect:** First octet 1–126 in conventional classful use.
- **B. Class D — Incorrect:** First octet 224–239, multicast.
- **C. Class B — Correct:** Historical Class B first octets are 128–191; modern CIDR uses explicit prefixes.
- **D. Class C — Incorrect:** First octet 192–223.

### n10-rc4-1.7-15 — Knowledge

Which historical class describes 239.10.1.5?

- **A. Class E — Incorrect:** 240–255 is historical Class E.
- **B. Class C — Incorrect:** 192–223 is historical Class C.
- **C. Class D — Correct:** 224.0.0.0/4 is IPv4 multicast, historically Class D.
- **D. Class B — Incorrect:** 128–191 is historical Class B.

### n10-rc4-1.7-16 — Knowledge

Which historical class includes 245.1.2.3?

- **A. Class D — Incorrect:** 224–239.
- **B. Class E — Correct:** 240.0.0.0/4 is historically Class E, reserved rather than ordinary public unicast.
- **C. Class C — Incorrect:** 192–223.
- **D. Class A — Incorrect:** First octet below 128.

### n10-rc4-1.7-17 — Comprehension

Which address tests the local IPv4 stack without requiring a working physical link?

- **A. 169.254.1.1 — Incorrect:** Link-local, not loopback.
- **B. 255.255.255.255 — Incorrect:** Limited broadcast.
- **C. 192.168.1.1 — Incorrect:** Private address, not necessarily local.
- **D. 127.0.0.1 — Correct:** 127.0.0.0/8 is loopback; 127.0.0.1 is conventional.

### n10-rc4-1.7-18 — Knowledge

Which historical class includes 10.5.1.2?

- **A. Class D — Incorrect:** 224–239.
- **B. Class C — Incorrect:** 192–223.
- **C. Class A — Correct:** 10 is within historical Class A and the RFC 1918 /8 private range.
- **D. Class B — Incorrect:** 128–191.

### n10-rc4-1.7-19 — Knowledge

Which historical class includes 192.168.10.4?

- **A. Class A — Incorrect:** First octet below 128.
- **B. Class C — Correct:** 192–223 is historical Class C; the actual prefix must be specified in CIDR.
- **C. Class B — Incorrect:** 128–191.
- **D. Class E — Incorrect:** 240–255.

### n10-rc4-1.7-20 — Analysis

A /24 is allocated using VLSM: .0/25 for 100 hosts and .128/26 for 50 hosts. What is the next aligned block for 25 hosts?

- **A. 192.168.10.192/28 — Incorrect:** Only 14 usable hosts.
- **B. 192.168.10.160/27 — Incorrect:** Overlaps .128/26.
- **C. 192.168.10.192/27 — Correct:** Assuming parent 192.168.10.0/24, .192/27 supplies 30 usable hosts without overlap.
- **D. 192.168.10.224/26 — Incorrect:** Not a /26 boundary; overlaps existing space.

### n10-rc4-1.7-21 — Analysis

A proposed subnet 10.5.0.96/27 is added beside 10.5.0.64/26. What is the issue?

- **A. Overlapping address space — Correct:** The /26 spans .64–.127, including the proposed .96–.127.
- **B. Identical broadcast only — Incorrect:** The entire /27 lies inside the /26.
- **C. Different private ranges — Incorrect:** Both are in 10/8.
- **D. Invalid /27 boundary — Incorrect:** .96 is aligned to 32.

### n10-rc4-1.7-22 — Application

A host 10.20.31.200/23 needs its network address. Which is correct?

- **A. 10.20.30.0 — Correct:** Mask 255.255.254.0 groups third octets 30 and 31.
- **B. 10.20.32.0 — Incorrect:** Next /23 block.
- **C. 10.20.31.200 — Incorrect:** Host bits have not been cleared.
- **D. 10.20.31.0 — Incorrect:** A /23 begins on an even third octet.

### n10-rc4-1.7-23 — Application

What is the broadcast address for 172.20.19.4/22?

- **A. 172.20.19.255 — Correct:** A /22 groups four third-octet values; this block spans 16–19.
- **B. 172.20.20.255 — Incorrect:** Outside the block.
- **C. 172.20.16.255 — Incorrect:** Only the first /24 ends there.
- **D. 172.20.16.0 — Incorrect:** Network address.

### n10-rc4-1.7-24 — Comprehension

Which mask matches /19?

- **A. 255.255.255.224 — Incorrect:** This is /27.
- **B. 255.255.224.0 — Correct:** 16 full bits plus three bits in the third octet give 224.
- **C. 255.255.240.0 — Incorrect:** This is /20.
- **D. 255.255.192.0 — Incorrect:** This is /18.

### n10-rc4-1.7-25 — Analysis

A host 192.168.8.130/25 and peer 192.168.8.10/24 have inconsistent masks. What explains asymmetric on-link decisions?

- **A. Both addresses are broadcast — Incorrect:** Neither is a broadcast for its configured mask.
- **B. Both must use DNS — Incorrect:** Name resolution is unrelated to subnet comparison.
- **C. Both see the same subnet — Incorrect:** The /25 host sees .128–.255 only.
- **D. The /24 peer considers both local; the /25 host does not — Correct:** Each endpoint uses its own mask to determine whether a destination is on-link.

### n10-rc4-1.7-26 — Application

Which address is a usable host in 192.168.100.32/29?

- **A. 192.168.100.32 — Incorrect:** Network address.
- **B. 192.168.100.38 — Correct:** The block is .32–.39; usable addresses are .33–.38.
- **C. 192.168.100.40 — Incorrect:** Next network address.
- **D. 192.168.100.39 — Incorrect:** Broadcast address.

### n10-rc4-1.7-27 — Application

A router needs a route matching only 10.1.2.3. Which prefix is appropriate?

- **A. 10.1.2.3/32 — Correct:** A /32 is a host route, not a conventional multi-host subnet.
- **B. 10.1.2.2/31 — Incorrect:** Matches two addresses.
- **C. 0.0.0.0/0 — Incorrect:** Matches all IPv4 addresses.
- **D. 10.1.2.0/24 — Incorrect:** Matches 256 addresses.

### n10-rc4-1.7-28 — Comprehension

Which address is globally scoped unicast rather than private, loopback or link-local?

- **A. 10.8.8.8 — Incorrect:** RFC 1918 private.
- **B. 169.254.8.8 — Incorrect:** Link-local.
- **C. 127.8.8.8 — Incorrect:** Loopback.
- **D. 8.8.8.8 — Correct:** 8.8.8.8 is a public unicast address; reachability still depends on routing.

### n10-rc4-1.7-29 — Analysis

A /24 must support two groups of 100 hosts and one group of 20. Can VLSM satisfy all three?

- **A. Yes, two /25s and a /27 — Incorrect:** These consume 288 addresses, exceeding 256.
- **B. Yes, three /26s — Incorrect:** Each /26 supports only 62 hosts.
- **C. No, at least 288 total addresses are needed — Correct:** Two /25 blocks plus one /27 require 128+128+32=288 addresses.
- **D. Yes, one /25 and two /26s — Incorrect:** One 100-host group would not fit.

### n10-rc4-1.7-30 — Comprehension

Which statement about CIDR is correct?

- **A. Prefix length counts host bits — Incorrect:** Host bits equal 32 minus prefix length.
- **B. Every private address uses /24 — Incorrect:** Private ranges can be subnetted with different prefixes.
- **C. First octet always determines the mask — Incorrect:** That is historical classful addressing.
- **D. Prefix length specifies the number of network bits — Correct:** Classless Inter-Domain Routing uses explicit prefix lengths.

### n10-rc4-1.7-31 — Application

A /24 is split into eight /27s. How many conventional usable addresses exist across all eight?

- **A. 256 — Incorrect:** Total addresses including reserved boundaries.
- **B. 240 — Correct:** Eight times 30 equals 240; each subnet reserves two addresses.
- **C. 30 — Incorrect:** Usable addresses in one /27.
- **D. 254 — Incorrect:** Usable addresses before splitting.

### n10-rc4-1.7-32 — Application

Which subnet contains 192.168.25.219/27?

- **A. 192.168.25.219/27 — Incorrect:** Host address, not aligned network.
- **B. 192.168.25.224/27 — Incorrect:** Next block.
- **C. 192.168.25.192/27 — Correct:** The 32-address block spans .192–.223.
- **D. 192.168.25.160/27 — Incorrect:** Ends at .191.
