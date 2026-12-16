# Objective 2.3 — Wireless technologies
Independent practice material aligned to N10-009 objectives version 5.0.
## Technical reference

- 2.4 GHz: conventional US 20 MHz plan 1, 6, 11. 5 GHz offers additional channels; 6 GHz requires compatible clients. Wider channels trade reuse for potential per-link throughput.
- Dynamic Frequency Selection (DFS) and Transmit Power Control (TPC) address regulatory requirements under 802.11h.
- SSID is the network name; BSSID identifies a basic service set; ESSID is the shared extended network name.
- Infrastructure uses APs; ad hoc is direct peer communication; mesh relays traffic; point-to-point connects endpoints.
- WPA2 Personal uses PSK; WPA3 Personal uses SAE. Enterprise uses 802.1X/EAP with a backend such as RADIUS. Guest portals do not replace segmentation.
- Omnidirectional antennas cover surrounding areas; directional antennas focus energy. Autonomous APs manage locally; lightweight APs use centralized management.

[Interactive implementation lab](implementation-lab.html)

## Question review

### Three nearby US 2.4 GHz APs need distinct 20 MHz channels. Which plan is best?
Difficulty: application
- **Incorrect: 6,7,8** — Adjacent channels overlap.
- **Incorrect: 1,2,3** — Adjacent channels overlap.
- **Incorrect: 3,6,9** — Three-channel spacing overlaps.
- **Correct: 1,6,11** — Conventional nonoverlapping plan.

### A dense office uses 80 MHz channels and suffers contention. Which change increases channel reuse?
Difficulty: analysis
- **Incorrect: Use 160 MHz channels** — Wider channels consume more spectrum.
- **Incorrect: Use one common channel** — A shared channel increases contention.
- **Correct: Use 20 MHz channels** — Narrower channels allow more independent allocations.
- **Incorrect: Increase all AP power** — Power does not create channels.

### A 5 GHz AP detects protected radar on its DFS channel. What should it do?
Difficulty: application
- **Incorrect: Bond another channel to it** — Bonding does not remove the affected frequency.
- **Correct: Vacate the affected channel** — DFS requires avoidance of protected radar.
- **Incorrect: Disable encryption** — Encryption is unrelated to radar.
- **Incorrect: Increase power** — Power increases interference risk.

### Which mechanism manages transmit power under 802.11h?
Difficulty: knowledge
- **Correct: TPC** — Transmit Power Control manages radio power.
- **Incorrect: DFS** — DFS handles radar avoidance.
- **Incorrect: EAP** — EAP is an authentication framework.
- **Incorrect: SAE** — SAE authenticates personal Wi-Fi.

### A legacy sensor supports only 2.4 GHz. Which band must be available?
Difficulty: application
- **Incorrect: 5 and 6 GHz only** — Neither band supports this sensor.
- **Correct: 2.4 GHz** — The sensor requires its supported band.
- **Incorrect: 6 GHz** — The sensor cannot use 6 GHz.
- **Incorrect: 5 GHz** — The sensor cannot use 5 GHz.

### Which Wi-Fi 6 extension introduced operation in 6 GHz?
Difficulty: comprehension
- **Correct: Wi-Fi 6E** — 6E extends Wi-Fi 6 into 6 GHz.
- **Incorrect: Wi-Fi 4** — Wi-Fi 4 uses 2.4 or 5 GHz.
- **Incorrect: Wi-Fi 6 on 2.4 GHz** — 2.4 GHz operation is not 6 GHz.
- **Incorrect: Wi-Fi 5** — Wi-Fi 5 uses 5 GHz.

### A dual-band client remains on crowded 2.4 GHz. Which AP feature can encourage 5 GHz association?
Difficulty: application
- **Incorrect: Captive portal** — A portal controls guest access.
- **Incorrect: SSID hiding** — Hiding a name does not steer bands.
- **Correct: Band steering** — Band steering encourages a preferred band.
- **Incorrect: DFS** — DFS avoids radar.

### Which identifier distinguishes two basic service sets advertising the same name?
Difficulty: comprehension
- **Incorrect: DNS suffix** — DNS suffix concerns name resolution.
- **Incorrect: ESSID** — ESSID identifies the extended network name.
- **Correct: BSSID** — BSSID identifies the individual BSS.
- **Incorrect: SSID** — SSID is the network name.

