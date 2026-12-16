# Objective 4.3 — Defensive controls

Independent Network+ N10-009 study resource.

## Technical reference

| Concept | Function |
|---|---|
| Disable unused switch ports | Reduces unauthorized physical network attachment opportunities. |
| Disable unused services | Reduces exposed software and listening interfaces. |
| Change default passwords | Removes widely known factory credentials. |
| NAC | Network access control evaluates identity and potentially device posture before granting network access. |
| Port security | Restricts allowed source MAC addresses or their count on supported switch ports. |
| 802.1X | Provides port-based network access authentication using supplicant, authenticator and authentication server roles. |
| Supplicant | Is the endpoint component requesting 802.1X authentication. |
| Authenticator | Controls network admission and relays authentication exchanges in 802.1X. |
| EAP-TLS | Extensible Authentication Protocol with TLS supports certificate-based mutual authentication. |
| MAC filtering | Allows or denies devices based on MAC addresses but does not provide strong identity proof. |
| Key rotation | Replaces cryptographic keys according to policy or after suspected compromise. |
| Certificate revocation | Marks a certificate as no longer trusted before its normal expiration, subject to validation behavior. |
| ACL | An access control list permits or denies traffic based on configured matching criteria. |
| URL filtering | Restricts web destinations using URL or domain policy, subject to visibility. |
| Content filtering | Restricts traffic based on content type, category or inspected payload where visible. |
| Screened subnet | Places exposed services in a separately controlled network zone between trust boundaries. |
| Default deny | Rejects traffic unless explicitly permitted by policy. |
| Guest isolation | Separates visitor devices from internal resources with enforced traffic policy. |
| SSH | Secure Shell provides encrypted remote command-line administration. |
| SNMPv3 authPriv | Provides authenticated and encrypted SNMP management messages when configured appropriately. |
| Management VLAN with ACL | Separates management traffic and restricts access to authorized sources. |
| Secure key storage | Protects private keys from unauthorized extraction or use. |
| Firewall zone policy | Enforces permitted flows between networks with different trust levels. |
| Patch management | Remediates known software weaknesses through tested and authorized updates. |
| Ordered ACL evaluation | On common first-match ACL implementations, the first matching rule determines the action. |

## Practice and answer explanations

### n10-rc4-4.3-01 — application

A wiring closet has active ports with no assigned devices. Which hardening action is appropriate?

- **Incorrect: Remove VLAN separation** — Expands reachability.
- **Correct: Disable unused switch ports** — Reduces unauthorized physical network attachment opportunities.
- **Incorrect: Enable all ports** — Expands exposure.
- **Incorrect: Disable logging** — Reduces visibility.

### n10-rc4-r3-4.3-17 — application

A switch permits only one learned MAC per access port. An unauthorized device copies the permitted address. Which additional control best verifies device identity?

- **Incorrect: Change the native VLAN on uplinks** — Native VLAN changes do not authenticate endpoints.
- **Incorrect: Disable spanning tree** — Spanning tree prevents loops, not identity impersonation.
- **Incorrect: Increase the allowed MAC count** — More permitted addresses weakens the existing restriction.
- **Correct: 802.1X with certificate-based EAP-TLS** — Certificate-based authentication verifies possession of credentials rather than trusting a MAC address alone.

### n10-rc4-4.3-03 — application

A managed switch exposes an unnecessary legacy management service. Which action reduces attack surface?

- **Incorrect: Increase link speed** — Does not remove the service.
- **Incorrect: Add a DNS alias** — Changes naming only.
- **Incorrect: Disable backups** — Reduces recoverability.
- **Correct: Disable unused services** — Reduces exposed software and listening interfaces.

### n10-rc4-r3-4.3-18 — analysis

A firewall rule permits all traffic from guest VLAN 50 before a rule denying access to internal servers. Guests can reach those servers. What is the best correction on this first-match firewall?

