# Objective 5.4 — Performance troubleshooting
Independent N10-009 study material; scope based on objectives version 5.0.
## Diagnostic reference
| Concept or action | Evidence | Interpretation |
|---|---|---|
| Congestion | A WAN egress queue fills at peak hours | Demand exceeds available forwarding capacity during peaks. |
| Contention | Many Wi-Fi clients compete for airtime on one channel | Shared medium access creates contention. |
| Bottleneck | A 100 Mb/s uplink connects several 1 Gb/s access ports | The slower shared uplink constrains aggregate traffic. |
| Bandwidth | A link is rated at 1 Gb/s | Bandwidth describes nominal capacity, not measured application rate. |
| Throughput | A transfer delivers 80 Mb/s of measured data | Throughput is achieved transfer rate under observed conditions. |
| Latency | Round-trip delay rises from 20 ms to 200 ms | Latency measures delay, here measured as round-trip time. |
| Packet loss | Ten of 100 probes receive no reply | Observed probe loss is 10%; confirm whether forwarding or probe handling is responsible. |
| Jitter | Voice packet arrival intervals vary substantially | Jitter is variation in packet delay. |
| Co-channel contention | Two nearby APs use the same 20 MHz channel | Devices sharing the channel compete for airtime. |
| Adjacent-channel overlap | Nearby 2.4 GHz APs use channels 4 and 6 at 20 MHz | Overlapping channels can cause interference; plan non-overlapping channels. |
| Signal degradation | RSSI drops sharply behind a metal partition | Obstructions can attenuate wireless signals. |
| Insufficient coverage | A site survey reveals a dead zone between APs | Adjust AP placement or coverage based on survey evidence. |
| Disassociation | Client logs show repeated deauthentication or disassociation | Correlate reason codes and AP logs with RF and authentication events. |
| Roaming misconfiguration | Clients lose connectivity when moving between APs with inconsistent security | Align intended SSID, security and mobility configuration. |
| QoS | Voice suffers during bulk uploads on a saturated WAN | Quality of Service can prioritize delay-sensitive traffic within available capacity. |
| Duplex mismatch | One legacy Ethernet end is half duplex and the other full duplex | Align duplex negotiation or settings to resolve collision-related performance issues. |
| Retransmissions | TCP retransmissions rise with packet loss | Lost segments trigger retransmission and reduce effective throughput. |
| Baseline comparison | Utilization is 90% today but normally 20% at the same time | Compare equivalent periods and identify changed traffic sources. |
| Bufferbloat | Latency spikes only during sustained uploads despite little loss | Excessive queueing delay under load suggests bufferbloat. |
| Channel width | Dense AP deployment uses 80 MHz and few reusable channels | Narrower channels can improve reuse and aggregate capacity. |
| SNR | RSSI is -60 dBm and noise is -65 dBm | Signal-to-noise ratio is only 5 dB, suggesting poor RF conditions. |
| Hidden node | Two wireless clients cannot hear each other but both reach the AP | Hidden nodes can collide at the AP; investigate RF layout and mitigation. |
| Capacity upgrade | Sustained legitimate demand exceeds link capacity after optimization | A capacity upgrade may be needed after confirming the bottleneck. |
| Traffic shaping | A bursty backup overwhelms a provider rate limit | Shape traffic to the contracted rate to reduce burst-related drops. |
| Wireless survey | Complaints occur only in specific rooms | Measure coverage, noise and channel utilization at affected locations. |

## Practice and answer explanations

### n10-rc4-refined-5.4-04 — analysis

A WAN link shows 95% utilization during backups, increasing output drops, no CRC errors and voice jitter rising from 5 to 80 ms. What is the best first mitigation?

- **Incorrect: Change the voice VLAN number** — Renumbering a VLAN does not create WAN capacity or priority.
- **Correct: Schedule or shape backup traffic and prioritize voice** — The correlated queue drops and jitter indicate contention; shaping and appropriate QoS reduce competition.
- **Incorrect: Replace all fiber connectors** — No physical errors are reported; utilization correlates with the symptom.
- **Incorrect: Increase DNS cache lifetime** — DNS caching does not reduce sustained WAN queue contention.

### n10-rc4-r2-5.4-12 — analysis

Voice calls break up during backups. WAN utilization reaches 99%, egress drops rise, and local LAN latency remains normal. Which action best addresses the immediate cause?

