# Objective 4.1 — Security concepts

Independent Network+ N10-009 study resource.

## Technical reference

| Concept | Function |
|---|---|
| Encryption in transit | Protects information while it crosses a network. |
| Encryption at rest | Protects stored data against unauthorized reading when storage is obtained without keys. |
| PKI | Public key infrastructure establishes certificate trust through certificate authorities and lifecycle management. |
| Self-signed certificate | Is signed by its own key and requires separately established trust. |
| MFA | Multifactor authentication combines distinct factor categories. |
| SSO | Single sign-on allows access to multiple applications after an initial authentication. |
| RADIUS | Remote Authentication Dial-In User Service provides centralized authentication, authorization and accounting for network access. |
| LDAP | Lightweight Directory Access Protocol queries and manages directory entries. |
| SAML | Security Assertion Markup Language exchanges identity assertions between identity and service providers. |
| TACACS+ | Terminal Access Controller Access-Control System Plus supports centralized device administration and granular command authorization. |
| Time-based access | Restricts authentication or access according to approved time windows. |
| Least privilege | Grants only permissions required to perform assigned duties. |
| RBAC | Role-based access control assigns permissions to job roles and users to roles. |
| Geofencing | Applies access conditions based on geographic location signals. |
| Physical locks | Prevent or restrict unauthorized physical entry. |
| Honeypot | Is an instrumented decoy system designed to attract and observe suspicious activity. |
| Honeynet | Is a monitored network of decoy systems. |
| Vulnerability | Is a weakness that could be exploited. |
| Integrity | Protects information from unauthorized modification. |
| Data locality | Concerns where data is stored or processed geographically. |
| PCI DSS | Payment Card Industry Data Security Standard addresses protection of payment account data. |
| GDPR | General Data Protection Regulation governs personal data processing within its legal scope. |
| OT segmentation | Separates operational technology from other networks using controlled communication paths. |

## Practice and answer explanations

### n10-rc4-4.1-01 — application

A clinic sends patient records across an untrusted WAN. Which protection directly addresses interception?

- **Incorrect: Encryption at rest** — Protects stored information, not packets traveling across a network.
- **Correct: Encryption in transit** — Protects information while it crosses a network.
- **Incorrect: RBAC** — Controls permissions according to roles.
- **Incorrect: Physical locks** — Restrict physical access to equipment.

### n10-rc4-r3-4.1-12 — application

A contractor needs access to a building automation dashboard but not to controller configuration. The same account currently grants both. Which control best addresses the excess privilege?

- **Incorrect: Install an additional perimeter camera** — A camera monitors physical activity, not application authorization.
- **Correct: Assign a restricted role with dashboard-only permissions** — Role-based authorization limits what the authenticated contractor can do.
- **Incorrect: Require a second authentication factor only** — MFA strengthens identity verification but does not reduce permissions.
- **Incorrect: Encrypt the dashboard database** — Storage encryption protects data at rest, not account privileges.

### n10-rc4-4.1-03 — application

A stolen backup drive contains customer records. Which control most directly limits disclosure?

- **Incorrect: TLS** — Protects a communication session.
- **Incorrect: Availability** — Concerns access to services when needed.
- **Correct: Encryption at rest** — Protects stored data against unauthorized reading when storage is obtained without keys.
- **Incorrect: Geofencing** — Uses location as an access condition.

### n10-rc4-r3-4.1-13 — application

A payment system stores encrypted cardholder data but a packet capture reveals readable card numbers between two application servers. Which protection is missing?

- **Correct: Encryption in transit between the servers** — TLS or another appropriate protected transport addresses the exposed network traffic.
- **Incorrect: A separate rack lock** — Physical locks do not protect network payloads.
- **Incorrect: A longer password expiration interval** — Password lifetime does not encrypt application traffic.
- **Incorrect: Additional disk encryption** — Disk encryption does not protect data already transmitted in plaintext.

### n10-rc4-4.1-05 — application

An enterprise needs centrally trusted server certificates with revocation support. What should it deploy?