- **Incorrect: Enable port mirroring** — Mirroring observes traffic but does not block it.
- **Correct: Place the specific internal deny before the broad permit** — First-match evaluation requires the specific restriction to precede the broad allow.
- **Incorrect: Increase DHCP lease time** — Lease duration does not enforce destination restrictions.
- **Incorrect: Add another deny after the permit** — A later deny is never reached for traffic matching the earlier permit.

### n10-rc4-4.3-05 — application

A new appliance is still using factory administrator credentials. What should happen before production deployment?

- **Incorrect: Disable audit logs** — Reduces accountability.
- **Incorrect: Keep defaults for convenience** — Leaves known credentials active.
- **Incorrect: Change hostname only** — Does not secure authentication.
- **Correct: Change default passwords** — Removes widely known factory credentials.

### n10-rc4-r4-4.3-23 — analysis

A guest VLAN exists, but guests can reach the finance server through the router. What is missing?

- **Incorrect: A faster trunk** — Bandwidth does not enforce security boundaries.
- **Incorrect: A larger DHCP scope** — More addresses do not restrict access.
- **Incorrect: A second SSID with the same VLAN** — This does not change routed access.
- **Correct: Inter-VLAN access enforcement denying guest-to-finance flows** — VLANs separate Layer 2 domains but routing can connect them unless policy restricts it.

### n10-rc4-4.3-07 — application

A company wants noncompliant laptops placed into a remediation network. Which solution fits?

- **Incorrect: Link aggregation** — Combines links.
- **Incorrect: NTP** — Synchronizes time.
- **Correct: NAC** — Network access control evaluates identity and potentially device posture before granting network access.
- **Incorrect: DNS caching** — Speeds name resolution.

### n10-rc4-r4-4.3-24 — analysis

A managed laptop passes 802.1X authentication but fails the required endpoint posture check. Which policy outcome best preserves security and remediation?

- **Incorrect: Disable authentication on the port** — This bypasses the admission control.
- **Incorrect: Grant unrestricted access because identity passed** — Identity alone does not satisfy the posture requirement.
- **Incorrect: Change the laptop MAC address** — Changing a hardware identifier does not fix posture.
- **Correct: Assign restricted remediation access until posture passes** — NAC can limit access while permitting required update services.

### n10-rc4-4.3-09 — application

A fixed printer port should accept only its approved MAC address. Which switch feature directly supports this?

- **Incorrect: DNSSEC** — Authenticates DNS data.
- **Incorrect: SAML** — Exchanges identity assertions.
- **Correct: Port security** — Restricts allowed source MAC addresses or their count on supported switch ports.
- **Incorrect: QoS** — Prioritizes traffic.

### n10-rc4-r4-4.3-25 — analysis

An ACL permits all traffic from a management subnet before a later rule denying SSH to a protected router. The platform uses first-match processing. Why is SSH allowed?

- **Incorrect: The deny rule always overrides permits** — That contradicts first-match processing.
- **Correct: The earlier broad permit shadows the later deny** — First matching rule determines the outcome; order and specificity matter.
- **Incorrect: SSH uses UDP by default** — SSH normally uses TCP port 22.
- **Incorrect: The subnet mask automatically blocks SSH** — Address masks select addresses, not service authorization by themselves.

### n10-rc4-4.3-11 — application

Employees must authenticate before ordinary traffic is allowed through an access switch port. Which standard fits?

- **Incorrect: 802.1Q** — Defines VLAN tagging.
- **Correct: 802.1X** — Provides port-based network access authentication using supplicant, authenticator and authentication server roles.
- **Incorrect: 802.3ad** — Historically specifies link aggregation.
- **Incorrect: 802.11h** — Addresses wireless spectrum management.

### n10-rc4-4.3-12 — comprehension

Which statement best describes 802.1X?

- **Incorrect: Allows or denies devices based on MAC addresses but does not provide strong identity proof.** — This describes MAC filtering, rather than 802.1X.
- **Correct: Provides port-based network access authentication using supplicant, authenticator and authentication server roles.** — Provides port-based network access authentication using supplicant, authenticator and authentication server roles.
- **Incorrect: Is the endpoint component requesting 802.1X authentication.** — This describes Supplicant, rather than 802.1X.
- **Incorrect: Restricts web destinations using URL or domain policy, subject to visibility.** — This describes URL filtering, rather than 802.1X.

