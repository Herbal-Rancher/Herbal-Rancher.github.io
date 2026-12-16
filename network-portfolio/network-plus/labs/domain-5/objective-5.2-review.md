# Objective 5.2 — Cabling and physical interfaces
Independent N10-009 study material; scope based on objectives version 5.0.
## Diagnostic reference
| Concept or action | Evidence | Interpretation |
|---|---|---|
| Single-mode fiber | A 10 km optical link requires compatible long-reach optics | Single-mode fiber supports long-distance links with matching optics. |
| Multimode fiber | Existing short data-center link uses OM3 and compatible SR optics | Multimode fiber matches the installed SR optical system. |
| Cat 6A | A 100 m copper channel must support 10GBASE-T | Cat 6A supports 10GBASE-T over a compliant 100 m channel. |
| Cat 8 | A compliant 25GBASE-T channel is 25 m long | Category 8 supports 25/40GBASE-T short channels up to 30 m. |
| Shielded twisted pair | Copper runs near machinery and proper bonding is available | Shielding can reduce electromagnetic interference when correctly installed. |
| Crosstalk | Certification reports excessive coupling between copper pairs | Crosstalk is unwanted signal coupling between pairs. |
| Interference | Errors spike only when a nearby motor starts | Electromagnetic interference can corrupt copper signals. |
| Attenuation | A long link has low received signal power | Attenuation is signal loss over distance and components. |
| Improper termination | Wiremap reports a split pair after a new jack installation | Correct pair termination is necessary for Ethernet signal integrity. |
| Reverse fiber polarity | Both duplex optical transmitters face transmitters | Connect each transmitter to the remote receiver. |
| CRC errors | Input frame integrity errors rise during transfers | Cyclic redundancy check failures indicate corrupted received frames. |
| Runts | Received Ethernet frames are shorter than the minimum valid size | Runts are undersized frames, often associated with faults or collisions. |
| Giants | Received frames exceed the configured supported frame size | Giants indicate oversized frames relative to interface limits. |
| Output drops | Egress queue fills during bursts without CRC errors | Queue congestion can cause output drops without physical corruption. |
| Error disabled | BPDU guard shut a port after receiving a BPDU | Correct the triggering condition before restoring an error-disabled port. |
| Administratively down | Configuration explicitly contains shutdown | The interface was intentionally disabled by configuration. |
| Suspended port | LACP member is incompatible with the bundle settings | A suspended member cannot participate until aggregation settings match. |
| PoE budget | Switch has 120 W available and requests total 150 W | Power over Ethernet allocation exceeds available switch power. |
| PoE standard mismatch | Device needs 802.3bt but switch supports only 802.3af | The available power standard cannot satisfy the device requirement. |
| Optical transceiver mismatch | One end uses 850 nm SR and the other 1310 nm LR | Match optical standards, wavelength and fiber type. |
| Low optical receive power | DOM reports receive power below receiver sensitivity | Inspect optical loss, connectors and link budget. |
| Cat 5 limitation | Old Cat 5 channel fails certification for intended 10GBASE-T | Use media certified for the required Ethernet standard. |
| Cat 7 compatibility | A proposed Category 7 channel uses incompatible connector hardware | Verify the complete channel and connector standard, not just cable label. |

## Practice and answer explanations

### n10-rc4-refined-5.2-01 — analysis

A 10 Gb/s optical link is down after a patch change. Both ends use 10GBASE-SR optics and OM3 fiber. Both transmit powers are normal, but both receive powers report no light. What should be checked first?

- **Correct: Fiber transmit/receive polarity** — Both receivers lack light despite normal transmitters and matching optics; verify each transmit strand reaches the opposite receiver.
- **Incorrect: Replace OM3 with single-mode fiber** — SR optics are designed for multimode fiber; changing medium would introduce a mismatch.
- **Incorrect: Change the VLAN** — VLAN configuration cannot restore optical receive power.
- **Incorrect: Increase interface MTU** — MTU affects frame size, not optical signal detection.

### n10-rc4-refined-5.2-02 — analysis

A switch has a 370 W PoE budget and currently allocates 340 W. A new access point requires 45 W at the switch. Its cable passes certification and it works on another switch. What is the best next action?