### A campus wants one wireless network name across multiple APs connected by a distribution system. What should be shared?
Difficulty: application
- **Incorrect: Radio MAC address** — Radio MAC addresses should not be duplicated.
- **Incorrect: BSSID** — Individual BSSIDs distinguish cells.
- **Correct: SSID** — A shared SSID supports the extended service set.
- **Incorrect: Management IP address** — Management IP addresses must remain unique.

### A roaming client reports a new BSSID but the same SSID and retains its IP on the same VLAN. What is the likely event?
Difficulty: analysis
- **Correct: Roaming between APs** — The association changed within the same network.
- **Incorrect: Changing to a different SSID** — The SSID did not change.
- **Incorrect: DHCP scope exhaustion** — Exhaustion does not explain association change.
- **Incorrect: DNS zone transfer** — DNS transfer does not change BSSID.

### Two warehouses need a focused wireless bridge with clear line of sight. Which design fits?
Difficulty: application
- **Incorrect: Ad hoc laptop group** — Ad hoc is not the intended fixed bridge.
- **Incorrect: Omnidirectional guest hotspot** — A hotspot covers surrounding clients.
- **Incorrect: Single indoor ceiling AP** — An indoor AP is not a designed interbuilding link.
- **Correct: Point-to-point directional link** — Directional bridge concentrates energy between sites.

### Which topology allows wireless nodes to relay traffic across interconnected paths?
Difficulty: comprehension
- **Incorrect: Ad hoc without relaying** — Direct ad hoc communication alone does not imply mesh relay.
- **Incorrect: Point-to-point** — Point-to-point connects two endpoints.
- **Correct: Mesh** — Mesh supports multihop relay.
- **Incorrect: Single AP infrastructure** — A single AP does not provide mesh paths.

### Two laptops need direct wireless communication without an AP using a supported legacy peer network mode. Which mode fits?
Difficulty: application
- **Incorrect: Infrastructure** — Infrastructure uses an AP.
- **Incorrect: Extended service set** — An ESS uses interconnected BSSs.
- **Incorrect: Controller-based** — Controller-based operation manages APs.
- **Correct: Ad hoc** — Ad hoc supports direct peer communication.

### What does SAE stand for in WPA3-Personal?
Difficulty: knowledge
- **Incorrect: Secure Access Encryption** — This is not the SAE expansion.
- **Incorrect: Service Association Extension** — This is not the defined protocol name.
- **Incorrect: Shared Authentication Exchange** — This is not the defined protocol name.
- **Correct: Simultaneous Authentication of Equals** — SAE is the password-authenticated key exchange used in WPA3-Personal.

### A small office wants stronger password-based Wi-Fi authentication and all clients support WPA3. Which mode fits?
Difficulty: application
- **Incorrect: Open Wi-Fi** — Open Wi-Fi lacks the requested password authentication.
- **Correct: WPA3-Personal** — SAE improves resistance to offline password guessing.
- **Incorrect: WPA2-Personal** — WPA2 PSK is more exposed to offline guessing.
- **Incorrect: WPA2-Enterprise without an authentication server** — Enterprise requires an authentication infrastructure.

### Employees need individual revocable wireless credentials. Which architecture fits?
Difficulty: application
- **Incorrect: Hidden SSID** — SSID hiding is not identity authentication.
- **Correct: WPA3-Enterprise with 802.1X and RADIUS** — Enterprise supports centralized individual identities.
- **Incorrect: WPA3-Personal shared password** — Personal mode uses shared password authentication.
- **Incorrect: WPA2-Personal shared password** — A shared PSK cannot independently revoke identities.

### An enterprise client rejects the authentication server certificate. What should the technician verify first?
Difficulty: analysis
- **Incorrect: Change channel width** — Channel width does not establish certificate trust.
- **Incorrect: Replace the SSID with the BSSID** — BSSID is not a certificate trust remedy.
- **Incorrect: Disable certificate validation** — Disabling validation undermines security.
- **Correct: Trusted CA and expected server identity** — Validate trust and identity to prevent impersonation.