- **Incorrect: Increase wireless channel width** — Wireless width cannot relieve a wired WAN bottleneck.
- **Correct: Prioritize voice and shape backup traffic at the WAN bottleneck** — Congestion at the WAN egress is supported by utilization and drops; QoS and shaping manage competing traffic.
- **Incorrect: Increase DNS cache lifetime** — DNS cache lifetime does not manage WAN queues.
- **Incorrect: Replace all access cables** — Local LAN evidence does not implicate access cabling.

### n10-rc4-r2-5.4-13 — analysis

A wireless client has -48 dBm signal but low throughput. An analyzer shows high channel utilization and many neighboring APs on the same channel. What should be investigated first?

- **Correct: Airtime contention and channel reuse** — Strong signal with busy airtime suggests contention rather than insufficient coverage.
- **Incorrect: Changing the client subnet mask** — Subnet masks do not change radio channel utilization.
- **Incorrect: Replacing the DHCP server** — Address assignment does not explain busy airtime.
- **Incorrect: Increasing AP transmit power** — More power may enlarge contention domains.

### n10-rc4-p8-5.4-01 — analysis

A 1 Gb/s full-duplex uplink carries 940 Mb/s during a backup. Output drops increase and CRC remains zero. What is the most likely constraint?

- **Correct: Egress capacity during the backup** — Traffic approaches line rate and the queue drops frames without physical error evidence.
- **Incorrect: Duplex mismatch** — The link is full duplex and no collision evidence is supplied.
- **Incorrect: DNS response delay** — DNS delay cannot explain rising egress drops.
- **Incorrect: Optical attenuation** — No physical errors are reported; load correlation favors queue pressure.

### n10-rc4-p8-5.4-02 — application

A 100 MB file takes 10 seconds to transfer across a 1 Gb/s link. Using decimal units, what is the measured application throughput?

- **Correct: 80 Mb/s** — 100 MB times eight divided by ten gives 80 Mb/s.
- **Incorrect: 10 Mb/s** — Ten is the rate in megabytes per second, not megabits.
- **Incorrect: 1 Gb/s** — This is nominal link capacity, not measured file throughput.
- **Incorrect: 800 Mb/s** — 800 megabits is the total data, not the per-second rate.

### n10-rc4-p8-5.4-03 — analysis

Ping to the gateway stays at 1 ms. Ping to the remote site rises from 20 to 200 ms only during WAN uploads; WAN queues grow. What best explains the change?

- **Incorrect: Local wireless roaming** — Gateway latency remains stable and WAN queue growth is observed.
- **Incorrect: Propagation distance increased** — The physical path is not shown to change with uploads.
- **Incorrect: DNS timeout** — The probes measure IP round-trip delay rather than name resolution.
- **Correct: WAN queueing delay** — The load-dependent delay and queue growth locate the likely bottleneck beyond the LAN.

### n10-rc4-p8-5.4-04 — application

A monitoring host sends 1000 probes; 50 time out. A simultaneous application capture shows retransmissions and WAN output drops increase. What is the best interpretation?

- **Incorrect: Five percent jitter** — Jitter measures delay variation, not missing responses.
- **Correct: Five percent probe loss with corroborating congestion evidence** — 50 divided by 1000 is 5%; retransmissions and queue drops support a forwarding impairment.
- **Incorrect: ICMP rate limiting is the only possible cause** — Application retransmissions and queue drops provide independent evidence of impairment.
- **Incorrect: Fifty percent loss** — 50 out of 1000 is 5%, not 50%.

### n10-rc4-p8-5.4-05 — analysis

Voice packets arrive with one-way delays of 20, 22, 85 and 21 ms; none are lost. What explains audio gaps despite low average delay?

- **Incorrect: Persistent packet loss on the wire** — All four packets arrived in the stated sample.
- **Correct: High delay variation** — Jitter can cause packets to miss playout deadlines even when they arrive.
- **Incorrect: Constant propagation delay** — The delays vary sharply rather than remaining constant.
- **Incorrect: Insufficient negotiated Ethernet speed** — No link-speed evidence is provided.

### n10-rc4-p8-5.4-06 — analysis

Two nearby APs use channel 36 at 20 MHz. Survey shows strong signals, 90% channel busy time and low non-Wi-Fi noise. What should be investigated first?

- **Incorrect: Coverage holes** — Strong signals do not support a coverage-hole diagnosis.
- **Incorrect: WAN routing loop** — The survey identifies local RF airtime pressure, not a routing loop.
- **Correct: Co-channel airtime contention** — Both cells share the same channel and must compete for airtime.
- **Incorrect: Adjacent-channel interference** — The APs use the identical channel, not overlapping distinct channels.

