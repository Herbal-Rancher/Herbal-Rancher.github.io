# Objective 3.5 — Network Operations
Original study material aligned to N10-009 objectives version 5.0.
## Technical reference
| Concept | Function |
|---|---|
| Site-to-site VPN | Site-to-site virtual private networks connect networks via gateways. |
| Client-to-site VPN | Client-to-site VPNs connect individual endpoints to a remote network. |
| Clientless VPN | Clientless access commonly uses a TLS web portal with limited application access. |
| Split tunnel | Split tunneling routes selected traffic through the tunnel. |
| Full tunnel | Full tunneling sends client traffic through the VPN according to policy. |
| SSH | Secure Shell provides protected remote terminal access. |
| GUI | A graphical user interface provides visual management controls. |
| API | An API enables programmatic interaction with a management service. |
| Console | A local console provides direct management independent of IP reachability. |
| Jump host | A jump host centralizes controlled administrative entry. |
| Out-of-band management | Out-of-band management uses a separate access path. |
| In-band management | In-band management relies on the operational network path. |

## Practice and explanations

### n10-rc4-3.5-01 — application

An administrator needs to connect two office networks through encrypted gateways. Which resource or method best fits?

- **Incorrect: Clientless portal** — Clientless portal does not specifically satisfy the requested task: connect two office networks through encrypted gateways.
- **Correct: Site-to-site VPN** — Site-to-site virtual private networks connect networks via gateways.
- **Incorrect: Console connection** — Console connection does not specifically satisfy the requested task: connect two office networks through encrypted gateways.
- **Incorrect: Client-to-site VPN** — Client-to-site VPNs connect individual endpoints to a remote network. Client-to-site VPN does not specifically satisfy the requested task: connect two office networks through encrypted gateways.

### n10-rc4-3.5-02 — application

An administrator needs to give a remote employee protected access from a laptop to corporate resources. Which resource or method best fits?

- **Incorrect: Site-to-site VPN** — Site-to-site virtual private networks connect networks via gateways. Site-to-site VPN does not specifically satisfy the requested task: give a remote employee protected access from a laptop to corporate resources.
- **Incorrect: Port mirror** — Port mirror does not specifically satisfy the requested task: give a remote employee protected access from a laptop to corporate resources.
- **Incorrect: Serial console** — Serial console does not specifically satisfy the requested task: give a remote employee protected access from a laptop to corporate resources.
- **Correct: Client-to-site VPN** — Client-to-site VPNs connect individual endpoints to a remote network.

### n10-rc4-3.5-03 — application

An administrator needs to provide browser-based access to a supported internal web application without a dedicated VPN client. Which resource or method best fits?

- **Incorrect: Site-to-site VPN** — Site-to-site virtual private networks connect networks via gateways. Site-to-site VPN does not specifically satisfy the requested task: provide browser-based access to a supported internal web application without a dedicated VPN client.
- **Correct: Clientless VPN** — Clientless access commonly uses a TLS web portal with limited application access.
- **Incorrect: Serial console** — Serial console does not specifically satisfy the requested task: provide browser-based access to a supported internal web application without a dedicated VPN client.
- **Incorrect: Full-tunnel client VPN** — Full-tunnel client VPN does not specifically satisfy the requested task: provide browser-based access to a supported internal web application without a dedicated VPN client.

### n10-rc4-3.5-04 — application

An administrator needs to send corporate destinations through the VPN while ordinary internet traffic uses local connectivity. Which resource or method best fits?

- **Incorrect: Full tunnel** — Full tunneling sends client traffic through the VPN according to policy. Full tunnel does not specifically satisfy the requested task: send corporate destinations through the VPN while ordinary internet traffic uses local connectivity.
- **Incorrect: Console** — A local console provides direct management independent of IP reachability. Console does not specifically satisfy the requested task: send corporate destinations through the VPN while ordinary internet traffic uses local connectivity.
- **Correct: Split tunnel** — Split tunneling routes selected traffic through the tunnel.
- **Incorrect: Site-to-site-only VPN** — Site-to-site-only VPN does not specifically satisfy the requested task: send corporate destinations through the VPN while ordinary internet traffic uses local connectivity.

### n10-rc4-3.5-05 — application

An administrator needs to route all ordinary client internet and corporate traffic through the VPN gateway. Which resource or method best fits?

