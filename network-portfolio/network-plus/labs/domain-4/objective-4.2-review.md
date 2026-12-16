# Objective 4.2 — Attacks and impacts

Independent Network+ N10-009 study resource.

## Technical reference

| Concept | Function |
|---|---|
| DoS | Denial of service disrupts legitimate access to a resource. |
| DDoS | Distributed denial of service uses multiple sources to disrupt availability. |
| VLAN hopping | Attempts to cross VLAN boundaries without authorized routing. |
| MAC flooding | Overwhelms a switch address table with many source MAC addresses, potentially increasing unknown-unicast flooding. |
| ARP poisoning | Corrupts cached IPv4-to-MAC mappings using misleading ARP information. |
| ARP spoofing | Uses false Address Resolution Protocol messages to impersonate a local IPv4 mapping. |
| DNS poisoning | Introduces incorrect data into a DNS cache or resolver state. |
| DNS spoofing | Provides forged DNS responses to misdirect clients. |
| Rogue DHCP | An unauthorized Dynamic Host Configuration Protocol service provides client settings. |
| Rogue AP | An unauthorized access point connects wireless clients to a network. |
| Evil twin | Impersonates a legitimate wireless network to deceive clients. |
| On-path attack | Places an unauthorized intermediary in a communication path to observe or alter traffic. |
| Phishing | Uses deceptive communications to induce disclosure or unsafe actions. |
| Dumpster diving | Retrieves sensitive information from discarded materials. |
| Shoulder surfing | Observes sensitive information directly from a screen or user input. |
| Tailgating | Gains unauthorized physical entry by following an authorized person. |
| Malware | Malicious software performs unauthorized or harmful actions. |
| Availability | Is the CIA property most directly affected by service exhaustion. |
| DHCP snooping | Validates DHCP messages against trusted-port policy on supported switches. |
| Dynamic ARP inspection | Validates ARP messages against trusted bindings or configured rules on supported switches. |
| Upstream DDoS mitigation | Filters or absorbs distributed attack traffic before it saturates the victim access link. |
| Certificate validation | Checks peer identity and trust before establishing a secure session. |
| Isolate affected endpoint | Limits further malicious communication while preserving evidence according to incident procedures. |

## Practice and answer explanations

### n10-rc4-4.2-01 — application

One source overwhelms a service with requests until users cannot connect. Which attack category fits?

- **Incorrect: Phishing** — Uses deceptive communications.
- **Correct: DoS** — Denial of service disrupts legitimate access to a resource.
- **Incorrect: ARP spoofing** — Falsifies local address mappings.
- **Incorrect: Tailgating** — Bypasses physical access controls.

### n10-rc4-r3-4.2-15 — analysis

Clients on one VLAN suddenly use an unexpected default gateway. Captures show competing DHCP Offers from the approved server and an unknown device. What is the most likely cause?

- **Incorrect: DNS cache poisoning** — DNS poisoning changes name resolution, not DHCP gateway options.
- **Incorrect: A spanning-tree root change** — Root changes affect forwarding topology, not DHCP option contents.
- **Incorrect: MAC table exhaustion** — MAC flooding affects switching behavior, not offered gateway settings.
- **Correct: Rogue DHCP service** — The unauthorized offer supplies incorrect client network settings.

### n10-rc4-4.2-03 — application

A provider observes thousands of compromised hosts simultaneously overwhelming an internet link. What is occurring?

- **Correct: DDoS** — Distributed denial of service uses multiple sources to disrupt availability.
- **Incorrect: Shoulder surfing** — Observes sensitive information directly.
- **Incorrect: DNS poisoning** — Corrupts name resolution.
- **Incorrect: Single-source DoS** — Does not describe the distributed sources.

### n10-rc4-r3-4.2-16 — application

A user reports a certificate warning after connecting to a familiar wireless network. The security team finds an unauthorized AP broadcasting the corporate SSID near the office. What should be investigated?

- **Correct: An evil twin access point** — An unauthorized AP impersonating the corporate network can intercept or redirect clients.
- **Incorrect: A failed link aggregation member** — Link aggregation failure does not create a duplicate SSID.
- **Incorrect: A DHCP lease renewal** — Lease renewal is normal and does not explain the unauthorized AP.
- **Incorrect: A legitimate DNS secondary server** — Secondary DNS does not explain an impersonating wireless AP.

### n10-rc4-4.2-05 — application