- **Incorrect: Replace the certified cable** — The cable passed and the evidence points to insufficient allocation.
- **Incorrect: Configure a larger DHCP scope** — Address allocation occurs after power is available.
- **Incorrect: Force full duplex** — Duplex does not increase the PoE power budget.
- **Correct: Free or increase at least 15 W of PoE budget** — Only 30 W remains; the new allocation requires 45 W, leaving a 15 W shortfall.

### n10-rc4-r2-5.2-06 — analysis

A copper link negotiates 100 Mb/s instead of 1 Gb/s after a new wall jack is installed. A wire-map tester reports an open on pins 4 and 5. What is the best repair?

- **Incorrect: Increase transmit queue depth** — Queue depth cannot restore a missing pair.
- **Incorrect: Force 1 Gb/s on both ends** — Forcing speed cannot repair an open conductor.
- **Incorrect: Change the access VLAN** — VLAN membership does not affect wire continuity.
- **Correct: Reterminate and retest the affected pair** — 1000BASE-T uses all four pairs; an open pair can prevent gigabit operation.

### n10-rc4-r2-5.2-07 — analysis

A switch reports late collisions on a 100 Mb/s link. The switch is forced full duplex and the attached legacy device reports half duplex. What should be corrected?

- **Correct: Configure compatible speed and duplex on both ends** — The explicit duplex mismatch explains collision symptoms; compatible settings remove it.
- **Incorrect: Enable a second DHCP scope** — DHCP scope capacity is unrelated to duplex.
- **Incorrect: Replace the default gateway** — Gateway changes cannot resolve Ethernet duplex disagreement.
- **Incorrect: Increase the IP MTU** — MTU changes do not correct collision handling.

### n10-rc4-r2-5.2-08 — analysis

A fiber receiver measures -19 dBm; its specified minimum receive power is -14 dBm. The transmitter is within specification and the link worked before a patch panel change. What is the next step?

- **Correct: Inspect and clean connectors and measure path loss** — Receive power is below sensitivity; connector contamination or excess path loss after the change warrants testing.
- **Incorrect: Replace the receiver without testing the path** — Replacing the receiver before testing the changed path is premature.
- **Incorrect: Increase the VLAN MTU** — MTU does not affect optical power.
- **Incorrect: Change the routing metric** — Routing metrics cannot improve optical signal strength.

### n10-rc4-r10-5.2-06 — application

A copper certification report passes wiremap but fails NEXT at the patch panel. Which corrective action is most appropriate?

- **Correct: Inspect pair untwist and termination at the panel** — Near-end crosstalk (NEXT) can result from excessive untwist even when continuity passes.
- **Incorrect: Change the VLAN** — VLAN membership does not affect pair coupling.
- **Incorrect: Increase transmit power** — This does not correct coupling between pairs.
- **Incorrect: Replace the DNS server** — DNS does not affect copper certification.

### n10-rc4-r10-5.2-07 — application

CRC errors occur only while a nearby variable-frequency motor runs. A temporary cable routed away from the motor remains error-free. What is most likely?

- **Correct: Electromagnetic interference from the motor environment** — The timing and alternate routing support external interference.
- **Incorrect: DHCP exhaustion** — Address allocation does not corrupt frames.
- **Incorrect: A persistent duplex mismatch** — A mismatch would not normally disappear solely with cable routing.
- **Incorrect: An incorrect native VLAN** — VLAN classification does not explain motor-correlated CRC errors.

### n10-rc4-r10-5.2-08 — application

A fiber transmitter measures -2 dBm and its far-end receiver measures -14 dBm. The allowed path loss is 8 dB. What does the measurement show?

- **Incorrect: 6 dB loss, within budget** — The measured difference is 12 dB.
- **Incorrect: Receiver overload is established** — Low received power relative to transmit power indicates loss, not proof of overload.
- **Correct: 12 dB loss, 4 dB over budget** — Subtract received power from transmitted power: -2 minus -14 equals 12 dB.
- **Incorrect: 16 dB loss, 8 dB over budget** — Adding absolute magnitudes is incorrect.

### n10-rc4-r10-5.2-09 — application

A newly installed jack passes pin-to-pin continuity but a certification tester reports split pairs. What should be corrected?

