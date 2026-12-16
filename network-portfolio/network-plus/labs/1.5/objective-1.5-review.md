# Objective 1.5 — Transmission media and transceivers

Independent study material aligned to the supplied N10-009 objective 1.5.

## Visual comparison

![Conceptual copper and fiber signal paths](media-comparison.svg)

Conceptual illustration, not to scale.

## Media selection

| Medium | Typical use | Limitation |

|---|---|---|

| Cat 6A | 10GBASE-T up to 100 m | Electrical interference; channel length |

| OM3 / OM4 | 10GBASE-SR up to 300 / 400 m | Modal dispersion |

| Single-mode | 10GBASE-LR up to 10 km | Compatible optics and loss budget |

| DAC twinax | Short rack links | Host and cable compatibility |

| Coax | Cable broadband | Connector and impedance matching |

| Wi-Fi | Local wireless access | Coverage and interference |

| Cellular | Mobile wide-area access | Carrier coverage |

| Satellite | Remote access | Sky visibility, latency and service coverage |

## Connector and transceiver reference

| Type | Distinction |

|---|---|

| LC | Compact latch optical connector |

| SC | Subscriber Connector, push-pull |

| ST | Straight Tip, bayonet optical |

| MPO | Multi-fiber Push On |

| RJ11 | Telephone wiring |

| RJ45 | Common name for 8P8C Ethernet connector |

| F-type | Threaded coax |

| BNC | Bayonet Neill–Concelman coax |

| SFP / QSFP | Small Form-factor Pluggable / Quad SFP; verify protocol, speed and host support |

## Troubleshooting workflow

Check interface status, supported optics, fiber type, wavelength, polarity and receive power. Inspect and clean safely; never look into an energized fiber. Use vendor-supported diagnostics and optical loss measurements.

## Question review

### 1. Two buildings 2 km apart require 10 Gbps Ethernet. Which media and optics meet the distance requirement?

*Difficulty: application*

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>A. Single-mode fiber with 10GBASE-LR — Correct</strong><p>Long Reach (LR) optics support up to 10 km on suitable single-mode fiber.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. Cat 6A with 10GBASE-T — Incorrect</strong><p>The standard copper channel is limited to 100 m.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. OM3 with 10GBASE-SR — Incorrect</strong><p>Short Reach (SR) optics support up to 300 m on OM3.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. Passive DAC — Incorrect</strong><p>Direct-Attach Copper (DAC) is intended for short equipment links.</p></div>



### 2. A cable runs through a designated environmental air-handling plenum. Which specification addresses fire safety?

*Difficulty: application*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. Category 8 — Incorrect</strong><p>Category specifies transmission performance.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>B. Appropriate plenum rating — Correct</strong><p>A plenum rating addresses flame spread and smoke requirements; follow local code.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. Shielded construction — Incorrect</strong><p>Shielding addresses electromagnetic interference, not fire rating.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. Gold contacts — Incorrect</strong><p>Contact plating does not establish fire compliance.</p></div>



### 3. Compatible duplex optical interfaces report no receive light at either end after a patch cable replacement. Which check is most relevant?

*Difficulty: analysis*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. Change DHCP lease — Incorrect</strong><p>Dynamic Host Configuration Protocol (DHCP) does not control optical power.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. Change native VLAN — Incorrect</strong><p>Virtual Local Area Network (VLAN) tagging does not control optical reception.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>C. Verify transmit-to-receive polarity — Correct</strong><p>Each transmitter must connect to the opposite receiver; incorrect polarity can prevent both receivers from detecting light.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. Flush DNS cache — Incorrect</strong><p>Domain Name System (DNS) resolution is unrelated to optical power.</p></div>



### 4. Two switches in the same rack have compatible 25 Gbps SFP28 ports and are two meters apart. Which is typically the economical direct connection?

*Difficulty: application*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. Long-reach optical modules — Incorrect</strong><p>These add unnecessary reach and cost.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. Cat 5 patch cable — Incorrect</strong><p>This is not a direct SFP28 connection.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. Satellite terminal — Incorrect</strong><p>Satellite is for remote wireless connectivity.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>D. Compatible passive DAC — Correct</strong><p>Direct-Attach Copper uses a short twinaxial assembly with integrated ends.</p></div>



### 5. A workstation needs 10 Gbps over a 95 m copper channel. Which category is the appropriate standard choice?

*Difficulty: application*

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>A. Cat 6A — Correct</strong><p>Category 6A supports 10GBASE-T over a 100 m channel.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. Cat 5 — Incorrect</strong><p>Category 5 is not specified for this 10 Gbps reach.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. Cat 5e — Incorrect</strong><p>Category 5e is commonly used for 1000BASE-T.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. Cat 6 — Incorrect</strong><p>10GBASE-T reach on Cat 6 is limited by installation and alien crosstalk, typically up to 55 m.</p></div>



### 6. A 350 m OM3 link is proposed for 10GBASE-SR. What is the concern?