- **Incorrect: Local proxy only** — Local proxy only does not specifically satisfy the requested task: route all ordinary client internet and corporate traffic through the VPN gateway.
- **Incorrect: Clientless portal** — Clientless portal does not specifically satisfy the requested task: route all ordinary client internet and corporate traffic through the VPN gateway.
- **Correct: Full tunnel** — Full tunneling sends client traffic through the VPN according to policy.
- **Incorrect: Split tunnel** — Split tunneling routes selected traffic through the tunnel. Split tunnel does not specifically satisfy the requested task: route all ordinary client internet and corporate traffic through the VPN gateway.

### n10-rc4-3.5-06 — application

An administrator needs to manage a switch using an encrypted command-line session. Which resource or method best fits?

- **Incorrect: Telnet** — Telnet does not specifically satisfy the requested task: manage a switch using an encrypted command-line session.
- **Correct: SSH** — Secure Shell provides protected remote terminal access.
- **Incorrect: HTTP** — HTTP does not specifically satisfy the requested task: manage a switch using an encrypted command-line session.
- **Incorrect: SNMP trap** — A trap is an asynchronous notification from an SNMP agent. SNMP trap does not specifically satisfy the requested task: manage a switch using an encrypted command-line session.

### n10-rc4-3.5-07 — application

An administrator needs to configure a device through its supported graphical management interface. Which resource or method best fits?

- **Correct: GUI** — A graphical user interface provides visual management controls.
- **Incorrect: Flow export** — Flow export does not specifically satisfy the requested task: configure a device through its supported graphical management interface.
- **Incorrect: Serial CLI** — Serial CLI does not specifically satisfy the requested task: configure a device through its supported graphical management interface.
- **Incorrect: SNMP trap** — A trap is an asynchronous notification from an SNMP agent. SNMP trap does not specifically satisfy the requested task: configure a device through its supported graphical management interface.

### n10-rc4-3.5-08 — application

An administrator needs to automate configuration changes using documented structured requests. Which resource or method best fits?

- **Incorrect: Console-only workflow** — Console-only workflow does not specifically satisfy the requested task: automate configuration changes using documented structured requests.
- **Incorrect: GUI-only workflow** — GUI-only workflow does not specifically satisfy the requested task: automate configuration changes using documented structured requests.
- **Correct: API** — An API enables programmatic interaction with a management service.
- **Incorrect: Port mirror** — Port mirror does not specifically satisfy the requested task: automate configuration changes using documented structured requests.

### n10-rc4-3.5-09 — application

An administrator needs to configure a new switch before it has a reachable management IP address. Which resource or method best fits?

- **Incorrect: HTTPS GUI over LAN** — HTTPS GUI over LAN does not specifically satisfy the requested task: configure a new switch before it has a reachable management IP address.
- **Incorrect: SSH over production LAN** — SSH over production LAN does not specifically satisfy the requested task: configure a new switch before it has a reachable management IP address.
- **Correct: Console** — A local console provides direct management independent of IP reachability.
- **Incorrect: SNMP polling** — Simple Network Management Protocol polling retrieves managed object values periodically. SNMP polling does not specifically satisfy the requested task: configure a new switch before it has a reachable management IP address.

### n10-rc4-3.5-10 — application

An administrator needs to require administrators to connect through a hardened intermediary before accessing management systems. Which resource or method best fits?

- **Incorrect: Port mirror** — Port mirror does not specifically satisfy the requested task: require administrators to connect through a hardened intermediary before accessing management systems.
- **Incorrect: DHCP relay** — A relay forwards DHCP messages between client networks and servers. DHCP relay does not specifically satisfy the requested task: require administrators to connect through a hardened intermediary before accessing management systems.
- **Incorrect: DNS forwarder** — DNS forwarder does not specifically satisfy the requested task: require administrators to connect through a hardened intermediary before accessing management systems.
- **Correct: Jump host** — A jump host centralizes controlled administrative entry.

### n10-rc4-3.5-11 — application

An administrator needs to reach a router through an independent management network when production routing fails. Which resource or method best fits?

- **Correct: Out-of-band management** — Out-of-band management uses a separate access path.
- **Incorrect: Production VPN only** — Production VPN only does not specifically satisfy the requested task: reach a router through an independent management network when production routing fails.
- **Incorrect: In-band management** — In-band management relies on the operational network path. In-band management does not specifically satisfy the requested task: reach a router through an independent management network when production routing fails.
- **Incorrect: Production SSH only** — Production SSH only does not specifically satisfy the requested task: reach a router through an independent management network when production routing fails.

