# Network+ N10-009 — Objective 1.3: Cloud concepts and connectivity

Development draft · Herbal Rancher & Chat Cat

## Technical reference

| Concept | Practical distinction |

|---|---|

| IaaS / PaaS / SaaS | Guest infrastructure / managed runtime / managed application |

| Scalability / elasticity | Capacity for growth / dynamic adjustment to demand |

| VPC / security group / ACL | Logical network / instance filtering / subnet filtering (platform dependent) |

| Internet gateway / NAT gateway | Internet routing / outbound address translation |

| VPN / direct connection | Encrypted tunnel / private provider path; private does not imply encrypted |

| NFV | Network Functions Virtualization: software-based network appliances |

## Worked scenario

A private application subnet needs outbound updates. Configure a route to a NAT gateway with a valid external path, then verify routing, security rules and return traffic. Avoid exposing each server directly.

## Question review

### 1. A retailer needs capacity to increase automatically during a sale and decrease afterward. Which cloud characteristic meets both requirements?

- **A. Elasticity — Correct:** Elasticity dynamically adds and removes capacity as demand changes.

- **B. Multitenancy — Incorrect:** Multitenancy shares infrastructure among isolated customers.

- **C. High availability — Incorrect:** High availability reduces service interruption but does not necessarily adjust capacity.

- **D. Fixed vertical scaling — Incorrect:** Fixed vertical scaling increases resources on a system without automatically reducing them.

### 2. A team needs to install its own operating system packages and manage virtual machine firewalls while the provider maintains physical servers. Which service model fits?

- **A. PaaS — Incorrect:** Platform as a Service (PaaS) generally abstracts guest operating system management.

- **B. IaaS — Correct:** Infrastructure as a Service (IaaS) provides virtual infrastructure while customers manage guest operating systems.

- **C. SaaS — Incorrect:** Software as a Service (SaaS) delivers a managed application.

- **D. Colocation — Incorrect:** Colocation provides facility space for customer equipment rather than managed virtual infrastructure.

### 3. Developers want to deploy application code without maintaining the underlying operating system or runtime platform. Which model is most appropriate?

- **A. IaaS — Incorrect:** Infrastructure as a Service (IaaS) typically leaves guest operating system maintenance to customers.

- **B. SaaS — Incorrect:** Software as a Service (SaaS) supplies an application rather than a general application deployment platform.

- **C. PaaS — Correct:** Platform as a Service (PaaS) manages the runtime platform while developers deploy code.

- **D. Private WAN — Incorrect:** A private Wide Area Network (WAN) provides connectivity, not a managed runtime.

### 4. Employees use a provider-hosted email application through browsers. The provider maintains the application and its servers. Which model is this?

- **A. IaaS — Incorrect:** Infrastructure as a Service (IaaS) supplies infrastructure rather than a complete managed application.

- **B. PaaS — Incorrect:** Platform as a Service (PaaS) supplies a development or execution platform.

- **C. NFV — Incorrect:** Network Functions Virtualization (NFV) implements network functions in software.

- **D. SaaS — Correct:** Software as a Service (SaaS) delivers a managed application to users.

### 5. A company keeps regulated workloads in its private cloud and connects them to workloads in a public cloud for seasonal processing. Which deployment model describes this arrangement?

- **A. Hybrid cloud — Correct:** Hybrid cloud integrates distinct private and public cloud environments.

- **B. Public cloud only — Incorrect:** Public cloud alone does not describe the integrated private environment.

- **C. Private cloud only — Incorrect:** Private cloud alone excludes the public cloud component.

- **D. Colocation only — Incorrect:** Colocation alone describes facility hosting, not integrated cloud deployment.

### 6. A provider hosts isolated customer workloads on shared physical infrastructure. Which characteristic does this illustrate?

- **A. Elasticity — Incorrect:** Elasticity describes dynamic resource adjustment.

- **B. Multitenancy — Correct:** Multitenancy permits multiple logically isolated customers to share infrastructure.

- **C. Dedicated private cloud — Incorrect:** A dedicated private cloud is provisioned for exclusive organizational use.

- **D. Direct connectivity — Incorrect:** Direct connectivity describes a network connection, not resource sharing.

### 7. An organization requires a logically isolated cloud network with its own subnets and routing tables. Which resource should it create?

- **A. CDN — Incorrect:** A Content Delivery Network (CDN) distributes content near consumers.

- **B. DNS zone — Incorrect:** A Domain Name System (DNS) zone manages name records.

- **C. VPC — Correct:** A Virtual Private Cloud (VPC) provides a logically isolated virtual network with configurable addressing and routing.

- **D. Virtual desktop — Incorrect:** A virtual desktop provides a user computing environment.