*Difficulty: analysis*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. OM3 is single-mode — Incorrect</strong><p>OM3 is multimode fiber.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>B. The link exceeds the standard OM3 reach — Correct</strong><p>10GBASE-SR supports 300 m on OM3; use a suitable alternative such as OM4 rated for 400 m.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. SR requires coax — Incorrect</strong><p>SR uses optical fiber.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. The link needs PoE — Incorrect</strong><p>Power over Ethernet (PoE) is not carried by ordinary optical fiber.</p></div>



### 7. A factory link crosses an area with severe electromagnetic interference. Endpoints have independent power. Which medium avoids electrical interference?

*Difficulty: application*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. Unshielded twisted pair — Incorrect</strong><p>Copper can pick up interference.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. Shielded twisted pair — Incorrect</strong><p>Shielding reduces interference but does not make copper immune.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>C. Optical fiber — Correct</strong><p>Optical signaling is immune to electromagnetic interference (EMI).</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. Coaxial cable — Incorrect</strong><p>Coax shielding reduces interference but signals remain electrical.</p></div>



### 8. Which distinction explains why single-mode fiber generally supports longer optical links?

*Difficulty: comprehension*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. Single-mode carries electrical pulses — Incorrect</strong><p>Both fiber types carry light.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. Multimode has no cladding — Incorrect</strong><p>Both use core and cladding.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. Single-mode always has a larger core — Incorrect</strong><p>Single-mode typically has a smaller core.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>D. Single-mode avoids intermodal dispersion — Correct</strong><p>Single-mode fiber supports one spatial propagation mode, reducing intermodal pulse spreading.</p></div>



### 9. A dense patch panel needs compact duplex optical connectors with small latches. Which connector is appropriate?

*Difficulty: application*

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>A. LC — Correct</strong><p>LC is a compact optical connector commonly used with pluggable transceivers.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. ST — Incorrect</strong><p>Straight Tip (ST) uses a bayonet coupling.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. F-type — Incorrect</strong><p>F-type is a threaded coaxial connector.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. RJ11 — Incorrect</strong><p>Registered Jack 11 is associated with telephone wiring.</p></div>



### 10. Which connector uses a bayonet-style optical coupling?

*Difficulty: knowledge*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. SC — Incorrect</strong><p>Subscriber Connector (SC) uses push-pull coupling.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>B. ST — Correct</strong><p>Straight Tip (ST) is a twist-lock optical connector.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. LC — Incorrect</strong><p>LC uses a small latch.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. MPO — Incorrect</strong><p>Multi-fiber Push On (MPO) terminates multiple fibers.</p></div>



### 11. A parallel optical link requires multiple fibers in one connector. Which connector family fits?

*Difficulty: application*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. SC simplex — Incorrect</strong><p>A simplex SC terminates one fiber.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. RJ45 — Incorrect</strong><p>The common Ethernet 8P8C connector terminates copper pairs.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>C. MPO — Correct</strong><p>Multi-fiber Push On supports multiple fibers in a single ferrule.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. BNC — Incorrect</strong><p>Bayonet Neill–Concelman (BNC) terminates coax.</p></div>



### 12. A cable modem connects to a threaded coaxial wall outlet. Which connector is normally used?

*Difficulty: application*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. BNC — Incorrect</strong><p>BNC uses a bayonet coupling.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. LC — Incorrect</strong><p>LC is optical.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. RJ11 — Incorrect</strong><p>RJ11 is associated with telephone wiring.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>D. F-type — Correct</strong><p>F-type threaded connectors are common in cable broadband.</p></div>



### 13. Which pairing correctly identifies a legacy coaxial Ethernet connector and a common telephone connector?

*Difficulty: comprehension*

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>A. BNC and RJ11 — Correct</strong><p>BNC was used for legacy coax Ethernet; RJ11 is associated with telephone service.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. LC and SC — Incorrect</strong><p>Both are optical connectors.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. MPO and ST — Incorrect</strong><p>Both are optical connectors.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. RJ45 and F-type — Incorrect</strong><p>RJ45 commonly denotes twisted-pair Ethernet; F-type is coax.</p></div>



### 14. An Ethernet switch accepts an optical module physically, but its label specifies Fibre Channel only. What must be verified before use?

*Difficulty: analysis*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. Only connector color — Incorrect</strong><p>Color does not establish protocol compatibility.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>B. Host support and protocol compatibility — Correct</strong><p>Fibre Channel (FC) and Ethernet modules can share form factors without being interoperable.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. Only cable length — Incorrect</strong><p>Reach alone cannot establish interoperability.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. Only IP subnet — Incorrect</strong><p>IP addressing cannot resolve incompatible physical signaling.</p></div>



### 15. What does the QSFP form factor distinguish from the original SFP form factor?