### n10-rc4-3.5-12 — application

An administrator needs to manage a switch through the same operational network that carries production traffic. Which resource or method best fits?

- **Incorrect: Independent cellular console** — Independent cellular console does not specifically satisfy the requested task: manage a switch through the same operational network that carries production traffic.
- **Incorrect: Out-of-band management** — Out-of-band management uses a separate access path. Out-of-band management does not specifically satisfy the requested task: manage a switch through the same operational network that carries production traffic.
- **Correct: In-band management** — In-band management relies on the operational network path.
- **Incorrect: Local serial console** — Local serial console does not specifically satisfy the requested task: manage a switch through the same operational network that carries production traffic.

### n10-rc4-r3-3.5-11 — application

A remote administrator loses SSH access after an incorrect routing change. The device is powered on and a separately connected console server remains reachable. Which method restores management access?

- **Correct: Out-of-band console access** — The independent console path bypasses the failed production routing path.
- **Incorrect: A new DNS alias for the device** — A new name does not repair reachability.
- **Incorrect: In-band SSH to the same address** — The existing in-band path is unavailable.
- **Incorrect: Clientless web VPN through the failed route** — The failed route still prevents reaching the device.

### n10-rc4-3.5-14 — comprehension

Which operational task is the best match for Client-to-site VPN?

- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.
- **Incorrect: Send corporate destinations through the VPN while ordinary internet traffic uses local connectivity** — This task is better matched to Split tunnel. Split tunneling routes selected traffic through the tunnel.
- **Incorrect: Provide browser-based access to a supported internal web application without a dedicated VPN client** — This task is better matched to Clientless VPN. Clientless access commonly uses a TLS web portal with limited application access.
- **Correct: Give a remote employee protected access from a laptop to corporate resources** — Client-to-site VPNs connect individual endpoints to a remote network.

### n10-rc4-3.5-15 — comprehension

Which operational task is the best match for Clientless VPN?

- **Correct: Provide browser-based access to a supported internal web application without a dedicated VPN client** — Clientless access commonly uses a TLS web portal with limited application access.
- **Incorrect: Give a remote employee protected access from a laptop to corporate resources** — This task is better matched to Client-to-site VPN. Client-to-site VPNs connect individual endpoints to a remote network.
- **Incorrect: Send corporate destinations through the VPN while ordinary internet traffic uses local connectivity** — This task is better matched to Split tunnel. Split tunneling routes selected traffic through the tunnel.
- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.

### n10-rc4-3.5-16 — comprehension

Which operational task is the best match for Split tunnel?

- **Incorrect: Configure a new switch before it has a reachable management IP address** — This task is better matched to Console. A local console provides direct management independent of IP reachability.
- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.
- **Incorrect: Route all ordinary client internet and corporate traffic through the VPN gateway** — This task is better matched to Full tunnel. Full tunneling sends client traffic through the VPN according to policy.
- **Correct: Send corporate destinations through the VPN while ordinary internet traffic uses local connectivity** — Split tunneling routes selected traffic through the tunnel.

### n10-rc4-3.5-17 — comprehension

Which operational task is the best match for Full tunnel?

- **Incorrect: Give a remote employee protected access from a laptop to corporate resources** — This task is better matched to Client-to-site VPN. Client-to-site VPNs connect individual endpoints to a remote network.
- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.
- **Incorrect: Send corporate destinations through the VPN while ordinary internet traffic uses local connectivity** — This task is better matched to Split tunnel. Split tunneling routes selected traffic through the tunnel.
- **Correct: Route all ordinary client internet and corporate traffic through the VPN gateway** — Full tunneling sends client traffic through the VPN according to policy.

### n10-rc4-3.5-18 — comprehension

Which operational task is the best match for SSH?

- **Incorrect: Give a remote employee protected access from a laptop to corporate resources** — This task is better matched to Client-to-site VPN. Client-to-site VPNs connect individual endpoints to a remote network.
- **Correct: Manage a switch using an encrypted command-line session** — Secure Shell provides protected remote terminal access.
- **Incorrect: Provide browser-based access to a supported internal web application without a dedicated VPN client** — This task is better matched to Clientless VPN. Clientless access commonly uses a TLS web portal with limited application access.
- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.