### 8. Private cloud instances need to download updates from the internet using IPv4 without accepting unsolicited inbound internet connections. Which design is appropriate?

- **A. Assign every instance a public address and allow all inbound traffic — Incorrect:** Public addresses and unrestricted inbound rules unnecessarily expose instances.

- **B. Remove the default route — Incorrect:** Removing the default route prevents ordinary internet access.

- **C. Use an isolated subnet with no external route — Incorrect:** An isolated subnet without an external path cannot reach update servers.

- **D. Route outbound traffic through a NAT gateway — Correct:** A Network Address Translation (NAT) gateway enables outbound connections and associated return traffic when routing and security rules are configured.

### 9. A public-facing cloud subnet has an internet gateway attached to its VPC, but its route table has no internet route. What is the missing routing requirement?

- **A. A default route targeting the internet gateway — Correct:** An IPv4 default route (0.0.0.0/0) targeting the internet gateway provides a path for external destinations; public addressing and security rules must also be appropriate.

- **B. A route targeting the local loopback interface — Incorrect:** Loopback addresses identify the local host.

- **C. A DNS MX record — Incorrect:** A Mail Exchange (MX) record identifies mail servers.

- **D. An additional private subnet — Incorrect:** Another private subnet does not establish the missing external route.

### 10. In a cloud platform with stateful instance security groups and stateless subnet ACLs, inbound HTTPS is allowed by both. The subnet ACL denies all outbound traffic. Why do connections fail?

- **A. The security group requires an explicit return rule for every allowed connection — Incorrect:** A stateful security group normally permits associated return traffic automatically.

- **B. The stateless ACL blocks response packets — Correct:** A stateless Access Control List (ACL) evaluates return packets independently; outbound response traffic must be permitted.

- **C. HTTPS cannot traverse subnet ACLs — Incorrect:** Hypertext Transfer Protocol Secure (HTTPS) can traverse ACLs when rules allow it.

- **D. The VPC must use a NAT gateway for all internal traffic — Incorrect:** Internal VPC traffic does not inherently require Network Address Translation (NAT).

### 11. A branch office needs encrypted connectivity to a cloud network over its existing public internet service. Which solution meets this requirement?

- **A. Internet gateway alone — Incorrect:** An internet gateway provides routing, not tunnel encryption.

- **B. Public DNS zone — Incorrect:** A public Domain Name System (DNS) zone resolves names.

- **C. Site-to-site IPsec VPN — Correct:** An Internet Protocol Security (IPsec) Virtual Private Network (VPN) encrypts traffic between network gateways over the internet.

- **D. Unencrypted dedicated Ethernet circuit — Incorrect:** A dedicated circuit does not inherently encrypt traffic and does not use the existing internet path.

### 12. A business needs a private provider connection to its cloud environment that avoids the public internet path. Which service best fits?

- **A. Internet-based client VPN — Incorrect:** A client Virtual Private Network (VPN) commonly traverses the public internet.

- **B. Public DNS resolver — Incorrect:** A public Domain Name System (DNS) resolver provides name resolution.

- **C. Content delivery network — Incorrect:** A Content Delivery Network (CDN) distributes content rather than providing a private enterprise circuit.

- **D. Dedicated cloud direct connection — Correct:** A dedicated cloud direct connection provides private connectivity through a provider or partner; encryption may require additional configuration.

### 13. A virtual firewall is deployed on general-purpose compute instead of purchasing a dedicated firewall appliance. Which concept does this demonstrate?

- **A. NFV — Correct:** Network Functions Virtualization (NFV) implements network appliance functions in software on compute infrastructure.

- **B. SaaS email — Incorrect:** Software as a Service (SaaS) email delivers a managed mail application.

- **C. Physical colocation — Incorrect:** Colocation hosts physical equipment in a facility.

- **D. DNS delegation — Incorrect:** Domain Name System (DNS) delegation assigns authority for a namespace.

### 14. A cloud application is limited by CPU on one virtual machine. The administrator changes it to a larger instance type. What type of scaling is this?

- **A. Horizontal scaling — Incorrect:** Horizontal scaling adds additional instances.

- **B. Vertical scaling — Correct:** Vertical scaling increases resources assigned to an existing logical system.

- **C. Multitenancy — Incorrect:** Multitenancy shares infrastructure across tenants.

- **D. Geographic redundancy — Incorrect:** Geographic redundancy distributes resources across locations.

### 15. A stateless web application reaches capacity. The team adds three identical instances behind a load balancer. Which technique is being used?

- **A. Vertical scaling — Incorrect:** Vertical scaling increases resources per instance.