### n10-rc4-4.3-13 — application

A laptop initiates EAP authentication on a wired access port. Which role does the laptop perform?

- **Incorrect: DNS resolver** — Resolves names.
- **Incorrect: Authenticator** — Controls access at the switch or AP.
- **Incorrect: Authentication server** — Evaluates credentials or certificates.
- **Correct: Supplicant** — Is the endpoint component requesting 802.1X authentication.

### n10-rc4-4.3-14 — comprehension

Which statement best describes Supplicant?

- **Incorrect: Controls network admission and relays authentication exchanges in 802.1X.** — This describes Authenticator, rather than Supplicant.
- **Incorrect: Restricts traffic based on content type, category or inspected payload where visible.** — This describes Content filtering, rather than Supplicant.
- **Incorrect: Replaces cryptographic keys according to policy or after suspected compromise.** — This describes Key rotation, rather than Supplicant.
- **Correct: Is the endpoint component requesting 802.1X authentication.** — Is the endpoint component requesting 802.1X authentication.

### n10-rc4-4.3-15 — application

A switch blocks ordinary client traffic until authentication succeeds. Which role does the switch perform?

- **Incorrect: Authentication server** — Makes authentication decisions.
- **Incorrect: Certificate authority** — Issues certificates.
- **Correct: Authenticator** — Controls network admission and relays authentication exchanges in 802.1X.
- **Incorrect: Supplicant** — Requests access as an endpoint.

### n10-rc4-4.3-16 — comprehension

Which statement best describes Authenticator?

- **Incorrect: Places exposed services in a separately controlled network zone between trust boundaries.** — This describes Screened subnet, rather than Authenticator.
- **Correct: Controls network admission and relays authentication exchanges in 802.1X.** — Controls network admission and relays authentication exchanges in 802.1X.
- **Incorrect: Extensible Authentication Protocol with TLS supports certificate-based mutual authentication.** — This describes EAP-TLS, rather than Authenticator.
- **Incorrect: Marks a certificate as no longer trusted before its normal expiration, subject to validation behavior.** — This describes Certificate revocation, rather than Authenticator.

### n10-rc4-4.3-17 — application

A company wants managed endpoints to authenticate using client certificates rather than shared passwords. Which method fits?

- **Incorrect: Shared PSK** — Uses a shared secret.
- **Incorrect: MAC filtering** — Uses easily copied link addresses.
- **Correct: EAP-TLS** — Extensible Authentication Protocol with TLS supports certificate-based mutual authentication.
- **Incorrect: Open authentication** — Does not provide certificate-based identity.

### n10-rc4-4.3-18 — comprehension

Which statement best describes EAP-TLS?

- **Incorrect: An access control list permits or denies traffic based on configured matching criteria.** — This describes ACL, rather than EAP-TLS.
- **Incorrect: Rejects traffic unless explicitly permitted by policy.** — This describes Default deny, rather than EAP-TLS.
- **Incorrect: Allows or denies devices based on MAC addresses but does not provide strong identity proof.** — This describes MAC filtering, rather than EAP-TLS.
- **Correct: Extensible Authentication Protocol with TLS supports certificate-based mutual authentication.** — Extensible Authentication Protocol with TLS supports certificate-based mutual authentication.

### n10-rc4-4.3-19 — application

A small network admits devices by an address allowlist. Which control is being used?

- **Incorrect: PKI** — Establishes certificate trust.
- **Incorrect: MFA** — Requires distinct authentication factors.
- **Correct: MAC filtering** — Allows or denies devices based on MAC addresses but does not provide strong identity proof.
- **Incorrect: Content filtering** — Examines content categories or payloads.

### n10-rc4-4.3-20 — comprehension

Which statement best describes MAC filtering?