- **Correct: Reterminate using the proper twisted-pair assignments** — Split pairs can preserve pin continuity while destroying pair geometry.
- **Incorrect: Replace the switch with a faster model** — A faster switch cannot correct pair assignment.
- **Incorrect: Shorten the DHCP lease** — Lease duration is unrelated to physical wiring.
- **Incorrect: Enable full duplex** — Duplex does not correct wiring.

### n10-rc4-r10-5.2-10 — application

Two compatible duplex fiber transceivers transmit normally but neither receives light. Continuity testing shows TX connects to TX. What fixes the link?

- **Incorrect: Increase the MTU** — Frame size cannot restore optical reception.
- **Incorrect: Replace both transceivers immediately** — The measured polarity already explains the failure.
- **Correct: Correct the duplex fiber polarity** — Each transmitter must reach the opposite receiver.
- **Incorrect: Change the trunk native VLAN** — VLAN settings require a working optical link.

### n10-rc4-r10-5.2-11 — application

During a controlled transfer, an interface gains 400 CRC errors but no output drops. What should be investigated first?

- **Incorrect: Egress queue capacity only** — No output drops are observed and queue saturation does not normally corrupt CRC.
- **Incorrect: DHCP scope size** — Address capacity does not explain CRC errors.
- **Correct: Physical link integrity and interface settings** — CRC increments indicate received frame corruption; isolate cable, optics and interface faults.
- **Incorrect: DNS caching** — DNS caching does not affect frame checksums.

### n10-rc4-r10-5.2-12 — application

A capture appliance reports Ethernet frames of 48 bytes including FCS, excluding preamble. What classification fits?

- **Incorrect: Valid minimum-size frames** — 48 bytes including FCS is below the minimum.
- **Incorrect: Giants** — Giants exceed the supported maximum.
- **Correct: Runts** — These frames are below the 64-byte Ethernet minimum including Frame Check Sequence (FCS).
- **Incorrect: Output drops** — The observation describes received frame size, not queue discards.

### n10-rc4-r10-5.2-13 — application

A switch supports frames up to 1518 bytes including FCS on an untagged port. Its giant counter increases when a host sends 9018-byte frames. What is the likely cause?

- **Incorrect: Short Ethernet frames** — 9018 bytes is not below the minimum.
- **Incorrect: Incorrect fiber polarity** — The switch is receiving frames, so polarity is not the indicated issue.
- **Correct: Frame-size mismatch** — The received jumbo frames exceed the configured supported size.
- **Incorrect: DHCP relay failure** — Relay configuration does not determine frame size limits.

### n10-rc4-r10-5.2-14 — application

A 1 Gb/s egress port receives bursts from several 1 Gb/s ingress ports. Output discards rise while CRC stays zero. What explains the evidence?

- **Incorrect: Optical receiver overload** — No optical power evidence is supplied.
- **Correct: Egress queue saturation** — Aggregate offered traffic can exceed the egress service rate during bursts.
- **Incorrect: Incorrect subnet mask** — Addressing does not explain egress queue overflow.
- **Incorrect: Copper pair reversal** — Pair faults do not explain burst-correlated output discards with clean CRC.

### n10-rc4-r10-5.2-15 — application

A user connects an unmanaged switch to an edge port. Logs show BPDU guard violation and err-disabled status. What should happen before restoring the port?

- **Correct: Remove the unauthorized bridge and verify the edge policy** — Correct the triggering condition before recovering the protected port.
- **Incorrect: Increase PoE allocation** — Power budget does not explain the BPDU violation.
- **Incorrect: Change the DNS server** — DNS is unrelated to spanning-tree protection.
- **Incorrect: Disable BPDU guard permanently** — This removes loop protection without addressing the unauthorized bridge.

### n10-rc4-r10-5.2-16 — application

An interface reports administratively down/down and its running configuration includes shutdown. The port is approved for service. What is the appropriate action?

- **Incorrect: Clear the MAC address table** — MAC learning does not enable a disabled interface.
- **Incorrect: Change spanning-tree priority** — STP does not override shutdown.
- **Incorrect: Replace the cable first** — A cable cannot override administrative shutdown.
- **Correct: Apply no shutdown and verify link state** — The explicit administrative disable must be removed before physical negotiation.

### n10-rc4-r10-5.2-17 — application

An LACP bundle has one forwarding member and one suspended member. The suspended member has a different allowed VLAN list from the bundle. What should be checked?