- **B. Subnet delegation — Incorrect:** Subnet delegation assigns subnet use to a service.

- **C. Horizontal scaling — Correct:** Horizontal scaling adds instances to distribute workload.

- **D. Storage tiering — Incorrect:** Storage tiering places data on storage classes according to access needs.

### 16. A cloud application runs on two virtual machines in one availability zone. Which change best addresses a complete zone outage?

- **A. Increase memory on both instances — Incorrect:** More memory addresses resource pressure, not zone failure.

- **B. Add another instance in the same zone — Incorrect:** An additional instance in the same zone shares the zone failure domain.

- **C. Increase DNS cache duration — Incorrect:** Longer Domain Name System (DNS) caching does not create redundant capacity.

- **D. Distribute instances across availability zones with health-aware traffic distribution — Correct:** Multiple availability zones reduce dependency on a single zone; traffic distribution must avoid failed instances.

### 17. Two connected VPCs both use 10.20.0.0/16. The team cannot establish ordinary unambiguous routing between them. What is the underlying issue?

- **A. Overlapping address spaces — Correct:** Overlapping Classless Inter-Domain Routing (CIDR) ranges prevent ordinary routing from uniquely identifying destinations; renumbering or a suitable translation design may be required.

- **B. Insufficient DNS TTL — Incorrect:** Domain Name System (DNS) Time to Live (TTL) does not resolve overlapping routes.

- **C. Missing public IP addresses on every host — Incorrect:** Private networks can communicate without public addresses.

- **D. Incompatible Ethernet frame checksums — Incorrect:** Ethernet checksums detect frame corruption, not address overlap.

### 18. A cloud team must restrict an application instance to inbound TCP 443 from a load balancer and deny direct client access. Which control is most directly suited to the instance?

- **A. Public DNS record — Incorrect:** A Domain Name System (DNS) record does not enforce access restrictions.

- **B. Instance security group — Correct:** An instance security group can restrict inbound Transmission Control Protocol (TCP) traffic to the load balancer using supported source rules.

- **C. NAT gateway — Incorrect:** A Network Address Translation (NAT) gateway translates addresses, not this instance-level policy.

- **D. Cloud billing tag — Incorrect:** A billing tag categorizes resources rather than filtering traffic.

### 19. A cloud network has private application servers and a public load balancer. Which design minimizes direct exposure of the application servers?

- **A. Assign public addresses to all servers and allow all inbound traffic — Incorrect:** Public addressing and unrestricted rules increase exposure.

- **B. Publish every server in public DNS and remove firewall rules — Incorrect:** Domain Name System (DNS) publication and removing rules do not enforce isolation.

- **C. Keep servers on private subnets and permit application traffic from the load balancer only — Correct:** Private subnets and narrowly scoped security rules limit direct internet exposure while allowing intended load-balanced traffic.

- **D. Place all servers in the same subnet as unrestricted internet clients — Incorrect:** Unrestricted client access defeats the intended boundary.

### 20. Which cloud deployment model is provisioned for exclusive use by one organization, even if a third party operates it?

- **A. Public cloud — Incorrect:** Public cloud is provisioned for open use by the general public.

- **B. Hybrid cloud — Incorrect:** Hybrid cloud combines distinct cloud infrastructures.

- **C. Multitenant public SaaS — Incorrect:** Multitenant public Software as a Service (SaaS) serves multiple customers.

- **D. Private cloud — Correct:** Private cloud is provisioned for exclusive organizational use and may be operated on or off premises.

### 21. A cloud application is reachable from the internet, but a newly created private database subnet has no internet route. The application can still reach the database using its private address. Why?

- **A. Local VPC routing supports internal subnet communication — Correct:** Local Virtual Private Cloud (VPC) routing can connect subnets without an internet route, provided security policy allows the traffic.

- **B. All private traffic must traverse the internet gateway — Incorrect:** Internet gateways are not required for local subnet communication.

- **C. The database automatically receives a public address — Incorrect:** Private database reachability does not imply public addressing.

- **D. DNS bypasses network routing — Incorrect:** Domain Name System (DNS) resolves names but does not bypass routing.

### 22. A team purchases enough cloud capacity to handle a projected doubling of workload next year. It does not automatically adjust capacity as demand changes. Which characteristic is primarily being planned?

- **A. Automatic elasticity — Incorrect:** Elasticity dynamically adjusts capacity with demand, including reductions.

- **B. Scalability — Correct:** Scalability is the ability to accommodate growth by adding resources; automatic elasticity is not required.

- **C. Multitenancy — Incorrect:** Multitenancy describes shared infrastructure with tenant isolation.

- **D. Stateless filtering — Incorrect:** Stateless filtering evaluates packets independently.