- **Incorrect: Replaces cryptographic keys according to policy or after suspected compromise.** — This describes Key rotation, rather than MAC filtering.
- **Incorrect: Restricts web destinations using URL or domain policy, subject to visibility.** — This describes URL filtering, rather than MAC filtering.
- **Correct: Allows or denies devices based on MAC addresses but does not provide strong identity proof.** — Allows or denies devices based on MAC addresses but does not provide strong identity proof.
- **Incorrect: Separates visitor devices from internal resources with enforced traffic policy.** — This describes Guest isolation, rather than MAC filtering.

### n10-rc4-4.3-21 — application

A shared wireless key was exposed to unauthorized users. Which action directly invalidates that old secret?

- **Incorrect: Change SSID only** — Does not replace the secret.
- **Incorrect: Increase channel width** — Changes radio capacity.
- **Correct: Key rotation** — Replaces cryptographic keys according to policy or after suspected compromise.
- **Incorrect: Disable monitoring** — Reduces visibility.

### n10-rc4-4.3-22 — comprehension

Which statement best describes Key rotation?

- **Correct: Replaces cryptographic keys according to policy or after suspected compromise.** — Replaces cryptographic keys according to policy or after suspected compromise.
- **Incorrect: Secure Shell provides encrypted remote command-line administration.** — This describes SSH, rather than Key rotation.
- **Incorrect: Restricts traffic based on content type, category or inspected payload where visible.** — This describes Content filtering, rather than Key rotation.
- **Incorrect: Marks a certificate as no longer trusted before its normal expiration, subject to validation behavior.** — This describes Certificate revocation, rather than Key rotation.

### n10-rc4-4.3-23 — application

A device private key is compromised. Which PKI action should accompany replacement?

- **Correct: Certificate revocation** — Marks a certificate as no longer trusted before its normal expiration, subject to validation behavior.
- **Incorrect: Change VLAN name** — Does not invalidate certificate trust.
- **Incorrect: Extend certificate validity** — Keeps compromised identity usable longer.
- **Incorrect: Disable time synchronization** — Can impair validation.

### n10-rc4-4.3-24 — comprehension

Which statement best describes Certificate revocation?

- **Incorrect: Provides authenticated and encrypted SNMP management messages when configured appropriately.** — This describes SNMPv3 authPriv, rather than Certificate revocation.
- **Incorrect: An access control list permits or denies traffic based on configured matching criteria.** — This describes ACL, rather than Certificate revocation.
- **Correct: Marks a certificate as no longer trusted before its normal expiration, subject to validation behavior.** — Marks a certificate as no longer trusted before its normal expiration, subject to validation behavior.
- **Incorrect: Places exposed services in a separately controlled network zone between trust boundaries.** — This describes Screened subnet, rather than Certificate revocation.

### n10-rc4-4.3-25 — application

A router must block a specific source subnet from reaching a management subnet. Which feature fits?

- **Correct: ACL** — An access control list permits or denies traffic based on configured matching criteria.
- **Incorrect: NTP** — Synchronizes time.
- **Incorrect: Link aggregation** — Combines links.
- **Incorrect: DHCP reservation** — Assigns a predictable address.

### n10-rc4-4.3-26 — comprehension

Which statement best describes ACL?

- **Incorrect: Restricts web destinations using URL or domain policy, subject to visibility.** — This describes URL filtering, rather than ACL.
- **Incorrect: Separates management traffic and restricts access to authorized sources.** — This describes Management VLAN with ACL, rather than ACL.
- **Correct: An access control list permits or denies traffic based on configured matching criteria.** — An access control list permits or denies traffic based on configured matching criteria.
- **Incorrect: Rejects traffic unless explicitly permitted by policy.** — This describes Default deny, rather than ACL.

### n10-rc4-4.3-27 — application

Employees must be blocked from known prohibited web destinations. Which control fits?

- **Incorrect: Disk encryption** — Protects stored data.
- **Correct: URL filtering** — Restricts web destinations using URL or domain policy, subject to visibility.
- **Incorrect: Port security** — Restricts source MAC admission.
- **Incorrect: STP** — Prevents switching loops.

### n10-rc4-4.3-28 — comprehension

Which statement best describes URL filtering?