### n10-rc4-p8-5.4-07 — application

A US 2.4 GHz survey shows nearby APs on channels 4 and 6 at 20 MHz. Retries increase when both transmit. Which change best addresses the overlap?

- **Incorrect: Increase both transmit powers** — Higher power can worsen interference between overlapping cells.
- **Correct: Plan non-overlapping channels such as 1 and 6** — These 20 MHz channel assignments reduce adjacent-channel overlap in the stated regulatory region.
- **Incorrect: Change only the SSID names** — Network names do not change occupied spectrum.
- **Incorrect: Set both to 40 MHz** — Wider channels consume more of the crowded band.

### n10-rc4-p8-5.4-08 — analysis

A client measures -48 dBm near an AP and -79 dBm behind a metal partition; noise remains -95 dBm. What is the most supported cause of reduced data rate?

- **Incorrect: WAN congestion** — The measured RF signal changes with the obstruction.
- **Incorrect: DHCP exhaustion** — Address allocation does not explain the location-dependent signal change.
- **Correct: Obstruction-related attenuation** — Received signal drops 31 dB while noise stays stable, consistent with attenuation.
- **Incorrect: Increased noise floor** — The measured noise remains unchanged.

### n10-rc4-p8-5.4-09 — analysis

A survey shows -82 dBm in a corridor between two APs, low channel utilization and no elevated noise. Calls drop there but work near either AP. What should be evaluated first?

- **Correct: Coverage design and AP placement** — Weak signal in the gap with low interference supports insufficient coverage.
- **Incorrect: Wider channels on both APs** — Channel width does not resolve weak coverage and may reduce effective sensitivity.
- **Incorrect: DNS cache settings** — Name resolution does not explain the measured coverage gap.
- **Incorrect: WAN bandwidth upgrade** — The location-specific RF evidence points to coverage.

### n10-rc4-p8-5.4-10 — analysis

A client log records disassociation reason 4 (inactivity); AP logs show the same event. Signal was strong before the event. What is the best next diagnostic step?

- **Incorrect: Replace the WAN circuit** — The recorded event is at the wireless association layer.
- **Incorrect: Declare a confirmed evil twin** — The reason code does not establish an impersonating AP.
- **Correct: Correlate inactivity timers, client power saving and traffic captures** — The reason code indicates inactivity; further evidence is needed to distinguish timer or client behavior.
- **Incorrect: Increase DHCP pool size** — No address exhaustion is shown.

### n10-rc4-p8-5.4-11 — analysis

A laptop roams from AP1 to AP2 with the same SSID. AP1 uses WPA2-Enterprise and AP2 uses a different authentication policy. Logs show authentication failure at AP2. What should be corrected?

- **Incorrect: Increase AP2 transmit power** — Signal strength does not correct authentication incompatibility.
- **Incorrect: Change the client subnet mask** — IP configuration is not the demonstrated authentication failure.
- **Correct: Align the authorized wireless security and mobility configuration** — Inconsistent authentication policy explains failure during transition.
- **Incorrect: Increase WAN capacity** — The failure occurs during wireless authentication.

### n10-rc4-p8-5.4-12 — analysis

During backups a 50 Mb/s WAN carries 49 Mb/s of bulk data and voice jitter exceeds the SLA. Which change best protects calls without adding capacity?

- **Correct: Shape bulk traffic and configure an appropriate voice priority queue** — Scheduling and classification protect delay-sensitive traffic within available capacity.
- **Incorrect: Increase voice codec bitrate** — This increases demand on the constrained link.
- **Incorrect: Mark every flow as high priority** — Equal priority removes differentiation between bulk and voice.
- **Incorrect: Disable all queue limits** — Unbounded queues can increase latency and jitter.

### n10-rc4-p8-5.4-13 — analysis

A legacy link reports half duplex and rising late collisions on one end, full duplex and FCS errors on the other. What is the best correction?

- **Incorrect: Configure a larger DHCP scope** — Address capacity does not correct link errors.
- **Correct: Align both ends using compatible negotiation or matching settings** — The asymmetric duplex settings and error pattern support duplex mismatch.
- **Incorrect: Replace the DNS resolver** — DNS cannot change Ethernet duplex.
- **Incorrect: Increase MTU on both ends** — Frame size does not resolve collision behavior.

### n10-rc4-p8-5.4-14 — analysis

A TCP capture shows repeated sequence ranges and duplicate ACKs while a WAN queue drops packets. Application goodput falls. What mechanism explains the reduction?