### In 802.1X, what role does the wireless client perform?
Difficulty: comprehension
- **Incorrect: Authentication server** — RADIUS provides backend authentication.
- **Correct: Supplicant** — The supplicant requests authentication.
- **Incorrect: DHCP relay** — A relay forwards DHCP messages.
- **Incorrect: Authenticator** — The AP typically acts as authenticator.

### Guests need internet access but must not reach internal servers. Which design fits?
Difficulty: application
- **Incorrect: Stronger corporate password only** — Password strength does not segment guests.
- **Correct: Separate guest VLAN and firewall policy** — Segmentation and policy enforce isolation.
- **Incorrect: Different SSID on unrestricted corporate VLAN** — SSID naming alone does not isolate traffic.
- **Incorrect: Hidden corporate SSID** — Hiding does not enforce access restrictions.

### What is the main purpose of a captive portal?
Difficulty: comprehension
- **Incorrect: Replace VLAN segmentation** — A portal alone does not enforce all segmentation.
- **Incorrect: Encrypt every wireless frame** — Link encryption is a separate mechanism.
- **Correct: Present an access or acceptance workflow** — A portal presents login or terms before permitted access.
- **Incorrect: Select nonoverlapping channels** — Channel planning is independent.

### A central lobby needs broad horizontal coverage around its AP. Which antenna fits?
Difficulty: application
- **Incorrect: Highly focused Yagi** — A Yagi focuses coverage.
- **Incorrect: Narrow directional dish** — A dish concentrates energy in one direction.
- **Incorrect: Point-to-point panel** — A bridge panel targets a sector or endpoint.
- **Correct: Omnidirectional** — Omnidirectional coverage suits surrounding clients.

### A directional bridge has poor signal after its mount shifts. What should be checked first?
Difficulty: analysis
- **Incorrect: SSID length** — Name length does not affect antenna alignment.
- **Correct: Antenna alignment** — Alignment directly affects the focused radio path.
- **Incorrect: DHCP lease time** — Lease time does not affect RF signal.
- **Incorrect: RADIUS accounting interval** — Accounting is unrelated to RF strength.

### An enterprise needs consistent settings across 100 APs. Which architecture best fits?
Difficulty: application
- **Incorrect: Independently configured autonomous APs** — Independent configuration increases management effort.
- **Incorrect: Standalone point-to-point bridges** — Bridges do not provide centralized WLAN management.
- **Incorrect: Ad hoc clients** — Ad hoc clients do not manage enterprise APs.
- **Correct: Lightweight APs with centralized controller** — Central management simplifies consistent policy.

### What distinguishes an autonomous AP?
Difficulty: comprehension
- **Correct: Local independent configuration** — Autonomous APs manage their own settings.
- **Incorrect: No wireless radio** — An AP requires wireless capability.
- **Incorrect: Only point-to-point operation** — Autonomous APs can serve infrastructure clients.
- **Incorrect: Mandatory external controller for configuration** — Controller-managed APs are the contrasting architecture.

### Two nearby APs share channel 6 and clients experience high airtime utilization. What is the primary issue?
Difficulty: analysis
- **Correct: Co-channel contention** — Same-channel devices contend for airtime.
- **Incorrect: DNS recursion** — DNS does not explain RF airtime contention.
- **Incorrect: Adjacent-channel overlap from different channels** — Adjacent-channel overlap involves different overlapping channels.
- **Incorrect: IP address duplication** — Duplicate IPs do not explain channel utilization.

### A 2.4 GHz deployment uses channels 1 and 3 on nearby APs. What is the best change if channel 6 is clear?
Difficulty: application
- **Incorrect: Increase both widths to 40 MHz** — Wider channels increase occupied spectrum.
- **Correct: Move channel 3 to 6** — Channels 1 and 6 provide conventional separation.
- **Incorrect: Move channel 3 to 2** — Channel 2 overlaps channel 1.
- **Incorrect: Set both to channel 1** — Same-channel reuse introduces contention.