Traffic appears in a restricted VLAN from an access segment despite no permitted inter-VLAN path. Which attack should be investigated?

- **Incorrect: MAC flooding** — Targets switch address-table capacity.
- **Incorrect: Phishing** — Targets people through deception.
- **Correct: VLAN hopping** — Attempts to cross VLAN boundaries without authorized routing.
- **Incorrect: DNS spoofing** — Targets name resolution.

### n10-rc4-r4-4.2-20 — analysis

Clients receive unexpected gateways from a second DHCP server. Switch logs identify offers entering an ordinary access port. Which control directly prevents recurrence?

- **Correct: DHCP snooping with only legitimate server-facing ports trusted** — It blocks unauthorized server messages on untrusted ports.
- **Incorrect: DNSSEC validation** — DNSSEC authenticates DNS data, not DHCP leases.
- **Incorrect: Dynamic ARP inspection alone** — DAI validates ARP, not DHCP server offers.
- **Incorrect: Port mirroring alone** — Mirroring observes traffic but does not block it.

### n10-rc4-4.2-07 — application

A switch learns thousands of unexpected source addresses on one access port and unknown-unicast flooding increases. Which attack fits?

- **Correct: MAC flooding** — Overwhelms a switch address table with many source MAC addresses, potentially increasing unknown-unicast flooding.
- **Incorrect: ARP poisoning** — Corrupts IP-to-MAC mappings on hosts.
- **Incorrect: DDoS** — Describes distributed resource exhaustion generally.
- **Incorrect: Evil twin** — Impersonates a wireless network.

### n10-rc4-r4-4.2-21 — analysis

A public service becomes unreachable while the access circuit is saturated by traffic from many external sources. The local firewall drops most packets. Which response addresses the bottleneck?

- **Incorrect: Change internal VLAN IDs** — Internal segmentation does not relieve the external circuit.
- **Incorrect: Add more local deny rules only** — Packets have already consumed inbound capacity.
- **Correct: Coordinate upstream DDoS filtering with the provider** — Traffic must be filtered before it consumes the saturated access circuit.
- **Incorrect: Increase DNS TTL** — Caching does not stop the incoming flood.

### n10-rc4-4.2-09 — application

Several hosts suddenly associate their gateway IP with an unauthorized MAC address. Which attack explains the cache state?

- **Incorrect: Tailgating** — Targets physical entry.
- **Correct: ARP poisoning** — Corrupts cached IPv4-to-MAC mappings using misleading ARP information.
- **Incorrect: MAC flooding** — Targets switch forwarding tables.
- **Incorrect: DNS poisoning** — Changes name-to-address resolution.

### n10-rc4-r4-4.2-22 — analysis

Employees report certificate warnings on a familiar wireless SSID. An inventory check finds an unapproved BSSID and a matching SSID near the lobby. What is the best response?

- **Correct: Investigate a suspected evil twin and prevent clients joining it** — SSID impersonation plus unapproved radio identity warrants containment and verification.
- **Incorrect: Change the wired subnet mask** — The evidence concerns wireless impersonation.
- **Incorrect: Tell users to ignore certificate warnings** — This removes an important identity check.
- **Incorrect: Assume every matching SSID is authorized** — SSID names are not proof of AP identity.

### n10-rc4-4.2-11 — application

A capture shows a workstation falsely claiming ownership of the gateway IP. Which technique is indicated?

- **Incorrect: VLAN hopping** — Crosses VLAN boundaries.
- **Correct: ARP spoofing** — Uses false Address Resolution Protocol messages to impersonate a local IPv4 mapping.
- **Incorrect: Phishing** — Uses deceptive messages to manipulate users.
- **Incorrect: DNS spoofing** — Forges name-resolution responses.

### n10-rc4-4.2-12 — comprehension

Which statement best describes ARP spoofing?

- **Incorrect: Retrieves sensitive information from discarded materials.** — This describes Dumpster diving, rather than ARP spoofing.
- **Incorrect: An unauthorized access point connects wireless clients to a network.** — This describes Rogue AP, rather than ARP spoofing.
- **Correct: Uses false Address Resolution Protocol messages to impersonate a local IPv4 mapping.** — Uses false Address Resolution Protocol messages to impersonate a local IPv4 mapping.
- **Incorrect: Introduces incorrect data into a DNS cache or resolver state.** — This describes DNS poisoning, rather than ARP spoofing.