- **Incorrect: DNS round-robin** — Name resolution does not explain duplicate ACKs in an established flow.
- **Incorrect: Higher nominal link bandwidth** — The link rating does not account for repeated delivery attempts.
- **Incorrect: TCP header compression** — No compression is shown and it does not explain repeated sequence ranges.
- **Correct: TCP retransmission and congestion response** — Resending data and reducing the congestion window can lower useful delivery rate.

### n10-rc4-p8-5.4-15 — analysis

A link normally peaks at 25% at noon but reaches 95% after a new backup job starts. Flow records identify backup traffic as 75% of bytes. What is the best next action?

- **Incorrect: Disable all monitoring** — This removes evidence needed to verify improvement.
- **Correct: Review backup scheduling and rate limits against the baseline** — The time correlation and flow attribution identify a specific new load to investigate.
- **Incorrect: Raise all application priorities equally** — Equal priority does not reduce the identified load.
- **Incorrect: Replace the switch immediately** — No hardware fault evidence is given.

### n10-rc4-p8-5.4-16 — analysis

Idle WAN RTT is 15 ms; under upload load it reaches 700 ms with little loss. Queue occupancy remains high. What is the most likely mechanism?

- **Incorrect: Wireless disassociation** — No association failure is reported.
- **Incorrect: DNS cache expiration** — RTT probes and queue occupancy do not depend on DNS caching.
- **Correct: Excessive buffering under load** — Persistent queues add delay even without substantial packet loss.
- **Incorrect: Fiber propagation delay** — Propagation does not normally vary with queue occupancy.

### n10-rc4-p8-5.4-17 — analysis

A dense 5 GHz office uses 80 MHz channels; surveys show repeated channel reuse and high busy time. Client demand is modest per device. What change should be evaluated?

- **Incorrect: Set all APs to one channel** — This increases shared airtime contention.
- **Incorrect: Increase every AP to 160 MHz** — Wider channels reduce reuse opportunities in the stated environment.
- **Incorrect: Disable encryption** — Encryption removal is unsafe and does not address channel reuse.
- **Correct: Use narrower channels and redesign reuse** — Narrower channels can create more independent channel assignments and improve aggregate airtime availability.

### n10-rc4-p8-5.4-18 — application

An AP survey reports signal -60 dBm and noise -65 dBm. What is the signal-to-noise ratio and implication?

- **Correct: 5 dB; investigate poor RF conditions** — Subtracting noise from signal gives 5 dB, a small separation likely to limit reliable modulation.
- **Incorrect: 125 dB; excellent conditions** — Adding absolute magnitudes is not the SNR calculation.
- **Incorrect: -5 dB; signal below noise** — The signal is 5 dB above noise, not below it.
- **Incorrect: 60 dB; excellent conditions** — Signal magnitude alone is not SNR.

### n10-rc4-p8-5.4-19 — analysis

Two clients both reach an AP but cannot detect each other. Retries rise when both upload simultaneously. What mechanism should be investigated?

- **Incorrect: Adjacent-channel overlap between APs** — The described clients share one AP; no distinct overlapping channel is shown.
- **Incorrect: WAN asymmetric routing** — The observed contention is on the wireless medium.
- **Correct: Hidden-node collisions** — Clients unable to sense one another may transmit concurrently and collide at the AP.
- **Incorrect: DHCP lease expiration** — Lease expiration does not explain simultaneous RF retries.

### n10-rc4-p8-5.4-20 — analysis

A 100 Mb/s uplink remains saturated during legitimate business traffic after scheduling and shaping improvements. Downstream interfaces are 1 Gb/s and error-free. What is the durable remedy to evaluate?

- **Incorrect: Increase DNS TTL** — Caching names does not remove sustained data demand.
- **Correct: Increase capacity at the verified uplink bottleneck** — Persistent authorized demand exceeds the constrained link after optimization.
- **Incorrect: Upgrade already faster access ports** — The shared 100 Mb/s uplink remains the limiting resource.
- **Incorrect: Increase queue size indefinitely** — Buffering cannot create bandwidth and may worsen delay.

### n10-rc4-p8-5.4-21 — analysis

A provider polices traffic at 100 Mb/s. Local port is 1 Gb/s and bursts cause provider drops even though average is 70 Mb/s. What should be configured?

