# Objective 1.6 — Network topologies, architectures and types

Independent study guide aligned to the supplied N10-009 objectives, section 1.6.

![Star, three-tier and spine-leaf comparison](topology-comparison.svg)

## Technical reference

| Design | Structure | Tradeoff |

|---|---|---|

| Full mesh | Every pair directly connected | High link count: n(n−1)/2 |

| Partial mesh | Selected direct links | Uneven redundancy |

| Star / hub and spoke | Central node with spokes | Central dependency |

| Hybrid | Multiple topology patterns | Design complexity |

| Point-to-point | Two endpoints | Dedicated link, limited scope |

| Three-tier | Access, distribution, core | Separate roles, more infrastructure |

| Collapsed core | Combined core/distribution | Simpler smaller campus |

| Spine-leaf | Each leaf connects to every spine | Predictable interleaf path structure |

## Traffic flows

North-south crosses the defined environment boundary; east-west stays within it. Neither term specifies unicast or multicast.

## Worked examples

Five full-mesh sites require 5×4/2 = 10 bidirectional links. Four leaves and two spines require 4×2 = 8 leaf-to-spine links. Redundant links do not eliminate shared power dependencies.

## Acronyms

WAN — Wide Area Network; LAN — Local Area Network; VLAN — Virtual Local Area Network.

## Question review

### n10-rc4-1.6-01 — Application

Five sites require a direct dedicated link between every pair. How many bidirectional links are required?

- **Correct — 10:** A full mesh requires n(n−1)/2 links: 5×4/2 = 10.

- **Incorrect — 5:** Five links can form a ring, not a full mesh.

- **Incorrect — 20:** This counts each bidirectional link twice.

- **Incorrect — 4:** Four links can connect five nodes as a tree.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-02 — Comprehension

A branch has one WAN circuit to headquarters. All interbranch traffic must traverse headquarters. Which topology describes this WAN?

- **Incorrect — Full mesh:** Every site would have a direct link to every other site.

- **Correct — Hub and spoke:** Each branch is a spoke; headquarters is the central hub.

- **Incorrect — Spine and leaf:** Each leaf connects to each spine in a data-center fabric.

- **Incorrect — Point-to-point only:** Individual circuits are point-to-point, but the overall WAN is hub and spoke.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-03 — Application

A desktop loses its dedicated cable to a central access switch. Other desktops remain connected. Which topology explains this isolation?

- **Incorrect — Full mesh:** Endpoints would have direct links to all other endpoints.

- **Incorrect — Shared bus:** A shared backbone failure can affect multiple stations.

- **Correct — Star:** Each endpoint has its own link to a central device.

- **Incorrect — Point-to-point network of only two devices:** The described network contains multiple endpoints around a switch.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-04 — Analysis

All endpoints connected to a single access switch lose connectivity when that switch loses power. Which design weakness is demonstrated?

- **Incorrect — Excessive full-mesh links:** The described topology has no full mesh.

- **Incorrect — East-west traffic is impossible:** East-west communication is possible when the switch works.

- **Incorrect — Every endpoint cable failed independently:** The common switch outage explains simultaneous failure.

- **Correct — Central device is a single point of failure:** A nonredundant star depends on its central switch.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-05 — Comprehension

A campus uses star-shaped access networks and a partial mesh between buildings. What describes the combined topology?

- **Correct — Hybrid:** A hybrid combines multiple topology patterns.

- **Incorrect — Full mesh:** Not every node has a direct connection to every other node.

- **Incorrect — Single point-to-point:** More than two endpoints and multiple patterns exist.

- **Incorrect — Pure star:** The interbuilding partial mesh is not a single central star.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-06 — Knowledge

Two routers are joined by a dedicated circuit with no other endpoints on that circuit. What is the link topology?

- **Incorrect — Hub and spoke:** A hub-and-spoke network includes multiple spokes.

- **Correct — Point-to-point:** A point-to-point link connects exactly two endpoints.

- **Incorrect — Full mesh of four nodes:** Four nodes are not present.

- **Incorrect — Spine and leaf fabric:** A fabric includes multiple interconnected switching roles.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-07 — Application

A large campus needs separate endpoint connectivity, policy aggregation and high-speed backbone functions. Which architecture best matches?

- **Incorrect — Collapsed core:** Combines core and distribution functions rather than separating them.

- **Incorrect — Single access switch:** Does not provide distinct functional tiers.

- **Correct — Three-tier hierarchical:** Access connects endpoints, distribution aggregates and applies policy, and core provides backbone transit.

- **Incorrect — Point-to-point only:** A link topology does not define these three campus roles.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-08 — Knowledge

In a traditional three-tier campus, where should an administrator normally connect user workstations?

- **Incorrect — Core layer:** The core provides high-speed transit between distribution blocks.

- **Incorrect — Distribution layer:** Distribution aggregates access switches and often enforces policy.

- **Incorrect — Internet edge only:** The internet edge connects external networks, not ordinary campus endpoints.

- **Correct — Access layer:** Access switches provide endpoint connectivity.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-09 — Application

A campus aggregates several access switches and needs inter-VLAN routing and policy at their aggregation boundary. Which traditional tier fits?

- **Correct — Distribution:** Distribution commonly aggregates access networks and provides routing and policy boundaries.

- **Incorrect — Access only:** Access primarily connects endpoints in this traditional design.

- **Incorrect — Core only:** The core is primarily optimized for resilient backbone forwarding.

- **Incorrect — Physical cabling plant:** Cabling provides connectivity but does not enforce routing policy.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-10 — Application