- **Correct: Align member and port-channel configuration per platform requirements** — Inconsistent Layer 2 settings can prevent aggregation.
- **Incorrect: Force the suspended member into an independent forwarding trunk** — This can create unintended parallel paths or loops.
- **Incorrect: Increase the DHCP scope** — Address allocation does not fix bundle consistency.
- **Incorrect: Replace the router default route** — Routing does not resolve the local aggregation mismatch.

### n10-rc4-r10-5.2-18 — application

A PoE switch has 120 W unallocated. Five new devices each require a 30 W PSE allocation. What is the shortfall?

- **Incorrect: 0 W** — The total allocation exceeds remaining capacity.
- **Incorrect: 120 W** — This is available capacity, not the deficit.
- **Correct: 30 W** — Five times 30 W is 150 W; subtract 120 W to obtain 30 W.
- **Incorrect: 150 W** — This is the total request, not the shortfall.

### n10-rc4-r10-5.2-19 — application

A powered device requires 60 W at the PSE and the switch supports only 802.3af, despite 200 W unused aggregate budget. What is needed?

- **Incorrect: A larger aggregate budget alone** — The per-port standard remains insufficient.
- **Incorrect: A faster Ethernet link** — Link speed does not establish higher PoE capability.
- **Correct: A compatible higher-power PoE port or injector** — 802.3af provides up to 15.4 W at the power sourcing equipment (PSE); aggregate headroom cannot raise per-port limits.
- **Incorrect: A shorter DHCP lease** — Address leases do not change power negotiation.

### n10-rc4-r10-5.2-20 — application

A 10GBASE-SR 850 nm optic is connected to a 10GBASE-LR 1310 nm optic. Both ports are enabled. What is the first compatibility correction?

- **Incorrect: Increase the MTU** — Frame size does not change optical compatibility.
- **Incorrect: Force both ports to half duplex** — 10 Gigabit Ethernet optical links do not resolve wavelength mismatch through duplex settings.
- **Correct: Use matching optical standards and appropriate fiber** — SR and LR use different wavelengths and media specifications.
- **Incorrect: Swap only the IP addresses** — IP configuration cannot repair incompatible optics.

### n10-rc4-r10-5.2-21 — application

Digital Optical Monitoring reports RX -20 dBm; the optic's specified sensitivity is -14 dBm. TX is within specification. What should be investigated?

- **Correct: Optical path loss and connector condition** — Receive power is 6 dB below sensitivity; inspect the path and remote transmitter.
- **Incorrect: Incorrect DNS record** — DNS does not affect optical signal strength.
- **Incorrect: Egress queue congestion** — Queue congestion does not reduce optical power.
- **Incorrect: Receiver overload** — Overload involves excessive received power, not weak power.

### n10-rc4-r10-5.2-22 — application

An existing Cat 5 channel fails 10GBASE-T certification. The new installation must support 10 Gb/s over a 90 m permanent link plus patch cords within 100 m. What is the appropriate specification?

- **Incorrect: Use a higher-speed switch alone** — The switch cannot compensate for an uncertified channel.
- **Incorrect: Reuse Cat 5 because continuity passes** — Continuity does not establish high-frequency performance.
- **Correct: A certified Category 6A channel** — Cat 6A supports 10GBASE-T over a compliant 100 m channel.
- **Incorrect: Use Category 6 without length qualification** — Cat 6 does not guarantee 10GBASE-T over a full 100 m channel.

### n10-rc4-r10-5.2-23 — application

A vendor offers Category 7 cable with ordinary Category 6A jacks and claims the assembled channel is automatically Class F. What should the installer do?

- **Incorrect: Assume shielding guarantees Class F** — Shielding alone does not establish channel compliance.
- **Incorrect: Certify only pin continuity** — Continuity does not measure required transmission characteristics.
- **Incorrect: Accept the claim based on cable markings** — The weakest component can limit channel performance.
- **Correct: Verify the complete channel components and certification against the required standard** — Cable category alone does not establish end-to-end channel class; connector performance matters.

### n10-rc4-r4-5.2-05 — analysis

A new copper run passes continuity but fails near-end crosstalk certification. The jack has excessive untwisted conductors. What is the best repair?