### n10-rc4-3.5-19 — comprehension

Which operational task is the best match for GUI?

- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.
- **Incorrect: Give a remote employee protected access from a laptop to corporate resources** — This task is better matched to Client-to-site VPN. Client-to-site VPNs connect individual endpoints to a remote network.
- **Incorrect: Provide browser-based access to a supported internal web application without a dedicated VPN client** — This task is better matched to Clientless VPN. Clientless access commonly uses a TLS web portal with limited application access.
- **Correct: Configure a device through its supported graphical management interface** — A graphical user interface provides visual management controls.

### n10-rc4-3.5-20 — comprehension

Which operational task is the best match for API?

- **Incorrect: Provide browser-based access to a supported internal web application without a dedicated VPN client** — This task is better matched to Clientless VPN. Clientless access commonly uses a TLS web portal with limited application access.
- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.
- **Incorrect: Give a remote employee protected access from a laptop to corporate resources** — This task is better matched to Client-to-site VPN. Client-to-site VPNs connect individual endpoints to a remote network.
- **Correct: Automate configuration changes using documented structured requests** — An API enables programmatic interaction with a management service.

### n10-rc4-3.5-21 — comprehension

Which operational task is the best match for Console?

- **Correct: Configure a new switch before it has a reachable management IP address** — A local console provides direct management independent of IP reachability.
- **Incorrect: Give a remote employee protected access from a laptop to corporate resources** — This task is better matched to Client-to-site VPN. Client-to-site VPNs connect individual endpoints to a remote network.
- **Incorrect: Provide browser-based access to a supported internal web application without a dedicated VPN client** — This task is better matched to Clientless VPN. Clientless access commonly uses a TLS web portal with limited application access.
- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.

### n10-rc4-3.5-22 — comprehension

Which operational task is the best match for Jump host?

- **Incorrect: Give a remote employee protected access from a laptop to corporate resources** — This task is better matched to Client-to-site VPN. Client-to-site VPNs connect individual endpoints to a remote network.
- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.
- **Correct: Require administrators to connect through a hardened intermediary before accessing management systems** — A jump host centralizes controlled administrative entry.
- **Incorrect: Provide browser-based access to a supported internal web application without a dedicated VPN client** — This task is better matched to Clientless VPN. Clientless access commonly uses a TLS web portal with limited application access.

### n10-rc4-3.5-23 — comprehension

Which operational task is the best match for Out-of-band management?

- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.
- **Incorrect: Give a remote employee protected access from a laptop to corporate resources** — This task is better matched to Client-to-site VPN. Client-to-site VPNs connect individual endpoints to a remote network.
- **Correct: Reach a router through an independent management network when production routing fails** — Out-of-band management uses a separate access path.
- **Incorrect: Manage a switch through the same operational network that carries production traffic** — This task is better matched to In-band management. In-band management relies on the operational network path.

### n10-rc4-3.5-24 — comprehension

Which operational task is the best match for In-band management?

- **Incorrect: Connect two office networks through encrypted gateways** — This task is better matched to Site-to-site VPN. Site-to-site virtual private networks connect networks via gateways.
- **Incorrect: Give a remote employee protected access from a laptop to corporate resources** — This task is better matched to Client-to-site VPN. Client-to-site VPNs connect individual endpoints to a remote network.
- **Correct: Manage a switch through the same operational network that carries production traffic** — In-band management relies on the operational network path.
- **Incorrect: Reach a router through an independent management network when production routing fails** — This task is better matched to Out-of-band management. Out-of-band management uses a separate access path.

### n10-rc4-3.5-25 — analysis

A remote administrator can reach a jump host but cannot SSH from it to a switch. Which path should be checked next?

- **Incorrect: Internet DNS only** — The evidence does not isolate DNS.
- **Correct: Jump host to switch management path** — The first leg works; the second leg needs investigation.
- **Incorrect: Switch user VLAN DHCP only** — No client addressing failure is shown.
- **Incorrect: Employee to VPN gateway only** — The jump host is already reachable.

### n10-rc4-3.5-26 — analysis

A full-tunnel VPN is connected and all internet traffic now exits at headquarters. What explains this?