- **Incorrect: Disable TCP acknowledgments** — This breaks normal TCP reliability rather than controlling bursts.
- **Incorrect: Raise the provider policer locally** — The customer cannot change the provider's configured policer through local settings.
- **Correct: Egress shaping to the contracted rate and burst parameters** — Shaping smooths bursts before the provider policer, reducing excess-rate drops.
- **Incorrect: Increase local port speed** — The provider contract remains the constraint.

### n10-rc4-p8-5.4-22 — analysis

Users report slow Wi-Fi only in two rooms. Wired tests are normal and AP controller averages look healthy. What should be done next?

- **Incorrect: Replace the Internet router** — Normal wired tests and location-specific symptoms favor local RF investigation.
- **Correct: Perform a location-specific RF survey during the problem** — Measure signal, noise, retries and channel occupancy where symptoms occur; averages may hide local conditions.
- **Incorrect: Increase every AP power without measurement** — Uncontrolled power changes may increase interference and roaming problems.
- **Incorrect: Change all DHCP leases** — No lease failure is reported.

### n10-rc4-r3-5.4-20 — application

A video call has 25 ms average latency and no measurable packet loss, but individual packet delays vary from 10 to 120 ms. Which metric best explains uneven playback?

- **Incorrect: Nominal bandwidth** — Bandwidth measures capacity, not variation in arrival times.
- **Correct: Jitter** — Jitter measures variation in packet delay, which can disrupt playout timing.
- **Incorrect: DNS TTL** — DNS TTL controls caching, not media packet timing.
- **Incorrect: CRC error rate** — CRC errors are not indicated by the measurements.

### n10-rc4-r4-5.4-12 — analysis

Voice calls degrade during nightly backups. WAN utilization reaches 99%, egress drops rise, and CRC remains zero. What action best addresses the evidence?

- **Incorrect: Replace fiber solely because calls degrade** — Zero CRC and load correlation do not establish optical failure.
- **Incorrect: Increase DNS cache TTL** — Name caching does not resolve ongoing voice packet loss.
- **Incorrect: Disable voice encryption** — No evidence identifies encryption as the bottleneck.
- **Correct: Shape backup traffic and prioritize voice within available capacity** — Congestion and queue loss coincide with bulk traffic; scheduling and QoS address contention.

### n10-rc4-r4-5.4-13 — analysis

A wireless client has strong RSSI but low throughput. Channel utilization is 95% and retries rise when neighboring APs transmit on overlapping channels. What should be evaluated first?

- **Incorrect: Increase WAN bandwidth immediately** — The measured impairment is on the wireless medium.
- **Incorrect: Replace the DHCP server** — The client is connected and exchanging traffic.
- **Incorrect: Increase transmit power everywhere** — More power may worsen contention.
- **Correct: Channel plan and airtime contention** — Strong signal does not guarantee usable airtime; overlap and retries indicate interference or contention.

### n10-rc4-r4-5.4-14 — analysis

A 1 Gb/s link averages 20% utilization over five minutes, yet output drops occur during millisecond bursts. What measurement best tests the hypothesis?

- **Incorrect: DNS query counts** — These do not measure queue occupancy.
- **Incorrect: Cable continuity only** — Continuity cannot identify transient queue saturation.
- **Incorrect: Daily average utilization** — Coarse averages hide microbursts.
- **Correct: High-resolution queue occupancy and burst telemetry** — Short bursts can overflow buffers while long averages remain low.

### n10-rc4-5.4-30 — comprehension

An incident review proposes Throughput as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Voice packet arrival intervals vary substantially** — This observation instead supports Jitter. Jitter is variation in packet delay.
- **Correct: A transfer delivers 80 Mb/s of measured data** — Throughput is achieved transfer rate under observed conditions.
- **Incorrect: A site survey reveals a dead zone between APs** — This observation instead supports Insufficient coverage. Adjust AP placement or coverage based on survey evidence.
- **Incorrect: Round-trip delay rises from 20 ms to 200 ms** — This observation instead supports Latency. Latency measures delay, here measured as round-trip time.

### n10-rc4-5.4-31 — comprehension

An incident review proposes Latency as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Two nearby APs use the same 20 MHz channel** — This observation instead supports Co-channel contention. Devices sharing the channel compete for airtime.
- **Incorrect: Client logs show repeated deauthentication or disassociation** — This observation instead supports Disassociation. Correlate reason codes and AP logs with RF and authentication events.
- **Incorrect: Ten of 100 probes receive no reply** — This observation instead supports Packet loss. Observed probe loss is 10%; confirm whether forwarding or probe handling is responsible.
- **Correct: Round-trip delay rises from 20 ms to 200 ms** — Latency measures delay, here measured as round-trip time.