A small campus cannot justify separate core and distribution switches but still needs an access tier. Which design is appropriate?

- **Incorrect — Full mesh of all desktops:** Adds endpoint links without addressing tier consolidation.

- **Correct — Collapsed core:** A collapsed core combines distribution and core functions in one tier.

- **Incorrect — Three physically separate tiers:** Contradicts the requirement to consolidate tiers.

- **Incorrect — Single point-to-point link:** Does not provide campus aggregation.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-11 — Application

A data center has four leaf switches and two spine switches. Each leaf connects to each spine once. How many leaf-to-spine links exist?

- **Incorrect — 6:** Six is the device count, not the link count.

- **Incorrect — 12:** This is not the product of the leaf and spine counts.

- **Correct — 8:** A complete leaf-to-spine fabric has 4×2 = 8 links.

- **Incorrect — 15:** Fifteen would be a full mesh among all six switches.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-12 — Comprehension

Servers attach to different leaf switches in a conventional two-tier spine-leaf fabric. What is the normal forwarding path?

- **Incorrect — Source leaf → every other leaf:** Leaves normally do not directly connect to one another in this fabric.

- **Incorrect — Source leaf → distribution → core → distribution:** That describes a different hierarchical design.

- **Incorrect — Source leaf → internet → destination leaf:** Internal traffic does not inherently require internet transit.

- **Correct — Source leaf → spine → destination leaf:** Interleaf traffic crosses a spine; servers on the same leaf may remain local.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-13 — Analysis

A spine fails in a fabric where every leaf has a working link to each of two spines. Routing reconverges successfully. What is the expected effect?

- **Correct — Interleaf connectivity remains, but available path capacity decreases:** The surviving spine provides alternate paths, with less aggregate capacity.

- **Incorrect — Every leaf becomes isolated:** Each leaf still has a surviving spine link.

- **Incorrect — Capacity doubles:** Removing a spine removes available paths.

- **Incorrect — All server access links fail:** Spine failure does not directly disconnect server-to-leaf links.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-14 — Application

A new leaf is added to a fabric with three spines. Which uplink arrangement maintains the conventional full leaf-to-spine connectivity?

- **Incorrect — One link to another leaf only:** This does not provide full spine connectivity.

- **Correct — One link to each of the three spines:** Every leaf connects to every spine in a conventional fabric.

- **Incorrect — Three links to just one spine:** This lacks spine diversity.

- **Incorrect — No uplinks:** The leaf would not reach other leaves through the fabric.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-15 — Application

A web application sends requests to an internal database in the same data center. How is this traffic classified relative to the data-center boundary?

- **Incorrect — North-south:** North-south crosses the defined environment boundary.

- **Incorrect — Broadcast necessarily:** The direction classification does not imply broadcast delivery.

- **Correct — East-west:** East-west traffic moves between internal workloads.

- **Incorrect — Out-of-band management:** Application requests are not necessarily management traffic.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-16 — Application

An internet client accesses a service hosted inside a data center. How is the traffic classified relative to that data center?

- **Incorrect — East-west:** East-west describes communication between internal workloads.

- **Incorrect — Multicast necessarily:** External access can use ordinary unicast.

- **Incorrect — Physical topology:** Traffic direction is not a physical topology.

- **Correct — North-south:** Traffic enters or exits the defined data-center boundary.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-17 — Analysis

Monitoring shows heavy traffic between application servers and storage nodes on different racks. Which architecture most directly provides multiple short interrack paths?

- **Correct — Spine and leaf:** A properly designed spine-leaf fabric offers multiple paths with a consistent interleaf tier count.

- **Incorrect — Single central access switch:** Creates a central bottleneck and failure domain.

- **Incorrect — Hub-and-spoke WAN through a distant headquarters:** Adds unnecessary transit for local interrack traffic.

- **Incorrect — Dedicated link between only two servers:** Does not serve the wider rack population.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-18 — Analysis

A branch WAN has direct links between critical sites but less important sites connect only to a hub. Which description is most accurate?

- **Incorrect — Full mesh:** Every pair would require a direct link.

- **Correct — Partial mesh:** Some site pairs have direct links, but not every pair.

- **Incorrect — Pure star:** Direct links between spokes violate the pure star pattern.

- **Incorrect — Single point-to-point:** The WAN contains multiple sites and links.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-19 — Analysis

A campus diagram shows two redundant core switches. Both are fed by the same unprotected power circuit. What should the design review identify?

- **Incorrect — Guaranteed availability:** Redundancy alone does not guarantee availability.

- **Incorrect — A full mesh among endpoints:** Power dependencies do not establish endpoint topology.

- **Correct — A shared failure domain:** Redundant network devices can still fail together because of a common dependency.

- **Incorrect — A traffic classification error:** The issue is resilience, not north-south versus east-west terminology.

[Back to top](#objective-16--network-topologies-architectures-and-types)

### n10-rc4-1.6-20 — Analysis

Two applications on servers attached to the same leaf communicate using local switching in the same VLAN. Must their traffic traverse a spine?

- **Incorrect — Yes, every frame must traverse a spine:** Spines are used for interleaf forwarding, not necessarily local switching.

- **Incorrect — Yes, because east-west traffic always leaves the data center:** East-west traffic is internal.

- **Incorrect — No, because all spine-leaf traffic is broadcast:** Ordinary unicast forwarding is supported.

- **Correct — No, local switching can keep traffic on the leaf:** Same-leaf Layer 2 forwarding can remain local when no external service path is required.

[Back to top](#objective-16--network-topologies-architectures-and-types)