### A 6 GHz-only SSID is invisible to a Wi-Fi 5 laptop. What explains this?
Difficulty: analysis
- **Incorrect: Incorrect DHCP gateway** — DHCP occurs after association.
- **Correct: Unsupported frequency band** — Wi-Fi 5 clients lack 6 GHz support.
- **Incorrect: Incorrect VLAN native setting** — Native VLAN does not determine radio compatibility.
- **Incorrect: Expired DNS cache** — DNS is not used to discover radio beacons.

### A building has weak 5 GHz coverage behind thick walls. Which action directly addresses coverage?
Difficulty: application
- **Correct: Survey and reposition or add APs** — A survey identifies coverage gaps and placement remedies.
- **Incorrect: Change DNS resolver** — DNS does not improve signal.
- **Incorrect: Increase DHCP scope** — DHCP capacity does not improve RF.
- **Incorrect: Increase channel width alone** — Wider channels alone do not solve attenuation.

### A client has strong RSSI but low throughput and high channel utilization. What should be investigated?
Difficulty: analysis
- **Correct: Airtime contention and interference** — Strong signal does not guarantee available airtime.
- **Incorrect: Only transmit power** — More power may worsen contention.
- **Incorrect: Only DHCP lease duration** — Lease duration does not explain busy airtime.
- **Incorrect: Only SSID spelling** — The client is already associated.

### Which protocol is the common backend for enterprise Wi-Fi authentication?
Difficulty: knowledge
- **Incorrect: DHCP** — DHCP assigns addressing.
- **Incorrect: NTP** — NTP synchronizes clocks.
- **Incorrect: DNS** — DNS resolves names.
- **Correct: RADIUS** — RADIUS supports centralized authentication.

### A guest portal is displayed but the guest can reach corporate hosts before accepting terms. Which control needs review?
Difficulty: application
- **Incorrect: Channel width** — Channel width affects spectrum use.
- **Incorrect: Beacon interval** — Beacon timing does not enforce segmentation.
- **Correct: Guest firewall and VLAN isolation** — Network policy must enforce guest restrictions.
- **Incorrect: Antenna polarization** — Polarization affects radio links.

### A controller outage occurs while lightweight APs continue serving existing clients. What conclusion is justified?
Difficulty: analysis
- **Incorrect: All lightweight APs must always stop forwarding** — Some implementations retain local forwarding.
- **Correct: Behavior depends on local forwarding and controller design** — Controller dependence varies by architecture.
- **Incorrect: The APs are necessarily autonomous** — Continued service does not prove autonomous configuration.
- **Incorrect: WPA3 has been disabled** — Forwarding does not establish encryption state.

### An administrator imports APs from another regulatory region. What should be verified before enabling radios?
Difficulty: application
- **Incorrect: Only rack height** — Rack height is unrelated to channel legality.
- **Correct: Local permitted channels and power limits** — Regional rules govern permitted RF operation.
- **Incorrect: Only SSID capitalization** — Naming does not establish regulatory compliance.
- **Incorrect: Only DHCP options** — DHCP does not govern RF limits.

### Why can narrower channels improve dense WLAN capacity?
Difficulty: comprehension
- **Incorrect: More IP addresses automatically** — Address capacity is independent.
- **Incorrect: Higher transmit power automatically** — Width does not automatically increase power.
- **Correct: More independent channel allocations** — Narrower allocations enable reuse planning.
- **Incorrect: Elimination of all interference** — Interference can still occur.

### A user can see the enterprise SSID but authentication times out for every client on one AP. Which dependency should be checked?
Difficulty: analysis
- **Incorrect: Antenna beamwidth only** — SSID visibility indicates radio discovery works.
- **Incorrect: Guest portal branding** — Branding does not establish enterprise authentication.
- **Incorrect: Client DNS cache only** — DNS cache alone is not evidence of authentication failure.
- **Correct: AP reachability to RADIUS and authentication logs** — Backend reachability and logs can explain shared authentication failure.

### A warehouse needs wireless coverage beyond a wired uplink using supported relay nodes. Which architecture fits?
Difficulty: application
- **Correct: Mesh** — Mesh nodes can relay traffic toward an uplink.
- **Incorrect: Ad hoc without forwarding** — Direct peer mode alone does not provide relay.
- **Incorrect: Single isolated AP** — An isolated AP lacks an uplink path.
- **Incorrect: One directional antenna without a peer** — A bridge needs a peer endpoint.