- **Incorrect: Increase MTU** — Larger frames do not improve physical signal integrity.
- **Incorrect: Force full duplex** — Duplex settings do not repair pair coupling.
- **Correct: Reterminate while preserving pair twists and recertify** — Continuity alone cannot detect excessive coupling; termination quality matters.
- **Incorrect: Replace the IP gateway** — Routing is unrelated to cable certification.

### n10-rc4-r4-5.2-06 — analysis

A 10GBASE-T link negotiates at 1 Gb/s over a 95 m Cat 5e channel. Both ports support 10 Gb/s. What is the best durable correction?

- **Incorrect: Use an RJ11 adapter** — Telephone connectors do not provide a compliant Ethernet channel.
- **Incorrect: Replace the router** — The negotiated link rate is a local physical issue.
- **Incorrect: Force 10 Gb/s on both ends** — Forcing speed does not make the channel meet electrical requirements.
- **Correct: Install and certify a Cat 6A channel** — Cat 6A supports 10GBASE-T over a compliant 100 m channel.

### n10-rc4-r4-5.2-07 — analysis

A camera needs 25 W at the powered device. The switch supports only 802.3af, and 200 W of aggregate budget remains. Why does the camera fail to start?

- **Correct: Per-port PoE standard is insufficient** — 802.3af delivers at most 12.95 W at the powered device; aggregate budget cannot overcome that limit.
- **Incorrect: Wrong VLAN** — VLAN membership does not determine initial power negotiation.
- **Incorrect: Aggregate budget exhausted** — 200 W remains available.
- **Incorrect: Excessive DNS latency** — DNS cannot prevent initial PoE delivery.

### n10-rc4-r4-5.2-08 — analysis

A port is err-disabled immediately after a small unmanaged switch is connected. Logs report BPDU guard. What is the safest next action?

- **Incorrect: Clear counters only** — Counters do not remove the protective shutdown.
- **Correct: Remove the unauthorized bridge and verify policy before recovering the port** — BPDU guard protected the edge from an unexpected bridge; remove the trigger first.
- **Incorrect: Increase port speed** — Speed does not explain a BPDU guard event.
- **Incorrect: Disable spanning tree globally** — This risks switching loops across the network.

### n10-rc4-r5-5.2-28 — analysis

Copper links near a motor show errors when it starts. The route cannot be moved, but fiber installation is feasible. Which medium best avoids electromagnetic interference?

- **Incorrect: A higher PoE power class** — Power negotiation does not suppress induced noise.
- **Correct: Fiber optic cable** — Optical signaling is immune to electromagnetic interference along the fiber.
- **Incorrect: Longer copper patch leads** — Extra copper does not remove the interference source.
- **Incorrect: Unshielded copper of the same category** — The interference exposure remains.

### n10-rc4-r5-5.2-29 — analysis

A newly terminated copper channel passes continuity but fails near-end crosstalk certification. Inspection shows long untwisted pairs at the jack. What should be corrected?

- **Incorrect: Replace the router** — The certification failure is in the cable channel.
- **Correct: Reterminate while maintaining pair twists to the connector** — Excessive untwisting increases coupling between pairs and can cause NEXT failure.
- **Incorrect: Force a higher Ethernet speed** — Higher speed does not repair the termination defect.
- **Incorrect: Increase the switch MTU** — Frame size does not change pair coupling.

### n10-rc4-r6-5.2-30 — analysis

CRC increases during motor operation; a temporary cable routed away from the motor has no errors. What permanent change best addresses the evidence?

- **Incorrect: Force a lower duplex setting** — Duplex changes do not remove external interference.
- **Incorrect: Increase Ethernet frame size** — Frame size does not remove induced electrical noise.
- **Incorrect: Replace the switch ASIC** — The same switch works with the alternate path.
- **Correct: Reroute copper away from the interference source** — The alternate path isolates electromagnetic interference (EMI).

### n10-rc4-r6-5.2-31 — analysis

An optical link has TX -3 dBm, RX -18 dBm and a 10 dB loss budget. What should be investigated?

- **Incorrect: Receiver overload** — Overload occurs at excessive received power, not weak power.
- **Incorrect: Duplex mismatch** — Duplex mismatch does not explain measured optical loss.
- **Incorrect: Insufficient transmit power alone** — The difference between TX and RX identifies excessive path loss; TX alone is not sufficient evidence.
- **Correct: Excessive optical path loss** — Measured loss is 15 dB, exceeding the budget by 5 dB.