- **Incorrect: MAC filtering** — Uses device addresses for admission.
- **Incorrect: Self-signed certificates alone** — Do not provide a shared CA trust chain.
- **Incorrect: SSO** — Allows reuse of an authenticated session.
- **Correct: PKI** — Public key infrastructure establishes certificate trust through certificate authorities and lifecycle management.

### n10-rc4-r3-4.1-14 — analysis

A factory wants vendor laptops to view production metrics without directly reaching programmable controllers. Which architecture best limits risk?

- **Incorrect: Allow all traffic after MFA** — Authentication alone does not restrict network destinations.
- **Incorrect: Rely on a hidden wireless SSID** — Hiding a network name is not an access enforcement mechanism.
- **Correct: Separate OT and vendor zones with narrowly permitted dashboard flows** — Segmentation enforcement limits access to approved services and protects operational technology.
- **Incorrect: Put vendor laptops on the controller VLAN** — A shared VLAN expands direct controller exposure.

### n10-rc4-4.1-07 — application

A lab server presents a certificate with identical issuer and subject and no trusted CA chain. What is the likely certificate type?

- **Incorrect: Password hash** — Represents a password verifier.
- **Correct: Self-signed certificate** — Is signed by its own key and requires separately established trust.
- **Incorrect: CA-issued certificate** — Is signed by an issuing authority.
- **Incorrect: SAML assertion** — Conveys identity information rather than serving as a TLS certificate.

### n10-rc4-r4-4.1-17 — analysis

A contractor must administer switches for two hours but must not change routing configuration. Which control combination best fits?

- **Incorrect: Disk encryption alone** — Encryption at rest does not authorize device commands.
- **Correct: Time-limited access with role-based command authorization** — Time limits and granular permissions constrain both duration and permitted actions.
- **Incorrect: Shared permanent administrator password** — This defeats accountability and least privilege.
- **Incorrect: Geofencing alone** — Location does not constrain commands or duration.

### n10-rc4-4.1-09 — application

A VPN requires a password and a hardware security key. Which principle is implemented?

- **Incorrect: Two passwords** — Uses only the knowledge factor.
- **Incorrect: RBAC** — Assigns permissions rather than verifying identity.
- **Incorrect: SSO** — Reduces repeated logins but does not inherently require multiple factors.
- **Correct: MFA** — Multifactor authentication combines distinct factor categories.

### n10-rc4-r4-4.1-18 — analysis

An organization encrypts database disks but a network capture reveals readable customer records during replication. Which gap remains?

- **Incorrect: Physical locks only** — Locks do not encrypt packets.
- **Incorrect: Additional disk encryption** — The exposed data is traveling over the network.
- **Correct: Encryption in transit** — Disk encryption protects stored data, not plaintext replication traffic.
- **Incorrect: Role naming conventions** — Naming roles does not protect data on the wire.

### n10-rc4-4.1-11 — application

Employees authenticate once to an identity provider and access several applications. What capability is demonstrated?

- **Incorrect: Encryption at rest** — Protects stored data.
- **Incorrect: Least privilege** — Limits permissions.
- **Incorrect: Geofencing** — Restricts access by location.
- **Correct: SSO** — Single sign-on allows access to multiple applications after an initial authentication.

### n10-rc4-r4-4.1-19 — analysis

An industrial controller cannot be patched during production. It requires communication only with one supervisory server. Which compensating control is most appropriate?

- **Incorrect: Install a guest captive portal** — Guest authentication does not constrain controller traffic.
- **Incorrect: Disable all supervisory communication** — This disrupts required operations.
- **Correct: Isolate the controller in an OT segment and allow only required flows** — Segmentation limits exposure while preserving the necessary industrial workflow.
- **Incorrect: Expose the controller directly to the internet** — This increases exposure to an unpatched device.

### n10-rc4-4.1-13 — application

An enterprise wireless controller needs centralized user authentication. Which service is commonly used?