- **Incorrect: Protects private keys from unauthorized extraction or use.** — This describes Secure key storage, rather than URL filtering.
- **Correct: Restricts web destinations using URL or domain policy, subject to visibility.** — Restricts web destinations using URL or domain policy, subject to visibility.
- **Incorrect: Restricts traffic based on content type, category or inspected payload where visible.** — This describes Content filtering, rather than URL filtering.
- **Incorrect: Separates visitor devices from internal resources with enforced traffic policy.** — This describes Guest isolation, rather than URL filtering.

### n10-rc4-4.3-29 — application

A gateway must block prohibited file types in inspected web downloads. Which control is most relevant?

- **Incorrect: MAC filtering** — Matches link-layer addresses.
- **Correct: Content filtering** — Restricts traffic based on content type, category or inspected payload where visible.
- **Incorrect: NTP** — Synchronizes clocks.
- **Incorrect: Geofencing** — Uses location conditions.

### n10-rc4-4.3-30 — comprehension

Which statement best describes Content filtering?

- **Incorrect: Places exposed services in a separately controlled network zone between trust boundaries.** — This describes Screened subnet, rather than Content filtering.
- **Incorrect: Secure Shell provides encrypted remote command-line administration.** — This describes SSH, rather than Content filtering.
- **Correct: Restricts traffic based on content type, category or inspected payload where visible.** — Restricts traffic based on content type, category or inspected payload where visible.
- **Incorrect: Enforces permitted flows between networks with different trust levels.** — This describes Firewall zone policy, rather than Content filtering.

### n10-rc4-4.3-31 — application

A public web server must be reachable from the internet without exposing the internal database network directly. Which design fits?

- **Correct: Screened subnet** — Places exposed services in a separately controlled network zone between trust boundaries.
- **Incorrect: Unrestricted routing** — Removes traffic restrictions.
- **Incorrect: Guest SSID alone** — Does not establish the required server security boundary.
- **Incorrect: Flat trusted LAN** — Places public and internal systems together.

### n10-rc4-4.3-32 — comprehension

Which statement best describes Screened subnet?

- **Incorrect: Remediates known software weaknesses through tested and authorized updates.** — This describes Patch management, rather than Screened subnet.
- **Correct: Places exposed services in a separately controlled network zone between trust boundaries.** — Places exposed services in a separately controlled network zone between trust boundaries.
- **Incorrect: Provides authenticated and encrypted SNMP management messages when configured appropriately.** — This describes SNMPv3 authPriv, rather than Screened subnet.
- **Incorrect: Rejects traffic unless explicitly permitted by policy.** — This describes Default deny, rather than Screened subnet.

### n10-rc4-4.3-33 — application

A new management zone should accept only approved administrative flows. Which policy is safest?

- **Incorrect: Allow all guest traffic** — Exposes management services.
- **Incorrect: Default permit** — Allows unspecified traffic.
- **Correct: Default deny** — Rejects traffic unless explicitly permitted by policy.
- **Incorrect: Disable ACLs** — Removes enforcement.

### n10-rc4-4.3-34 — comprehension

Which statement best describes Default deny?

- **Incorrect: Separates visitor devices from internal resources with enforced traffic policy.** — This describes Guest isolation, rather than Default deny.
- **Incorrect: Separates management traffic and restricts access to authorized sources.** — This describes Management VLAN with ACL, rather than Default deny.
- **Incorrect: On common first-match ACL implementations, the first matching rule determines the action.** — This describes Ordered ACL evaluation, rather than Default deny.
- **Correct: Rejects traffic unless explicitly permitted by policy.** — Rejects traffic unless explicitly permitted by policy.

### n10-rc4-4.3-35 — application

Visitors need internet access but must not reach employee workstations. Which design fits?

- **Incorrect: Shared admin credentials** — Increases unauthorized access risk.
- **Correct: Guest isolation** — Separates visitor devices from internal resources with enforced traffic policy.
- **Incorrect: Shared employee VLAN** — Provides direct internal adjacency.
- **Incorrect: Disable firewall** — Removes policy enforcement.