### n10-rc4-5.4-32 — comprehension

An incident review proposes Packet loss as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Clients lose connectivity when moving between APs with inconsistent security** — This observation instead supports Roaming misconfiguration. Align intended SSID, security and mobility configuration.
- **Incorrect: Voice packet arrival intervals vary substantially** — This observation instead supports Jitter. Jitter is variation in packet delay.
- **Correct: Ten of 100 probes receive no reply** — Observed probe loss is 10%; confirm whether forwarding or probe handling is responsible.
- **Incorrect: Nearby 2.4 GHz APs use channels 4 and 6 at 20 MHz** — This observation instead supports Adjacent-channel overlap. Overlapping channels can cause interference; plan non-overlapping channels.

### n10-rc4-5.4-33 — comprehension

An incident review proposes Jitter as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: Voice packet arrival intervals vary substantially** — Jitter is variation in packet delay.
- **Incorrect: RSSI drops sharply behind a metal partition** — This observation instead supports Signal degradation. Obstructions can attenuate wireless signals.
- **Incorrect: Two nearby APs use the same 20 MHz channel** — This observation instead supports Co-channel contention. Devices sharing the channel compete for airtime.
- **Incorrect: Voice suffers during bulk uploads on a saturated WAN** — This observation instead supports QoS. Quality of Service can prioritize delay-sensitive traffic within available capacity.

### n10-rc4-5.4-34 — comprehension

An incident review proposes Co-channel contention as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: Two nearby APs use the same 20 MHz channel** — Devices sharing the channel compete for airtime.
- **Incorrect: One legacy Ethernet end is half duplex and the other full duplex** — This observation instead supports Duplex mismatch. Align duplex negotiation or settings to resolve collision-related performance issues.
- **Incorrect: A site survey reveals a dead zone between APs** — This observation instead supports Insufficient coverage. Adjust AP placement or coverage based on survey evidence.
- **Incorrect: Nearby 2.4 GHz APs use channels 4 and 6 at 20 MHz** — This observation instead supports Adjacent-channel overlap. Overlapping channels can cause interference; plan non-overlapping channels.

### n10-rc4-5.4-35 — comprehension

An incident review proposes Adjacent-channel overlap as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: TCP retransmissions rise with packet loss** — This observation instead supports Retransmissions. Lost segments trigger retransmission and reduce effective throughput.
- **Incorrect: Client logs show repeated deauthentication or disassociation** — This observation instead supports Disassociation. Correlate reason codes and AP logs with RF and authentication events.
- **Incorrect: RSSI drops sharply behind a metal partition** — This observation instead supports Signal degradation. Obstructions can attenuate wireless signals.
- **Correct: Nearby 2.4 GHz APs use channels 4 and 6 at 20 MHz** — Overlapping channels can cause interference; plan non-overlapping channels.

### n10-rc4-5.4-36 — comprehension

An incident review proposes Signal degradation as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Clients lose connectivity when moving between APs with inconsistent security** — This observation instead supports Roaming misconfiguration. Align intended SSID, security and mobility configuration.
- **Incorrect: Utilization is 90% today but normally 20% at the same time** — This observation instead supports Baseline comparison. Compare equivalent periods and identify changed traffic sources.
- **Correct: RSSI drops sharply behind a metal partition** — Obstructions can attenuate wireless signals.
- **Incorrect: A site survey reveals a dead zone between APs** — This observation instead supports Insufficient coverage. Adjust AP placement or coverage based on survey evidence.

### n10-rc4-5.4-37 — comprehension

An incident review proposes Insufficient coverage as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Client logs show repeated deauthentication or disassociation** — This observation instead supports Disassociation. Correlate reason codes and AP logs with RF and authentication events.
- **Incorrect: Latency spikes only during sustained uploads despite little loss** — This observation instead supports Bufferbloat. Excessive queueing delay under load suggests bufferbloat.
- **Incorrect: Voice suffers during bulk uploads on a saturated WAN** — This observation instead supports QoS. Quality of Service can prioritize delay-sensitive traffic within available capacity.
- **Correct: A site survey reveals a dead zone between APs** — Adjust AP placement or coverage based on survey evidence.

### n10-rc4-5.4-38 — comprehension