- **Incorrect: TFTP** — Transfers files without authentication by default.
- **Incorrect: NTP** — Synchronizes clocks.
- **Incorrect: DNS** — Resolves names.
- **Correct: RADIUS** — Remote Authentication Dial-In User Service provides centralized authentication, authorization and accounting for network access.

### n10-rc4-4.1-14 — comprehension

Which statement best describes RADIUS?

- **Incorrect: Prevent or restrict unauthorized physical entry.** — This describes Physical locks, rather than RADIUS.
- **Incorrect: Restricts authentication or access according to approved time windows.** — This describes Time-based access, rather than RADIUS.
- **Correct: Remote Authentication Dial-In User Service provides centralized authentication, authorization and accounting for network access.** — Remote Authentication Dial-In User Service provides centralized authentication, authorization and accounting for network access.
- **Incorrect: Lightweight Directory Access Protocol queries and manages directory entries.** — This describes LDAP, rather than RADIUS.

### n10-rc4-4.1-15 — application

An application needs to look up employee group membership in a directory. Which protocol fits?

- **Incorrect: SNMP** — Monitors managed devices.
- **Correct: LDAP** — Lightweight Directory Access Protocol queries and manages directory entries.
- **Incorrect: DHCP** — Assigns network configuration.
- **Incorrect: SIP** — Establishes multimedia sessions.

### n10-rc4-4.1-16 — comprehension

Which statement best describes LDAP?

- **Incorrect: Grants only permissions required to perform assigned duties.** — This describes Least privilege, rather than LDAP.
- **Incorrect: Security Assertion Markup Language exchanges identity assertions between identity and service providers.** — This describes SAML, rather than LDAP.
- **Incorrect: Is an instrumented decoy system designed to attract and observe suspicious activity.** — This describes Honeypot, rather than LDAP.
- **Correct: Lightweight Directory Access Protocol queries and manages directory entries.** — Lightweight Directory Access Protocol queries and manages directory entries.

### n10-rc4-4.1-17 — application

A cloud application accepts XML identity assertions from a corporate identity provider. Which standard is used?

- **Incorrect: Syslog** — Transports event messages.
- **Incorrect: ARP** — Resolves IPv4 addresses to local link addresses.
- **Incorrect: RADIUS** — Commonly handles network access AAA.
- **Correct: SAML** — Security Assertion Markup Language exchanges identity assertions between identity and service providers.

### n10-rc4-4.1-18 — comprehension

Which statement best describes SAML?

- **Correct: Security Assertion Markup Language exchanges identity assertions between identity and service providers.** — Security Assertion Markup Language exchanges identity assertions between identity and service providers.
- **Incorrect: Is a monitored network of decoy systems.** — This describes Honeynet, rather than SAML.
- **Incorrect: Terminal Access Controller Access-Control System Plus supports centralized device administration and granular command authorization.** — This describes TACACS+, rather than SAML.
- **Incorrect: Role-based access control assigns permissions to job roles and users to roles.** — This describes RBAC, rather than SAML.

### n10-rc4-4.1-19 — application

Network engineers need per-command authorization on supported routers. Which AAA protocol is most appropriate?

- **Incorrect: DNSSEC** — Authenticates DNS data.
- **Incorrect: NTP** — Synchronizes time.
- **Correct: TACACS+** — Terminal Access Controller Access-Control System Plus supports centralized device administration and granular command authorization.
- **Incorrect: DHCP** — Provides address configuration.

### n10-rc4-4.1-20 — comprehension

Which statement best describes TACACS+?

- **Correct: Terminal Access Controller Access-Control System Plus supports centralized device administration and granular command authorization.** — Terminal Access Controller Access-Control System Plus supports centralized device administration and granular command authorization.
- **Incorrect: Restricts authentication or access according to approved time windows.** — This describes Time-based access, rather than TACACS+.
- **Incorrect: Applies access conditions based on geographic location signals.** — This describes Geofencing, rather than TACACS+.
- **Incorrect: Is a weakness that could be exploited.** — This describes Vulnerability, rather than TACACS+.

### n10-rc4-4.1-21 — application