### A site survey shows a microwave causes intermittent 2.4 GHz interference. Compatible clients need an alternative. What is appropriate?
Difficulty: analysis
- **Correct: Evaluate a permitted 5 GHz channel** — Moving bands can avoid this interference source.
- **Incorrect: Shorten DHCP leases** — Leases do not affect RF interference.
- **Incorrect: Increase 2.4 GHz width** — Wider 2.4 GHz use may worsen exposure.
- **Incorrect: Disable WPA encryption** — Encryption is unrelated.

### What is a principal benefit of WPA3-Personal SAE over WPA2 PSK?
Difficulty: comprehension
- **Incorrect: Automatic VLAN segmentation** — Segmentation is separate.
- **Correct: Improved resistance to offline password guessing** — SAE resists passive offline dictionary attacks.
- **Incorrect: Increased radio transmit power** — Authentication does not increase RF power.
- **Incorrect: Guaranteed immunity to all attacks** — No protocol guarantees immunity.

### A technician needs to identify which AP radio a client actually joined. Which value should be inspected?
Difficulty: application
- **Correct: BSSID** — BSSID identifies the associated basic service set.
- **Incorrect: SSID alone** — Several APs may share the SSID.
- **Incorrect: DNS server** — DNS identifies a resolver.
- **Incorrect: Default gateway** — Gateway identifies a routing endpoint.

### An AP advertises staff and guest SSIDs on the same radio. Which statement is accurate?
Difficulty: analysis
- **Incorrect: Each SSID requires a separate physical AP** — Multiple SSIDs are commonly supported.
- **Incorrect: Each SSID must use a different frequency band** — Multiple SSIDs can use the same radio channel.
- **Correct: Multiple BSSIDs can share one physical radio** — Virtual BSSs can coexist on a radio.
- **Incorrect: Both SSIDs must share unrestricted access** — VLAN and policy can separate access.

### A client supports WPA2 only and cannot join a WPA3-only network. What is the secure planning response?
Difficulty: application
- **Incorrect: Force the client to use SAE without support** — Unsupported SAE cannot be forced.
- **Incorrect: Change DNS settings** — DNS does not resolve authentication compatibility.
- **Incorrect: Disable all encryption** — Open access removes protection.
- **Correct: Upgrade the client or provide a controlled compatible network** — Compatibility requires supported authentication with appropriate isolation.

### A directional antenna is replaced with an omnidirectional model at the same conducted power. What should be reassessed?
Difficulty: analysis
- **Incorrect: DNS TTL** — DNS caching is independent.
- **Incorrect: VLAN numbering** — VLAN IDs are independent.
- **Correct: Coverage pattern and effective radiated power** — Antenna gain and pattern affect coverage and regulatory EIRP.
- **Incorrect: DHCP scope size** — Address pool size is independent.

### Which term describes the wireless network name?
Difficulty: knowledge
- **Incorrect: BSSID** — BSSID identifies a particular BSS.
- **Incorrect: DFS** — DFS concerns radar avoidance.
- **Incorrect: RSSI** — RSSI indicates received signal strength.
- **Correct: SSID** — SSID is the service set identifier.

### A wireless bridge must span two buildings but a new obstruction blocks the path. What should be evaluated?
Difficulty: application
- **Incorrect: RADIUS password complexity** — Authentication does not remove obstruction.
- **Incorrect: SSID character count** — Name length does not restore the path.
- **Correct: Line of sight and Fresnel zone clearance** — Obstructions affect propagation and Fresnel clearance.
- **Incorrect: DHCP reservations** — Reservations do not improve propagation.

### A client stays connected to a distant AP despite a stronger nearby AP with the same SSID. What should be investigated?
Difficulty: analysis
- **Incorrect: DHCP exclusion list** — DHCP exclusions do not govern roaming.
- **Incorrect: Static routing metric** — Routing metrics do not determine AP association.
- **Correct: Client roaming thresholds and AP coverage overlap** — Roaming is client-dependent and influenced by RF design.
- **Incorrect: DNS zone serial** — DNS serial does not govern association.