An incident review proposes Disassociation as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Clients lose connectivity when moving between APs with inconsistent security** — This observation instead supports Roaming misconfiguration. Align intended SSID, security and mobility configuration.
- **Correct: Client logs show repeated deauthentication or disassociation** — Correlate reason codes and AP logs with RF and authentication events.
- **Incorrect: One legacy Ethernet end is half duplex and the other full duplex** — This observation instead supports Duplex mismatch. Align duplex negotiation or settings to resolve collision-related performance issues.
- **Incorrect: Dense AP deployment uses 80 MHz and few reusable channels** — This observation instead supports Channel width. Narrower channels can improve reuse and aggregate capacity.

### n10-rc4-5.4-39 — comprehension

An incident review proposes Roaming misconfiguration as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Voice suffers during bulk uploads on a saturated WAN** — This observation instead supports QoS. Quality of Service can prioritize delay-sensitive traffic within available capacity.
- **Incorrect: TCP retransmissions rise with packet loss** — This observation instead supports Retransmissions. Lost segments trigger retransmission and reduce effective throughput.
- **Correct: Clients lose connectivity when moving between APs with inconsistent security** — Align intended SSID, security and mobility configuration.
- **Incorrect: RSSI is -60 dBm and noise is -65 dBm** — This observation instead supports SNR. Signal-to-noise ratio is only 5 dB, suggesting poor RF conditions.

### n10-rc4-5.4-40 — comprehension

An incident review proposes QoS as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Two wireless clients cannot hear each other but both reach the AP** — This observation instead supports Hidden node. Hidden nodes can collide at the AP; investigate RF layout and mitigation.
- **Correct: Voice suffers during bulk uploads on a saturated WAN** — Quality of Service can prioritize delay-sensitive traffic within available capacity.
- **Incorrect: Utilization is 90% today but normally 20% at the same time** — This observation instead supports Baseline comparison. Compare equivalent periods and identify changed traffic sources.
- **Incorrect: One legacy Ethernet end is half duplex and the other full duplex** — This observation instead supports Duplex mismatch. Align duplex negotiation or settings to resolve collision-related performance issues.

### n10-rc4-5.4-41 — comprehension

An incident review proposes Duplex mismatch as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: TCP retransmissions rise with packet loss** — This observation instead supports Retransmissions. Lost segments trigger retransmission and reduce effective throughput.
- **Correct: One legacy Ethernet end is half duplex and the other full duplex** — Align duplex negotiation or settings to resolve collision-related performance issues.
- **Incorrect: Latency spikes only during sustained uploads despite little loss** — This observation instead supports Bufferbloat. Excessive queueing delay under load suggests bufferbloat.
- **Incorrect: Sustained legitimate demand exceeds link capacity after optimization** — This observation instead supports Capacity upgrade. A capacity upgrade may be needed after confirming the bottleneck.

### n10-rc4-5.4-42 — comprehension

An incident review proposes Retransmissions as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Dense AP deployment uses 80 MHz and few reusable channels** — This observation instead supports Channel width. Narrower channels can improve reuse and aggregate capacity.
- **Correct: TCP retransmissions rise with packet loss** — Lost segments trigger retransmission and reduce effective throughput.
- **Incorrect: A bursty backup overwhelms a provider rate limit** — This observation instead supports Traffic shaping. Shape traffic to the contracted rate to reduce burst-related drops.
- **Incorrect: Utilization is 90% today but normally 20% at the same time** — This observation instead supports Baseline comparison. Compare equivalent periods and identify changed traffic sources.

### n10-rc4-5.4-43 — comprehension

An incident review proposes Baseline comparison as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: RSSI is -60 dBm and noise is -65 dBm** — This observation instead supports SNR. Signal-to-noise ratio is only 5 dB, suggesting poor RF conditions.
- **Correct: Utilization is 90% today but normally 20% at the same time** — Compare equivalent periods and identify changed traffic sources.
- **Incorrect: Complaints occur only in specific rooms** — This observation instead supports Wireless survey. Measure coverage, noise and channel utilization at affected locations.
- **Incorrect: Latency spikes only during sustained uploads despite little loss** — This observation instead supports Bufferbloat. Excessive queueing delay under load suggests bufferbloat.

### n10-rc4-5.4-44 — comprehension

An incident review proposes Bufferbloat as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A WAN egress queue fills at peak hours** — This observation instead supports Congestion. Demand exceeds available forwarding capacity during peaks.
- **Incorrect: Dense AP deployment uses 80 MHz and few reusable channels** — This observation instead supports Channel width. Narrower channels can improve reuse and aggregate capacity.
- **Correct: Latency spikes only during sustained uploads despite little loss** — Excessive queueing delay under load suggests bufferbloat.
- **Incorrect: Two wireless clients cannot hear each other but both reach the AP** — This observation instead supports Hidden node. Hidden nodes can collide at the AP; investigate RF layout and mitigation.