### n10-rc4-4.3-36 — comprehension

Which statement best describes Guest isolation?

- **Incorrect: Reduces unauthorized physical network attachment opportunities.** — This describes Disable unused switch ports, rather than Guest isolation.
- **Correct: Separates visitor devices from internal resources with enforced traffic policy.** — Separates visitor devices from internal resources with enforced traffic policy.
- **Incorrect: Protects private keys from unauthorized extraction or use.** — This describes Secure key storage, rather than Guest isolation.
- **Incorrect: Secure Shell provides encrypted remote command-line administration.** — This describes SSH, rather than Guest isolation.

### n10-rc4-4.3-37 — application

A switch is administered using plaintext Telnet. Which replacement protects management traffic?

- **Correct: SSH** — Secure Shell provides encrypted remote command-line administration.
- **Incorrect: HTTP** — Does not encrypt sessions by default.
- **Incorrect: TFTP** — Does not encrypt transfers by default.
- **Incorrect: SNMPv2c** — Uses community strings without encryption.

### n10-rc4-4.3-38 — comprehension

Which statement best describes SSH?

- **Correct: Secure Shell provides encrypted remote command-line administration.** — Secure Shell provides encrypted remote command-line administration.
- **Incorrect: Enforces permitted flows between networks with different trust levels.** — This describes Firewall zone policy, rather than SSH.
- **Incorrect: Reduces exposed software and listening interfaces.** — This describes Disable unused services, rather than SSH.
- **Incorrect: Provides authenticated and encrypted SNMP management messages when configured appropriately.** — This describes SNMPv3 authPriv, rather than SSH.

### n10-rc4-4.3-39 — application

Monitoring credentials and management data must be protected in transit. Which SNMP mode fits?

- **Incorrect: SNMPv3 noAuthNoPriv** — Provides neither authentication nor privacy.
- **Correct: SNMPv3 authPriv** — Provides authenticated and encrypted SNMP management messages when configured appropriately.
- **Incorrect: SNMPv2c** — Uses unencrypted community-based messages.
- **Incorrect: Telnet** — Provides plaintext remote terminal access.

### n10-rc4-4.3-40 — comprehension

Which statement best describes SNMPv3 authPriv?

- **Incorrect: Removes widely known factory credentials.** — This describes Change default passwords, rather than SNMPv3 authPriv.
- **Correct: Provides authenticated and encrypted SNMP management messages when configured appropriately.** — Provides authenticated and encrypted SNMP management messages when configured appropriately.
- **Incorrect: Separates management traffic and restricts access to authorized sources.** — This describes Management VLAN with ACL, rather than SNMPv3 authPriv.
- **Incorrect: Remediates known software weaknesses through tested and authorized updates.** — This describes Patch management, rather than SNMPv3 authPriv.

### n10-rc4-4.3-41 — application

Only administrative jump hosts should reach switch management addresses. Which design directly enforces this?

- **Incorrect: Public management interface** — Exposes administration to untrusted networks.
- **Incorrect: Management VLAN alone** — Segmentation alone does not enforce routed access restrictions.
- **Incorrect: Shared guest VLAN** — Mixes untrusted clients with management traffic.
- **Correct: Management VLAN with ACL** — Separates management traffic and restricts access to authorized sources.

### n10-rc4-4.3-42 — comprehension

Which statement best describes Management VLAN with ACL?

- **Incorrect: Network access control evaluates identity and potentially device posture before granting network access.** — This describes NAC, rather than Management VLAN with ACL.
- **Incorrect: On common first-match ACL implementations, the first matching rule determines the action.** — This describes Ordered ACL evaluation, rather than Management VLAN with ACL.
- **Incorrect: Protects private keys from unauthorized extraction or use.** — This describes Secure key storage, rather than Management VLAN with ACL.
- **Correct: Separates management traffic and restricts access to authorized sources.** — Separates management traffic and restricts access to authorized sources.

### n10-rc4-4.3-43 — application

A certificate private key must not be readable by ordinary users. Which control is most relevant?