A contractor may log in only during scheduled maintenance hours. Which policy is needed?

- **Incorrect: SSO** — Provides shared sign-on.
- **Incorrect: Disk encryption** — Protects stored data.
- **Incorrect: Geofencing** — Restricts by location rather than time.
- **Correct: Time-based access** — Restricts authentication or access according to approved time windows.

### n10-rc4-4.1-22 — comprehension

Which statement best describes Time-based access?

- **Incorrect: Grants only permissions required to perform assigned duties.** — This describes Least privilege, rather than Time-based access.
- **Incorrect: Prevent or restrict unauthorized physical entry.** — This describes Physical locks, rather than Time-based access.
- **Incorrect: Protects information from unauthorized modification.** — This describes Integrity, rather than Time-based access.
- **Correct: Restricts authentication or access according to approved time windows.** — Restricts authentication or access according to approved time windows.

### n10-rc4-4.1-23 — application

A monitoring analyst needs to view switch statistics but not change configuration. Which principle should govern access?

- **Incorrect: Honeynet** — Provides a monitored decoy environment.
- **Correct: Least privilege** — Grants only permissions required to perform assigned duties.
- **Incorrect: Shared administrator access** — Grants excessive permissions and weakens accountability.
- **Incorrect: Availability** — Measures service accessibility.

### n10-rc4-4.1-24 — comprehension

Which statement best describes Least privilege?

- **Incorrect: Is an instrumented decoy system designed to attract and observe suspicious activity.** — This describes Honeypot, rather than Least privilege.
- **Incorrect: Role-based access control assigns permissions to job roles and users to roles.** — This describes RBAC, rather than Least privilege.
- **Correct: Grants only permissions required to perform assigned duties.** — Grants only permissions required to perform assigned duties.
- **Incorrect: Concerns where data is stored or processed geographically.** — This describes Data locality, rather than Least privilege.

### n10-rc4-4.1-25 — application

New help-desk staff should inherit the same approved permissions without individual ACL design. Which model fits?

- **Incorrect: Geofencing** — Uses location conditions.
- **Incorrect: PKI** — Manages certificate trust.
- **Correct: RBAC** — Role-based access control assigns permissions to job roles and users to roles.
- **Incorrect: MFA** — Verifies identity with distinct factors.

### n10-rc4-4.1-26 — comprehension

Which statement best describes RBAC?

- **Incorrect: Is a monitored network of decoy systems.** — This describes Honeynet, rather than RBAC.
- **Incorrect: Payment Card Industry Data Security Standard addresses protection of payment account data.** — This describes PCI DSS, rather than RBAC.
- **Incorrect: Applies access conditions based on geographic location signals.** — This describes Geofencing, rather than RBAC.
- **Correct: Role-based access control assigns permissions to job roles and users to roles.** — Role-based access control assigns permissions to job roles and users to roles.

### n10-rc4-4.1-27 — application

A company denies administrative login from outside approved regions. Which control describes this policy?

- **Incorrect: Time-based access** — Uses scheduled hours.
- **Incorrect: Port security** — Restricts link-layer addresses.
- **Correct: Geofencing** — Applies access conditions based on geographic location signals.
- **Incorrect: SSO** — Shares authentication across applications.

### n10-rc4-4.1-28 — comprehension

Which statement best describes Geofencing?

- **Incorrect: General Data Protection Regulation governs personal data processing within its legal scope.** — This describes GDPR, rather than Geofencing.
- **Correct: Applies access conditions based on geographic location signals.** — Applies access conditions based on geographic location signals.
- **Incorrect: Is a weakness that could be exploited.** — This describes Vulnerability, rather than Geofencing.
- **Incorrect: Prevent or restrict unauthorized physical entry.** — This describes Physical locks, rather than Geofencing.

### n10-rc4-4.1-29 — application

Visitors can reach an unlocked wiring closet. Which control directly prevents casual entry?

- **Incorrect: Camera** — Records or observes activity but does not physically block entry.
- **Correct: Physical locks** — Prevent or restrict unauthorized physical entry.
- **Incorrect: SAML** — Exchanges identity assertions.
- **Incorrect: TLS** — Protects network sessions.