### n10-rc4-5.4-45 — comprehension

An incident review proposes Channel width as the relevant concept or action. Which observation most directly supports that conclusion?

- **Correct: Dense AP deployment uses 80 MHz and few reusable channels** — Narrower channels can improve reuse and aggregate capacity.
- **Incorrect: Sustained legitimate demand exceeds link capacity after optimization** — This observation instead supports Capacity upgrade. A capacity upgrade may be needed after confirming the bottleneck.
- **Incorrect: RSSI is -60 dBm and noise is -65 dBm** — This observation instead supports SNR. Signal-to-noise ratio is only 5 dB, suggesting poor RF conditions.
- **Incorrect: Many Wi-Fi clients compete for airtime on one channel** — This observation instead supports Contention. Shared medium access creates contention.

### n10-rc4-5.4-46 — comprehension

An incident review proposes SNR as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A bursty backup overwhelms a provider rate limit** — This observation instead supports Traffic shaping. Shape traffic to the contracted rate to reduce burst-related drops.
- **Incorrect: A 100 Mb/s uplink connects several 1 Gb/s access ports** — This observation instead supports Bottleneck. The slower shared uplink constrains aggregate traffic.
- **Incorrect: Two wireless clients cannot hear each other but both reach the AP** — This observation instead supports Hidden node. Hidden nodes can collide at the AP; investigate RF layout and mitigation.
- **Correct: RSSI is -60 dBm and noise is -65 dBm** — Signal-to-noise ratio is only 5 dB, suggesting poor RF conditions.

### n10-rc4-5.4-47 — comprehension

An incident review proposes Hidden node as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A link is rated at 1 Gb/s** — This observation instead supports Bandwidth. Bandwidth describes nominal capacity, not measured application rate.
- **Incorrect: Sustained legitimate demand exceeds link capacity after optimization** — This observation instead supports Capacity upgrade. A capacity upgrade may be needed after confirming the bottleneck.
- **Incorrect: Complaints occur only in specific rooms** — This observation instead supports Wireless survey. Measure coverage, noise and channel utilization at affected locations.
- **Correct: Two wireless clients cannot hear each other but both reach the AP** — Hidden nodes can collide at the AP; investigate RF layout and mitigation.

### n10-rc4-5.4-48 — comprehension

An incident review proposes Capacity upgrade as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A transfer delivers 80 Mb/s of measured data** — This observation instead supports Throughput. Throughput is achieved transfer rate under observed conditions.
- **Correct: Sustained legitimate demand exceeds link capacity after optimization** — A capacity upgrade may be needed after confirming the bottleneck.
- **Incorrect: A WAN egress queue fills at peak hours** — This observation instead supports Congestion. Demand exceeds available forwarding capacity during peaks.
- **Incorrect: A bursty backup overwhelms a provider rate limit** — This observation instead supports Traffic shaping. Shape traffic to the contracted rate to reduce burst-related drops.

### n10-rc4-5.4-49 — comprehension

An incident review proposes Traffic shaping as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: Complaints occur only in specific rooms** — This observation instead supports Wireless survey. Measure coverage, noise and channel utilization at affected locations.
- **Incorrect: Round-trip delay rises from 20 ms to 200 ms** — This observation instead supports Latency. Latency measures delay, here measured as round-trip time.
- **Correct: A bursty backup overwhelms a provider rate limit** — Shape traffic to the contracted rate to reduce burst-related drops.
- **Incorrect: Many Wi-Fi clients compete for airtime on one channel** — This observation instead supports Contention. Shared medium access creates contention.

### n10-rc4-5.4-50 — comprehension

An incident review proposes Wireless survey as the relevant concept or action. Which observation most directly supports that conclusion?

- **Incorrect: A 100 Mb/s uplink connects several 1 Gb/s access ports** — This observation instead supports Bottleneck. The slower shared uplink constrains aggregate traffic.
- **Correct: Complaints occur only in specific rooms** — Measure coverage, noise and channel utilization at affected locations.
- **Incorrect: Ten of 100 probes receive no reply** — This observation instead supports Packet loss. Observed probe loss is 10%; confirm whether forwarding or probe handling is responsible.
- **Incorrect: A WAN egress queue fills at peak hours** — This observation instead supports Congestion. Demand exceeds available forwarding capacity during peaks.