### n10-rc4-4.2-13 — application

A resolver repeatedly returns a fraudulent address from its cache for a legitimate domain. What is the likely issue?

- **Incorrect: ARP poisoning** — Affects local IPv4 neighbor mappings.
- **Incorrect: Rogue DHCP** — Supplies unauthorized client configuration.
- **Incorrect: MAC flooding** — Exhausts switch forwarding entries.
- **Correct: DNS poisoning** — Introduces incorrect data into a DNS cache or resolver state.

### n10-rc4-4.2-14 — comprehension

Which statement best describes DNS poisoning?

- **Incorrect: Provides forged DNS responses to misdirect clients.** — This describes DNS spoofing, rather than DNS poisoning.
- **Correct: Introduces incorrect data into a DNS cache or resolver state.** — Introduces incorrect data into a DNS cache or resolver state.
- **Incorrect: Impersonates a legitimate wireless network to deceive clients.** — This describes Evil twin, rather than DNS poisoning.
- **Incorrect: Observes sensitive information directly from a screen or user input.** — This describes Shoulder surfing, rather than DNS poisoning.

### n10-rc4-4.2-15 — application

A packet capture shows a forged response to a legitimate DNS query. Which technique is indicated?

- **Incorrect: Shoulder surfing** — Observes secrets visually.
- **Correct: DNS spoofing** — Provides forged DNS responses to misdirect clients.
- **Incorrect: ARP spoofing** — Forges local address-resolution information.
- **Incorrect: Tailgating** — Bypasses physical entry checks.

### n10-rc4-4.2-16 — comprehension

Which statement best describes DNS spoofing?

- **Incorrect: An unauthorized Dynamic Host Configuration Protocol service provides client settings.** — This describes Rogue DHCP, rather than DNS spoofing.
- **Correct: Provides forged DNS responses to misdirect clients.** — Provides forged DNS responses to misdirect clients.
- **Incorrect: Gains unauthorized physical entry by following an authorized person.** — This describes Tailgating, rather than DNS spoofing.
- **Incorrect: Places an unauthorized intermediary in a communication path to observe or alter traffic.** — This describes On-path attack, rather than DNS spoofing.

### n10-rc4-4.2-17 — application

Clients receive an unexpected default gateway from an unapproved server. What should be investigated?

- **Incorrect: MAC flooding** — Targets switch address tables.
- **Incorrect: DNS poisoning** — Corrupts DNS records rather than DHCP offers.
- **Incorrect: Rogue AP** — Provides unauthorized wireless access.
- **Correct: Rogue DHCP** — An unauthorized Dynamic Host Configuration Protocol service provides client settings.

### n10-rc4-4.2-18 — comprehension

Which statement best describes Rogue DHCP?

- **Incorrect: An unauthorized access point connects wireless clients to a network.** — This describes Rogue AP, rather than Rogue DHCP.
- **Incorrect: Malicious software performs unauthorized or harmful actions.** — This describes Malware, rather than Rogue DHCP.
- **Correct: An unauthorized Dynamic Host Configuration Protocol service provides client settings.** — An unauthorized Dynamic Host Configuration Protocol service provides client settings.
- **Incorrect: Uses deceptive communications to induce disclosure or unsafe actions.** — This describes Phishing, rather than Rogue DHCP.

### n10-rc4-4.2-19 — application

An employee installs an unapproved wireless access point on the corporate LAN. What is it?

- **Incorrect: Honeypot** — Is an intentional monitored decoy.
- **Incorrect: DNS resolver** — Resolves domain names.
- **Correct: Rogue AP** — An unauthorized access point connects wireless clients to a network.
- **Incorrect: Authorized controller** — Manages approved APs.

### n10-rc4-4.2-20 — comprehension

Which statement best describes Rogue AP?

- **Incorrect: Impersonates a legitimate wireless network to deceive clients.** — This describes Evil twin, rather than Rogue AP.
- **Incorrect: Retrieves sensitive information from discarded materials.** — This describes Dumpster diving, rather than Rogue AP.
- **Incorrect: Is the CIA property most directly affected by service exhaustion.** — This describes Availability, rather than Rogue AP.
- **Correct: An unauthorized access point connects wireless clients to a network.** — An unauthorized access point connects wireless clients to a network.

### n10-rc4-4.2-21 — application

A suspicious nearby AP advertises the corporate SSID to attract employees. Which attack is suspected?