### n10-rc4-4.1-30 — comprehension

Which statement best describes Physical locks?

- **Incorrect: Is an instrumented decoy system designed to attract and observe suspicious activity.** — This describes Honeypot, rather than Physical locks.
- **Incorrect: Separates operational technology from other networks using controlled communication paths.** — This describes OT segmentation, rather than Physical locks.
- **Correct: Prevent or restrict unauthorized physical entry.** — Prevent or restrict unauthorized physical entry.
- **Incorrect: Protects information from unauthorized modification.** — This describes Integrity, rather than Physical locks.

### n10-rc4-4.1-31 — application

A security team deploys an isolated decoy server with no legitimate users. What is it?

- **Incorrect: Load balancer** — Distributes service requests.
- **Correct: Honeypot** — Is an instrumented decoy system designed to attract and observe suspicious activity.
- **Incorrect: Production server** — Supports legitimate business workloads.
- **Incorrect: Directory server** — Stores identity information.

### n10-rc4-4.1-32 — comprehension

Which statement best describes Honeypot?

- **Incorrect: Concerns where data is stored or processed geographically.** — This describes Data locality, rather than Honeypot.
- **Incorrect: Protects information while it crosses a network.** — This describes Encryption in transit, rather than Honeypot.
- **Correct: Is an instrumented decoy system designed to attract and observe suspicious activity.** — Is an instrumented decoy system designed to attract and observe suspicious activity.
- **Incorrect: Is a monitored network of decoy systems.** — This describes Honeynet, rather than Honeypot.

### n10-rc4-4.1-33 — application

Analysts need several interacting decoy hosts to observe suspicious lateral activity safely. Which design fits?

- **Incorrect: Guest VLAN** — Provides visitor access.
- **Correct: Honeynet** — Is a monitored network of decoy systems.
- **Incorrect: Single honeypot** — Represents one decoy system rather than a network.
- **Incorrect: VPN concentrator** — Terminates encrypted tunnels.

### n10-rc4-4.1-34 — comprehension

Which statement best describes Honeynet?

- **Correct: Is a monitored network of decoy systems.** — Is a monitored network of decoy systems.
- **Incorrect: Is a weakness that could be exploited.** — This describes Vulnerability, rather than Honeynet.
- **Incorrect: Protects stored data against unauthorized reading when storage is obtained without keys.** — This describes Encryption at rest, rather than Honeynet.
- **Incorrect: Payment Card Industry Data Security Standard addresses protection of payment account data.** — This describes PCI DSS, rather than Honeynet.

### n10-rc4-4.1-35 — application

A router has an unpatched software flaw. What does the flaw represent?

- **Incorrect: Risk** — Combines potential consequences and likelihood.
- **Incorrect: Exploit** — A technique or code that takes advantage of a weakness.
- **Incorrect: Threat** — A potential cause of harm.
- **Correct: Vulnerability** — Is a weakness that could be exploited.

### n10-rc4-4.1-36 — comprehension

Which statement best describes Vulnerability?

- **Correct: Is a weakness that could be exploited.** — Is a weakness that could be exploited.
- **Incorrect: Public key infrastructure establishes certificate trust through certificate authorities and lifecycle management.** — This describes PKI, rather than Vulnerability.
- **Incorrect: Protects information from unauthorized modification.** — This describes Integrity, rather than Vulnerability.
- **Incorrect: General Data Protection Regulation governs personal data processing within its legal scope.** — This describes GDPR, rather than Vulnerability.

### n10-rc4-4.1-37 — application

A configuration file is altered without approval. Which CIA property is directly violated?

- **Correct: Integrity** — Protects information from unauthorized modification.
- **Incorrect: Confidentiality** — Concerns unauthorized disclosure.
- **Incorrect: Authentication** — Verifies identity.
- **Incorrect: Availability** — Concerns access when required.

### n10-rc4-4.1-38 — comprehension