- **Incorrect: Publish private key** — Destroys secrecy.
- **Correct: Secure key storage** — Protects private keys from unauthorized extraction or use.
- **Incorrect: Disable certificate validation** — Weakens peer authentication.
- **Incorrect: Share key via plaintext email** — Exposes the secret.

### n10-rc4-4.3-44 — comprehension

Which statement best describes Secure key storage?

- **Incorrect: Reduces unauthorized physical network attachment opportunities.** — This describes Disable unused switch ports, rather than Secure key storage.
- **Incorrect: Enforces permitted flows between networks with different trust levels.** — This describes Firewall zone policy, rather than Secure key storage.
- **Incorrect: Restricts allowed source MAC addresses or their count on supported switch ports.** — This describes Port security, rather than Secure key storage.
- **Correct: Protects private keys from unauthorized extraction or use.** — Protects private keys from unauthorized extraction or use.

### n10-rc4-4.3-45 — application

An IoT zone needs only access to its approved controller and DNS. Which control limits other routed traffic?

- **Correct: Firewall zone policy** — Enforces permitted flows between networks with different trust levels.
- **Incorrect: VLAN naming** — Labels segments without enforcing flows.
- **Incorrect: SSID broadcast disable** — Does not restrict routed traffic.
- **Incorrect: Larger subnet** — Increases address capacity, not security.

### n10-rc4-4.3-46 — comprehension

Which statement best describes Firewall zone policy?

- **Incorrect: Reduces exposed software and listening interfaces.** — This describes Disable unused services, rather than Firewall zone policy.
- **Incorrect: Provides port-based network access authentication using supplicant, authenticator and authentication server roles.** — This describes 802.1X, rather than Firewall zone policy.
- **Incorrect: Remediates known software weaknesses through tested and authorized updates.** — This describes Patch management, rather than Firewall zone policy.
- **Correct: Enforces permitted flows between networks with different trust levels.** — Enforces permitted flows between networks with different trust levels.

### n10-rc4-4.3-47 — application

A vendor releases a fix for a confirmed appliance vulnerability. Which process reduces exposure while controlling operational risk?

- **Incorrect: Change device label** — Does not fix software.
- **Incorrect: Disable logs** — Reduces detection.
- **Incorrect: Ignore updates** — Leaves the weakness unaddressed.
- **Correct: Patch management** — Remediates known software weaknesses through tested and authorized updates.

### n10-rc4-4.3-48 — comprehension

Which statement best describes Patch management?

- **Incorrect: On common first-match ACL implementations, the first matching rule determines the action.** — This describes Ordered ACL evaluation, rather than Patch management.
- **Incorrect: Is the endpoint component requesting 802.1X authentication.** — This describes Supplicant, rather than Patch management.
- **Correct: Remediates known software weaknesses through tested and authorized updates.** — Remediates known software weaknesses through tested and authorized updates.
- **Incorrect: Removes widely known factory credentials.** — This describes Change default passwords, rather than Patch management.

### n10-rc4-4.3-49 — application

A broad deny rule precedes a specific permit for an approved administrator. Why is the administrator blocked?

- **Incorrect: Port speed negotiation** — Determines link speed.
- **Incorrect: Longest prefix routing** — Selects forwarding routes, not ACL rule order.
- **Incorrect: DNS caching** — Affects name resolution.
- **Correct: Ordered ACL evaluation** — On common first-match ACL implementations, the first matching rule determines the action.

### n10-rc4-4.3-50 — comprehension

Which statement best describes Ordered ACL evaluation?

- **Incorrect: Controls network admission and relays authentication exchanges in 802.1X.** — This describes Authenticator, rather than Ordered ACL evaluation.
- **Incorrect: Reduces unauthorized physical network attachment opportunities.** — This describes Disable unused switch ports, rather than Ordered ACL evaluation.
- **Correct: On common first-match ACL implementations, the first matching rule determines the action.** — On common first-match ACL implementations, the first matching rule determines the action.
- **Incorrect: Network access control evaluates identity and potentially device posture before granting network access.** — This describes NAC, rather than Ordered ACL evaluation.