*Difficulty: comprehension*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. A guaranteed 100 km reach — Incorrect</strong><p>Reach depends on the module and medium.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. A mandatory copper medium — Incorrect</strong><p>QSFP supports optical and copper implementations.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>C. A quad-lane pluggable architecture — Correct</strong><p>Quad Small Form-factor Pluggable (QSFP) uses four lanes in its conventional architecture; supported rates depend on generation.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. A wireless radio standard — Incorrect</strong><p>QSFP is a wired transceiver form factor.</p></div>



### 16. A technician proposes a 10GBASE-LR module at one end and 10GBASE-SR at the other. Both have LC connectors. Why reject the design?

*Difficulty: analysis*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. LC cannot carry 10 Gbps — Incorrect</strong><p>LC is commonly used for 10 Gbps optics.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. Both modules require coax — Incorrect</strong><p>Both are optical modules.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. Ethernet requires identical IP addresses — Incorrect</strong><p>Duplicate IP addresses are not required and can cause conflicts.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>D. Optical wavelength and media specifications differ — Correct</strong><p>LR normally uses 1310 nm single-mode optics; SR normally uses 850 nm multimode optics. Matching connectors is insufficient.</p></div>



### 17. A remote sensor site has no terrestrial broadband and no cellular coverage but a clear sky view. Which access technology is a candidate?

*Difficulty: application*

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>A. Satellite — Correct</strong><p>Satellite can provide connectivity where terrestrial services are unavailable, subject to coverage and installation.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. 802.3 copper to a nonexistent provider — Incorrect</strong><p>A wired link requires reachable infrastructure.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. Local Wi-Fi alone — Incorrect</strong><p>A local wireless LAN does not supply upstream internet.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. Passive DAC — Incorrect</strong><p>DAC is a short wired interconnect.</p></div>



### 18. A mobile field team needs internet access while traveling through areas with carrier coverage. Which access technology is most suitable?

*Difficulty: application*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. Fixed point-to-point fiber — Incorrect</strong><p>Fiber requires fixed physical endpoints.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>B. Cellular broadband — Correct</strong><p>Cellular networks support mobile wide-area connectivity where coverage exists.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. Passive twinax — Incorrect</strong><p>Twinax is a short wired medium.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. Standalone Ethernet switch — Incorrect</strong><p>A switch alone does not provide wide-area access.</p></div>



### 19. Which standards family defines wireless LAN operation rather than wired Ethernet?

*Difficulty: comprehension*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. IEEE 802.3 — Incorrect</strong><p>802.3 defines Ethernet.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. IEEE 802.1Q — Incorrect</strong><p>802.1Q defines bridged networks including VLAN tagging.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>C. IEEE 802.11 — Correct</strong><p>Institute of Electrical and Electronics Engineers (IEEE) 802.11 defines wireless LAN standards.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. IEEE 802.1X — Incorrect</strong><p>802.1X defines port-based network access control.</p></div>



### 20. A deployment specifically requires 6 GHz Wi-Fi operation with 802.11ax clients. Which equipment capability is needed?

*Difficulty: application*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. Wi-Fi 5 only — Incorrect</strong><p>802.11ac operates in 5 GHz.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. 2.4 GHz-only 802.11n — Incorrect</strong><p>This cannot operate in 6 GHz.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. 1000BASE-T only — Incorrect</strong><p>This is wired Ethernet.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>D. Wi-Fi 6E support — Correct</strong><p>Wi-Fi 6E extends 802.11ax operation into permitted 6 GHz spectrum; both endpoints must support it.</p></div>



### 21. A fiber link has intermittent errors after a patch panel change. Optical receive power is below the module specification. What is the best initial physical investigation?

*Difficulty: analysis*

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>A. Inspect and clean connectors, then measure link loss — Correct</strong><p>Contamination, bends or poor connections can increase attenuation; use safe optical inspection and appropriate test equipment.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>B. Increase Ethernet MTU — Incorrect</strong><p>Maximum Transmission Unit (MTU) does not restore optical power.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. Change DNS resolver — Incorrect</strong><p>DNS does not affect optical attenuation.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. Increase DHCP scope — Incorrect</strong><p>Address pool size does not affect optical signal loss.</p></div>



### 22. A ceiling-mounted access point requires both data and power from a compatible switch over one 70 m cable. Which medium is appropriate?

*Difficulty: application*

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>A. Ordinary single-mode fiber — Incorrect</strong><p>Optical fiber alone cannot deliver electrical PoE.</p></div>

<div style="border-left:4px solid #27835C;padding:8px;margin:8px 0"><strong>B. Suitable twisted-pair Ethernet with PoE — Correct</strong><p>Power over Ethernet (PoE) carries power and data over compatible copper cabling; verify power budget and device standard.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>C. Ordinary multimode fiber — Incorrect</strong><p>Optical fiber alone cannot deliver electrical PoE.</p></div>

<div style="border-left:4px solid #C44350;padding:8px;margin:8px 0"><strong>D. Passive optical splitter — Incorrect</strong><p>A splitter distributes optical signals, not Ethernet electrical power.</p></div>