- **Incorrect: Split tunneling excludes corporate traffic** — That is not the described routing policy.
- **Incorrect: DNSSEC redirects packets** — DNSSEC validates DNS data, not routes.
- **Correct: Default traffic is routed through the VPN** — Full tunneling carries ordinary internet traffic through the gateway.
- **Incorrect: A serial console carries internet traffic** — Console access is not a routed VPN.

### n10-rc4-3.5-27 — analysis

An administrator needs access during a production switch outage. Which design best preserves remote management?

- **Incorrect: HTTPS through the failed switch** — It depends on the failed path.
- **Correct: Independent cellular console server** — A separate management path can remain reachable during the production outage.
- **Incorrect: A second VLAN on the failed switch** — Logical separation does not remove the hardware dependency.
- **Incorrect: SSH through the failed switch** — It depends on the failed path.

### n10-rc4-3.5-28 — analysis

A remote worker must access one internal browser application but must not receive general network routes. Which approach fits?

- **Incorrect: Site-to-site VPN** — It connects networks rather than exposing one application.
- **Incorrect: Full-tunnel VPN** — It provides broader network connectivity unless separately restricted.
- **Incorrect: Serial console** — It provides device administration, not web application access.
- **Correct: Restricted clientless application portal** — The portal can expose only the authorized application.

### n10-rc4-3.5-29 — analysis

A company wants central inspection of remote workers' internet traffic. Which VPN routing policy fits?

- **Incorrect: Split tunnel with local internet breakout** — Internet traffic bypasses central inspection.
- **Correct: Full tunnel** — Internet traffic traverses the central gateway for inspection.
- **Incorrect: Site-to-site between offices only** — It does not establish remote worker routing.
- **Incorrect: Clientless access to one app** — It does not route all internet traffic.

### n10-rc4-3.5-30 — analysis

An automation script receives HTTP 401 from a management API. What should be checked first?

- **Incorrect: VPN MTU alone** — The response specifically indicates authentication failure.
- **Incorrect: SNMP trap destination** — It is unrelated to API authentication.
- **Incorrect: Physical cable length** — An HTTP response establishes application reachability.
- **Correct: API authentication credentials or token** — 401 indicates missing or invalid authentication.

### n10-rc4-3.5-31 — analysis

A management API returns HTTP 403 for a valid authenticated account lacking write permission. What is the issue?

- **Correct: Authorization** — The identity is authenticated but the operation is forbidden.
- **Incorrect: DHCP lease expiration** — No address failure is indicated.
- **Incorrect: DNS resolution** — The API has responded.
- **Incorrect: Encryption negotiation** — The request reached the application.

### n10-rc4-3.5-32 — analysis

An SSH client warns that a known switch host key changed unexpectedly. What is the best next action?

- **Incorrect: Switch to Telnet** — Telnet lacks SSH protection.
- **Incorrect: Accept automatically** — This bypasses identity verification.
- **Incorrect: Disable host-key checking** — This removes a security control.
- **Correct: Verify the new host key through a trusted channel** — Unexpected changes may indicate replacement or impersonation; verify before trusting.

### n10-rc4-3.5-33 — analysis

A branch VPN is established but remote hosts cannot reach headquarters because both sites use the same subnet. What must be addressed?

- **Correct: Overlapping addressing and routing** — Identical prefixes make destination selection ambiguous without translation or redesign.
- **Incorrect: Console baud rate** — This is unrelated to routed connectivity.
- **Incorrect: SSH cipher selection** — The VPN is already established.
- **Incorrect: DNSSEC signing** — Signing does not resolve overlapping prefixes.

### n10-rc4-3.5-34 — analysis

A switch has no IP configuration and an administrator is physically present. Which connection can configure its management address?

- **Incorrect: HTTPS to its management IP** — No management address exists.
- **Incorrect: SNMP over the management network** — IP connectivity is not established.
- **Incorrect: SSH to its management IP** — No management address exists.
- **Correct: Local serial console** — Console access does not require an existing IP address.

### n10-rc4-3.5-35 — analysis

A split-tunnel VPN client can reach the internet but not a newly added corporate subnet. Which configuration should be examined?

- **Incorrect: Local browser cache only** — The issue concerns reachability to a subnet.
- **Correct: VPN included routes and access policy** — The new prefix may not be included or authorized.
- **Incorrect: Console speed** — It does not control VPN routing.
- **Incorrect: Wireless SSID name only** — Internet connectivity already works.