### n10-rc4-r6-5.2-32 — analysis

A wiremap shows all eight pins continuous, but a certification test reports split pairs and failed NEXT. What repair is appropriate?

- **Correct: Reterminate using consistent T568A or T568B pair assignments** — Continuity alone cannot detect correct twisted pair grouping; NEXT is near-end crosstalk.
- **Incorrect: Replace only the switch port** — A switch port replacement cannot correct split pairs in the cable.
- **Incorrect: Shorten the DHCP lease** — Lease timing cannot change electrical pair coupling.
- **Incorrect: Swap both optical strands** — Optical polarity is unrelated to copper termination.

### n10-rc4-r6-5.2-33 — analysis

After replacing a duplex fiber jumper, both receivers show no light. A disconnected jumper continuity test passes on both strands. What should be verified next?

- **Incorrect: Spanning tree root priority** — Spanning tree cannot cause loss of optical light.
- **Incorrect: IP subnet mask** — Addressing is evaluated after the physical link is established.
- **Correct: End-to-end TX-to-RX mapping** — Continuity does not establish correct polarity; each transmitter must reach the opposite receiver.
- **Incorrect: Ethernet queue depth** — Queue depth does not affect light reception.

### n10-rc4-r6-5.2-34 — analysis

Interface counters increase by 400 CRC errors and zero output drops during a transfer. A second endpoint on the same switch is unaffected. Which test best isolates the issue?

- **Incorrect: Change the routing protocol** — Routing does not explain corrupted Ethernet frames.
- **Incorrect: Increase uplink queue buffers** — No output drops support a queue overflow diagnosis.
- **Correct: Substitute a known-good cable on the affected link** — Cyclic Redundancy Check errors indicate corrupted received frames; cable substitution isolates a likely physical cause.
- **Incorrect: Flush the switch MAC table** — MAC learning does not repair frame integrity.

### n10-rc4-r6-5.2-35 — analysis

A legacy 100 Mb/s segment shows increasing undersized frames and collisions. One end is half duplex, the other full duplex. What correction is most justified?

- **Incorrect: Increase optical transmit power** — This is a copper Ethernet duplex problem.
- **Incorrect: Enable jumbo frames** — Jumbo support changes maximum rather than minimum frame size.
- **Incorrect: Add a VLAN trunk** — Trunking changes VLAN transport, not collision behavior.
- **Correct: Align duplex settings at both ends** — The observed duplex disagreement can cause collision-related damaged frames.

### n10-rc4-r6-5.2-36 — analysis

A storage link accepts standard frames but drops 9018-byte frames; giant counters rise on a switch limited to 1518 bytes. What should change?

- **Incorrect: Change spanning tree timers** — Spanning tree timers do not explain size-specific drops.
- **Incorrect: Replace the fiber with copper** — Changing media alone does not change the configured frame limit.
- **Incorrect: Increase the DHCP pool** — Address availability does not affect frame length.
- **Correct: Align supported frame sizes across the storage path** — The configured maximum frame size is smaller than the storage frames.

### n10-rc4-r6-5.2-37 — analysis

A 10 Gb/s ingress feeds a 1 Gb/s egress. During bursts, output drops rise while CRC remains zero. What is the likely bottleneck?

- **Incorrect: A disconnected cable** — The link is carrying traffic, not disconnected.
- **Incorrect: Incorrect fiber polarity** — A polarity failure would prevent optical reception.
- **Incorrect: Corrupted receive frames** — CRC remains zero, so corruption is not supported by these counters.
- **Correct: Egress queue capacity** — Traffic arriving faster than egress service can exhaust buffers.

### n10-rc4-r6-5.2-38 — analysis

An edge port reports err-disabled and a log records BPDU guard. A user connected a small switch. What is the safest recovery?

- **Incorrect: Clear counters without removing the switch** — Clearing counters does not correct the triggering condition.
- **Correct: Remove the unauthorized switch and restore the port under policy** — Bridge Protocol Data Unit guard protects edge ports; remove the trigger before recovery.
- **Incorrect: Disable spanning tree globally** — Disabling spanning tree risks loops throughout the network.
- **Incorrect: Force the port into trunk mode** — Trunking does not remove the unauthorized bridge.