- **Incorrect: Dumpster diving** — Searches discarded material.
- **Correct: Evil twin** — Impersonates a legitimate wireless network to deceive clients.
- **Incorrect: MAC flooding** — Targets switch forwarding state.
- **Incorrect: Rogue DHCP** — Provides unauthorized IP settings.

### n10-rc4-4.2-22 — comprehension

Which statement best describes Evil twin?

- **Correct: Impersonates a legitimate wireless network to deceive clients.** — Impersonates a legitimate wireless network to deceive clients.
- **Incorrect: Observes sensitive information directly from a screen or user input.** — This describes Shoulder surfing, rather than Evil twin.
- **Incorrect: Validates DHCP messages against trusted-port policy on supported switches.** — This describes DHCP snooping, rather than Evil twin.
- **Incorrect: Places an unauthorized intermediary in a communication path to observe or alter traffic.** — This describes On-path attack, rather than Evil twin.

### n10-rc4-4.2-23 — application

Investigators discover an unauthorized intermediary relaying sessions between clients and servers. Which attack category fits?

- **Incorrect: Tailgating** — Follows someone through a restricted door.
- **Correct: On-path attack** — Places an unauthorized intermediary in a communication path to observe or alter traffic.
- **Incorrect: Shoulder surfing** — Observes a person entering information.
- **Incorrect: Dumpster diving** — Retrieves discarded information.

### n10-rc4-4.2-24 — comprehension

Which statement best describes On-path attack?

- **Incorrect: Validates ARP messages against trusted bindings or configured rules on supported switches.** — This describes Dynamic ARP inspection, rather than On-path attack.
- **Incorrect: Uses deceptive communications to induce disclosure or unsafe actions.** — This describes Phishing, rather than On-path attack.
- **Correct: Places an unauthorized intermediary in a communication path to observe or alter traffic.** — Places an unauthorized intermediary in a communication path to observe or alter traffic.
- **Incorrect: Gains unauthorized physical entry by following an authorized person.** — This describes Tailgating, rather than On-path attack.

### n10-rc4-4.2-25 — application

An email impersonates IT support and asks employees to enter credentials on a fake portal. Which attack fits?

- **Incorrect: ARP poisoning** — Targets local address mappings.
- **Correct: Phishing** — Uses deceptive communications to induce disclosure or unsafe actions.
- **Incorrect: MAC flooding** — Targets switch address tables.
- **Incorrect: Tailgating** — Targets physical entry.

### n10-rc4-4.2-26 — comprehension

Which statement best describes Phishing?

- **Incorrect: Malicious software performs unauthorized or harmful actions.** — This describes Malware, rather than Phishing.
- **Correct: Uses deceptive communications to induce disclosure or unsafe actions.** — Uses deceptive communications to induce disclosure or unsafe actions.
- **Incorrect: Filters or absorbs distributed attack traffic before it saturates the victim access link.** — This describes Upstream DDoS mitigation, rather than Phishing.
- **Incorrect: Retrieves sensitive information from discarded materials.** — This describes Dumpster diving, rather than Phishing.

### n10-rc4-4.2-27 — application

An intruder finds unshredded network diagrams in office trash. Which technique is involved?

- **Correct: Dumpster diving** — Retrieves sensitive information from discarded materials.
- **Incorrect: DDoS** — Disrupts service availability.
- **Incorrect: Shoulder surfing** — Observes information being entered or displayed.
- **Incorrect: Evil twin** — Impersonates wireless access.

### n10-rc4-4.2-28 — comprehension

Which statement best describes Dumpster diving?

- **Correct: Retrieves sensitive information from discarded materials.** — Retrieves sensitive information from discarded materials.
- **Incorrect: Is the CIA property most directly affected by service exhaustion.** — This describes Availability, rather than Dumpster diving.
- **Incorrect: Observes sensitive information directly from a screen or user input.** — This describes Shoulder surfing, rather than Dumpster diving.
- **Incorrect: Checks peer identity and trust before establishing a secure session.** — This describes Certificate validation, rather than Dumpster diving.

### n10-rc4-4.2-29 — application

A visitor watches an engineer enter a console password. What technique is demonstrated?

- **Correct: Shoulder surfing** — Observes sensitive information directly from a screen or user input.
- **Incorrect: Dumpster diving** — Searches discarded materials.
- **Incorrect: Phishing** — Uses deceptive communication.
- **Incorrect: DNS spoofing** — Forges DNS responses.