Which statement best describes Integrity?

- **Incorrect: Is signed by its own key and requires separately established trust.** — This describes Self-signed certificate, rather than Integrity.
- **Incorrect: Separates operational technology from other networks using controlled communication paths.** — This describes OT segmentation, rather than Integrity.
- **Incorrect: Concerns where data is stored or processed geographically.** — This describes Data locality, rather than Integrity.
- **Correct: Protects information from unauthorized modification.** — Protects information from unauthorized modification.

### n10-rc4-4.1-39 — application

A contract requires backups to remain within a specified jurisdiction. Which requirement is involved?

- **Incorrect: MTU** — Defines maximum packet size on a link.
- **Incorrect: SSO** — Simplifies authentication.
- **Correct: Data locality** — Concerns where data is stored or processed geographically.
- **Incorrect: Port security** — Restricts switch port access.

### n10-rc4-4.1-40 — comprehension

Which statement best describes Data locality?

- **Incorrect: Multifactor authentication combines distinct factor categories.** — This describes MFA, rather than Data locality.
- **Incorrect: Protects information while it crosses a network.** — This describes Encryption in transit, rather than Data locality.
- **Incorrect: Payment Card Industry Data Security Standard addresses protection of payment account data.** — This describes PCI DSS, rather than Data locality.
- **Correct: Concerns where data is stored or processed geographically.** — Concerns where data is stored or processed geographically.

### n10-rc4-4.1-41 — application

A retailer is assessing security controls for its cardholder data environment. Which standard is most directly relevant?

- **Incorrect: NTP** — Synchronizes clocks.
- **Correct: PCI DSS** — Payment Card Industry Data Security Standard addresses protection of payment account data.
- **Incorrect: GDPR** — Regulates personal data processing in its scope, not specifically cardholder security.
- **Incorrect: IEEE 802.1Q** — Defines VLAN tagging.

### n10-rc4-4.1-42 — comprehension

Which statement best describes PCI DSS?

- **Incorrect: General Data Protection Regulation governs personal data processing within its legal scope.** — This describes GDPR, rather than PCI DSS.
- **Correct: Payment Card Industry Data Security Standard addresses protection of payment account data.** — Payment Card Industry Data Security Standard addresses protection of payment account data.
- **Incorrect: Single sign-on allows access to multiple applications after an initial authentication.** — This describes SSO, rather than PCI DSS.
- **Incorrect: Protects stored data against unauthorized reading when storage is obtained without keys.** — This describes Encryption at rest, rather than PCI DSS.

### n10-rc4-4.1-43 — application

An organization handling EU personal data evaluates lawful processing and data subject rights. Which regulation is relevant?

- **Correct: GDPR** — General Data Protection Regulation governs personal data processing within its legal scope.
- **Incorrect: PCI DSS** — Focuses on payment account data.
- **Incorrect: SIP** — Handles multimedia signaling.
- **Incorrect: 802.1X** — Controls network admission.

### n10-rc4-4.1-44 — comprehension

Which statement best describes GDPR?

- **Incorrect: Remote Authentication Dial-In User Service provides centralized authentication, authorization and accounting for network access.** — This describes RADIUS, rather than GDPR.
- **Incorrect: Public key infrastructure establishes certificate trust through certificate authorities and lifecycle management.** — This describes PKI, rather than GDPR.
- **Correct: General Data Protection Regulation governs personal data processing within its legal scope.** — General Data Protection Regulation governs personal data processing within its legal scope.
- **Incorrect: Separates operational technology from other networks using controlled communication paths.** — This describes OT segmentation, rather than GDPR.

### n10-rc4-4.1-45 — application

A factory wants office malware unable to reach industrial controllers directly. Which design is most appropriate?

- **Incorrect: Shared administrator passwords** — Increase credential exposure.
- **Incorrect: Flat shared LAN** — Allows broad direct reachability.
- **Correct: OT segmentation** — Separates operational technology from other networks using controlled communication paths.
- **Incorrect: Unrestricted guest access** — Expands the attack surface.