### n10-rc4-r6-5.2-39 — analysis

show interfaces reports administratively down; running configuration contains shutdown. The cable tests good. What is the next step?

- **Correct: Confirm intended port use before issuing no shutdown** — The port is disabled by configuration; authorization is required before enabling it.
- **Incorrect: Reset the routing table** — Routing changes cannot enable the interface.
- **Incorrect: Change speed negotiation** — Negotiation cannot begin on an administratively disabled port.
- **Incorrect: Replace the cable** — The cable passed and cannot override shutdown.

### n10-rc4-r6-5.2-40 — analysis

A port-channel has one forwarding member and one suspended member. The suspended member has a different allowed VLAN list. What should be checked first?

- **Incorrect: DHCP relay address** — Relay configuration does not govern bundle membership.
- **Incorrect: DNS recursion** — DNS does not control link aggregation.
- **Incorrect: Optical receive power only** — The known configuration mismatch warrants investigation before assuming optical failure.
- **Correct: Consistency of aggregation member configuration** — Link aggregation requires compatible member settings, including trunk parameters on applicable platforms.

### n10-rc4-r6-5.2-41 — analysis

A switch has 120 W unallocated and three new devices each request 50 W at the PSE. All ports support the requested standard. What is the minimum additional budget?

- **Incorrect: 150 W** — 150 W is total demand, not additional demand.
- **Correct: 30 W** — 150 W requested minus 120 W available equals 30 W.
- **Incorrect: 50 W** — 50 W is one device allocation, not the shortfall.
- **Incorrect: 120 W** — 120 W is already available.

### n10-rc4-r6-5.2-42 — analysis

A powered device requires 40 W at the device; the switch supports 802.3at and has 300 W free. What upgrade is needed?

- **Incorrect: A new DHCP reservation** — DHCP occurs after the device is powered.
- **Incorrect: A larger aggregate budget on the same 802.3at switch** — Aggregate budget cannot exceed the per-port standard limit.
- **Incorrect: A faster Ethernet uplink** — Uplink speed does not increase power delivery.
- **Correct: A compatible 802.3bt power source with sufficient per-port allocation** — 802.3at provides up to 25.5 W at the powered device; suitable 802.3bt can meet 40 W.

### n10-rc4-r6-5.2-43 — analysis

A duplex fiber link uses 10GBASE-SR at one end and 10GBASE-LR at the other. Both modules report normal TX. What is the first correction?

- **Correct: Install matching optics appropriate for the fiber** — SR and LR use different optical specifications and fiber types; normal TX does not establish compatibility.
- **Incorrect: Configure link aggregation** — Aggregation requires operational physical links.
- **Incorrect: Increase optical attenuation** — Extra attenuation cannot make incompatible optics interoperable.
- **Incorrect: Reverse the IP addresses** — IP addresses cannot correct wavelength mismatch.

### n10-rc4-r6-5.2-44 — analysis

DOM shows RX -16 dBm against a minimum of -12 dBm. Cleaning a connector improves RX to -10 dBm. What does this establish?

- **Incorrect: The transmitter wavelength changed** — Cleaning does not change transmitter wavelength.
- **Correct: Connector loss contributed to the fault** — Digital Optical Monitoring shows a 6 dB improvement after cleaning, now above minimum sensitivity.
- **Incorrect: The receiver was overloaded** — The original signal was too weak, not excessive.
- **Incorrect: The routing metric was wrong** — Routing metrics do not change optical power.

### n10-rc4-r6-5.2-45 — analysis

A 95 m Cat 5 channel fails 10GBASE-T certification but passes 100BASE-TX. What is the appropriate upgrade for a compliant 10 Gb/s channel?

- **Incorrect: Force 10 Gb/s negotiation** — Forcing speed cannot repair inadequate channel performance.
- **Incorrect: Enable full duplex on the existing channel** — Full duplex does not establish required frequency performance.
- **Incorrect: Replace only the patch cord regardless of test results** — A patch cord alone may not correct the permanent link limitations.
- **Correct: Install and certify Cat 6A channel components** — Cat 6A supports compliant 100 m 10GBASE-T channels.