### n10-rc4-4.2-30 — comprehension

Which statement best describes Shoulder surfing?

- **Incorrect: Validates DHCP messages against trusted-port policy on supported switches.** — This describes DHCP snooping, rather than Shoulder surfing.
- **Correct: Observes sensitive information directly from a screen or user input.** — Observes sensitive information directly from a screen or user input.
- **Incorrect: Gains unauthorized physical entry by following an authorized person.** — This describes Tailgating, rather than Shoulder surfing.
- **Incorrect: Limits further malicious communication while preserving evidence according to incident procedures.** — This describes Isolate affected endpoint, rather than Shoulder surfing.

### n10-rc4-4.2-31 — application

An unknown person follows an employee through a badge-controlled door without presenting credentials. What occurred?

- **Incorrect: Shoulder surfing** — Observes secrets visually.
- **Correct: Tailgating** — Gains unauthorized physical entry by following an authorized person.
- **Incorrect: VLAN hopping** — Crosses logical network boundaries.
- **Incorrect: Phishing** — Uses deceptive messages.

### n10-rc4-4.2-32 — comprehension

Which statement best describes Tailgating?

- **Incorrect: Denial of service disrupts legitimate access to a resource.** — This describes DoS, rather than Tailgating.
- **Incorrect: Malicious software performs unauthorized or harmful actions.** — This describes Malware, rather than Tailgating.
- **Correct: Gains unauthorized physical entry by following an authorized person.** — Gains unauthorized physical entry by following an authorized person.
- **Incorrect: Validates ARP messages against trusted bindings or configured rules on supported switches.** — This describes Dynamic ARP inspection, rather than Tailgating.

### n10-rc4-4.2-33 — application

An endpoint executes unauthorized software that encrypts files and disrupts access. Which broad category fits?

- **Incorrect: PKI** — Manages certificate trust.
- **Correct: Malware** — Malicious software performs unauthorized or harmful actions.
- **Incorrect: Port security** — Controls switch port MAC admission.
- **Incorrect: Geofencing** — Restricts access by location.

### n10-rc4-4.2-34 — comprehension

Which statement best describes Malware?

- **Incorrect: Distributed denial of service uses multiple sources to disrupt availability.** — This describes DDoS, rather than Malware.
- **Incorrect: Is the CIA property most directly affected by service exhaustion.** — This describes Availability, rather than Malware.
- **Correct: Malicious software performs unauthorized or harmful actions.** — Malicious software performs unauthorized or harmful actions.
- **Incorrect: Filters or absorbs distributed attack traffic before it saturates the victim access link.** — This describes Upstream DDoS mitigation, rather than Malware.

### n10-rc4-4.2-35 — application

A flood makes a public service unreachable without evidence of data theft or alteration. Which security property is directly affected?

- **Incorrect: Confidentiality** — Concerns unauthorized disclosure.
- **Correct: Availability** — Is the CIA property most directly affected by service exhaustion.
- **Incorrect: Integrity** — Concerns unauthorized modification.
- **Incorrect: Nonrepudiation** — Concerns evidence of an action or origin.

### n10-rc4-4.2-36 — comprehension

Which statement best describes Availability?

- **Correct: Is the CIA property most directly affected by service exhaustion.** — Is the CIA property most directly affected by service exhaustion.
- **Incorrect: Validates DHCP messages against trusted-port policy on supported switches.** — This describes DHCP snooping, rather than Availability.
- **Incorrect: Attempts to cross VLAN boundaries without authorized routing.** — This describes VLAN hopping, rather than Availability.
- **Incorrect: Checks peer identity and trust before establishing a secure session.** — This describes Certificate validation, rather than Availability.

### n10-rc4-4.2-37 — application

Unauthorized DHCP offers originate on an access port. Which switch feature directly addresses this evidence?

- **Incorrect: URL filtering** — Controls web destinations.
- **Incorrect: Disk encryption** — Protects stored information.
- **Incorrect: NTP authentication** — Protects time synchronization.
- **Correct: DHCP snooping** — Validates DHCP messages against trusted-port policy on supported switches.

### n10-rc4-4.2-38 — comprehension

Which statement best describes DHCP snooping?

- **Incorrect: Validates ARP messages against trusted bindings or configured rules on supported switches.** — This describes Dynamic ARP inspection, rather than DHCP snooping.
- **Incorrect: Overwhelms a switch address table with many source MAC addresses, potentially increasing unknown-unicast flooding.** — This describes MAC flooding, rather than DHCP snooping.
- **Correct: Validates DHCP messages against trusted-port policy on supported switches.** — Validates DHCP messages against trusted-port policy on supported switches.
- **Incorrect: Limits further malicious communication while preserving evidence according to incident procedures.** — This describes Isolate affected endpoint, rather than DHCP snooping.

### n10-rc4-4.2-39 — application

Hosts report false gateway MAC mappings. Which switch feature can validate ARP messages?

- **Correct: Dynamic ARP inspection** — Validates ARP messages against trusted bindings or configured rules on supported switches.
- **Incorrect: Link aggregation** — Combines physical links.
- **Incorrect: URL filtering** — Controls web destinations.
- **Incorrect: DNSSEC** — Validates DNS data signatures.

### n10-rc4-4.2-40 — comprehension

Which statement best describes Dynamic ARP inspection?

- **Correct: Validates ARP messages against trusted bindings or configured rules on supported switches.** — Validates ARP messages against trusted bindings or configured rules on supported switches.
- **Incorrect: Corrupts cached IPv4-to-MAC mappings using misleading ARP information.** — This describes ARP poisoning, rather than Dynamic ARP inspection.
- **Incorrect: Filters or absorbs distributed attack traffic before it saturates the victim access link.** — This describes Upstream DDoS mitigation, rather than Dynamic ARP inspection.
- **Incorrect: Denial of service disrupts legitimate access to a resource.** — This describes DoS, rather than Dynamic ARP inspection.

### n10-rc4-4.2-41 — application

A WAN circuit is already saturated by distributed attack traffic. Which response addresses the bottleneck?

- **Incorrect: Local host firewall alone** — Cannot recover bandwidth already consumed upstream.
- **Incorrect: Increase disk encryption** — Does not reduce incoming traffic.
- **Incorrect: Change SSID** — Changes wireless identification.
- **Correct: Upstream DDoS mitigation** — Filters or absorbs distributed attack traffic before it saturates the victim access link.

### n10-rc4-4.2-42 — comprehension

Which statement best describes Upstream DDoS mitigation?

- **Incorrect: Checks peer identity and trust before establishing a secure session.** — This describes Certificate validation, rather than Upstream DDoS mitigation.
- **Incorrect: Uses false Address Resolution Protocol messages to impersonate a local IPv4 mapping.** — This describes ARP spoofing, rather than Upstream DDoS mitigation.
- **Correct: Filters or absorbs distributed attack traffic before it saturates the victim access link.** — Filters or absorbs distributed attack traffic before it saturates the victim access link.
- **Incorrect: Distributed denial of service uses multiple sources to disrupt availability.** — This describes DDoS, rather than Upstream DDoS mitigation.

### n10-rc4-4.2-43 — application

A client receives an unexpected TLS certificate during suspected interception. Which behavior best protects the session?

- **Incorrect: Ignore the warning** — Accepts potentially untrusted identity.
- **Correct: Certificate validation** — Checks peer identity and trust before establishing a secure session.
- **Incorrect: Clear ARP cache only** — Does not establish certificate trust.
- **Incorrect: Disable encryption** — Removes confidentiality protection.

### n10-rc4-4.2-44 — comprehension

Which statement best describes Certificate validation?

- **Incorrect: Limits further malicious communication while preserving evidence according to incident procedures.** — This describes Isolate affected endpoint, rather than Certificate validation.
- **Incorrect: Introduces incorrect data into a DNS cache or resolver state.** — This describes DNS poisoning, rather than Certificate validation.
- **Correct: Checks peer identity and trust before establishing a secure session.** — Checks peer identity and trust before establishing a secure session.
- **Incorrect: Attempts to cross VLAN boundaries without authorized routing.** — This describes VLAN hopping, rather than Certificate validation.

### n10-rc4-4.2-45 — application

Monitoring confirms a workstation is spreading malware. What immediate containment action is appropriate?

- **Incorrect: Erase all logs** — Destroys evidence.
- **Incorrect: Disable all enterprise backups** — Reduces recovery options.
- **Correct: Isolate affected endpoint** — Limits further malicious communication while preserving evidence according to incident procedures.
- **Incorrect: Publish credentials** — Increases compromise risk.

