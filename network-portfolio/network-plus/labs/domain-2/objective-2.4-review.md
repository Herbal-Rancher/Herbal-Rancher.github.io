# Objective 2.4 — Physical installations
Independent practice material aligned to N10-009 objectives version 5.0.
## Technical reference

- Main distribution frame (MDF) aggregates building links; intermediate distribution frame (IDF) serves local areas.
- Rack units measure height (1U = 1.75 inches); also verify depth, load, rails, locks and service clearance.
- Patch panels organize copper runs; fiber distribution panels protect optical terminations. Respect bend radius and strain relief.
- UPS provides backup power; PDU distributes power. Apparent power VA = voltage × current; real watts = VA × power factor. Check both ratings and runtime.
- Match port-side intake/exhaust to aisle design. Monitor equipment inlet temperature, humidity and condensation risk. Use qualified, code-compliant fire protection.

[Interactive implementation lab](implementation-lab.html)

## Question review

### Which facility typically aggregates building distribution connections?
Difficulty: comprehension
- **Incorrect: IDF serving one floor** — An intermediate distribution frame serves a local area.
- **Incorrect: Workstation outlet** — An outlet is an endpoint connection.
- **Incorrect: Desktop patch cord** — A patch cord is a cable, not a distribution facility.
- **Correct: MDF** — The main distribution frame aggregates distribution links.

### A new floor requires local access switches connected by fiber to the main equipment room. What should be installed?
Difficulty: application
- **Incorrect: Second unrelated internet gateway** — An internet gateway is not required for floor distribution.
- **Correct: IDF** — An intermediate distribution frame provides local distribution.
- **Incorrect: Only a fiber patch cord** — A cord alone cannot house distribution equipment.
- **Incorrect: Desktop hub at every desk** — Desktop hubs do not provide structured distribution.

### What is the height of one rack unit (1U)?
Difficulty: knowledge
- **Incorrect: 1 inch** — One inch is not the rack unit standard.
- **Correct: 1.75 inches** — One rack unit is 1.75 inches.
- **Incorrect: 19 inches** — 19 inches commonly describes nominal rack mounting width.
- **Incorrect: 2 inches** — Two inches is not the standard.

### A 42U rack has 30U occupied. A new 4U UPS and two 2U switches are planned. How many U remain?
Difficulty: application
- **Incorrect: 12U** — 12U is the initial free space.
- **Correct: 4U** — 42 minus 30 minus 4 minus 4 equals 4.
- **Incorrect: 2U** — 2U is one switch height.
- **Incorrect: 8U** — 8U is the new equipment total.

### A 2U server fits the available rack height but protrudes behind the rack. What was overlooked?
Difficulty: analysis
- **Correct: Rack depth and rail clearance** — Equipment depth and mounting clearance must be checked separately.
- **Incorrect: Patch panel port count** — Port count does not determine server depth.
- **Incorrect: Rack unit height only** — Height already fits.
- **Incorrect: VLAN allocation** — VLANs do not determine physical fit.

### Switches exhaust hot air toward their ports while the rack design expects intake there. What should be checked?
Difficulty: application
- **Incorrect: Switch MAC table** — MAC tables do not affect airflow orientation.
- **Incorrect: Patch cable color** — Cable color does not reverse airflow.
- **Correct: Airflow orientation and supported fan options** — Port-side airflow must match aisle design.
- **Incorrect: DHCP lease duration** — Lease duration is unrelated.

### What is the purpose of a copper patch panel?
Difficulty: comprehension
- **Incorrect: Route packets between subnets** — Routing requires active network equipment.
- **Correct: Terminate and organize permanent cabling** — A patch panel provides organized passive termination.
- **Incorrect: Convert AC voltage** — Voltage conversion requires power equipment.
- **Incorrect: Provide battery backup** — A UPS provides battery backup.

### A building backbone has multiple fiber strands requiring protected termination and patching. Which component fits?
Difficulty: application
- **Incorrect: Copper RJ45 patch panel** — Copper panels terminate copper media.
- **Incorrect: Wireless controller** — Controllers manage APs.
- **Incorrect: Rack PDU** — PDUs distribute power.
- **Correct: Fiber distribution panel** — Fiber panels protect and organize optical terminations.

### A network closet is accessible to unrelated staff. Which physical control is appropriate?
Difficulty: application
- **Incorrect: Higher switch port speed** — Port speed does not prevent tampering.
- **Incorrect: Longer DHCP lease** — Leases do not restrict physical access.
- **Incorrect: Hidden SSID** — SSID hiding does not secure a closet.
- **Correct: Lockable rack and controlled room access** — Physical locks restrict equipment access.

### Which device provides temporary power during utility failure?
Difficulty: comprehension
- **Incorrect: Patch panel** — Copper panels are passive cabling components.
- **Correct: UPS** — An uninterruptible power supply provides stored-energy backup.
- **Incorrect: Basic PDU** — A basic PDU distributes existing power.
- **Incorrect: Fiber distribution panel** — Fiber panels are passive optical components.

### Which device distributes electrical power to multiple rack devices?
Difficulty: comprehension
- **Correct: PDU** — A power distribution unit supplies multiple outlets.
- **Incorrect: Wireless controller** — A controller manages wireless devices.
- **Incorrect: Patch panel** — A patch panel distributes cable connections.
- **Incorrect: Fiber tray** — A fiber tray organizes optical cable.

### A 120 V load draws 8 A at unity power factor. What is its real power?
Difficulty: application
- **Incorrect: 15 W** — 15 is voltage divided by current.
- **Incorrect: 128 W** — 128 is an invalid sum of unlike units.
- **Correct: 960 W** — 120 times 8 equals 960 W at unity power factor.
- **Incorrect: 120 W** — 120 is voltage, not power.

### Three devices consume 200 W, 350 W and 150 W. What total real power must be supported?
Difficulty: application
- **Incorrect: 350 W** — 350 is only one device.
- **Incorrect: 500 W** — 500 omits part of the load.
- **Incorrect: 850 W** — 850 double counts 150 W.
- **Correct: 700 W** — The loads sum to 700 W.

### A UPS is rated 1000 VA and 600 W. The planned load is 700 W at unity power factor. Is it suitable?
Difficulty: analysis
- **Incorrect: Yes, because 700 is below 1000 VA** — VA capacity does not override watt capacity.
- **Correct: No, the watt rating is exceeded** — Both watt and VA ratings must be respected.
- **Incorrect: Yes, if connected through a PDU** — A PDU does not increase UPS capacity.
- **Incorrect: Yes, because unity power factor removes limits** — Unity power factor does not remove ratings.

### A 230 V-only device is planned for a 120 V outlet. What is required before connection?
Difficulty: application
- **Incorrect: Connect to a passive patch panel** — Patch panels are not power converters.
- **Incorrect: Increase network bandwidth** — Bandwidth does not affect voltage.
- **Correct: Verify compatible supply and equipment rating** — Voltage compatibility must be established safely.
- **Incorrect: Use any plug adapter** — A plug adapter does not necessarily convert voltage.

### A UPS supports the load but runtime is too short for shutdown. What should be evaluated?
Difficulty: analysis
- **Incorrect: Only rack width** — Rack width does not determine runtime.
- **Incorrect: Only outlet count** — Outlet count does not establish stored energy.
- **Correct: Battery capacity and manufacturer runtime curve** — Runtime depends on load and battery characteristics.
- **Incorrect: Only switch VLAN count** — VLAN count is unrelated.

### A dual-power-supply server needs resilience to one PDU failure. Which design fits?
Difficulty: application
- **Incorrect: One cord disconnected** — One cord removes redundancy.
- **Correct: Separate appropriately rated A and B power paths** — Independent paths reduce common failure exposure.
- **Incorrect: Both cords on one PDU** — One PDU remains a shared failure point.
- **Incorrect: Both cords on one outlet splitter** — A splitter shares a failure point.

### A rack overheats despite normal room temperature. What should be inspected?
Difficulty: analysis
- **Correct: Equipment inlet temperature and airflow recirculation** — Local recirculation can raise inlet temperatures.
- **Incorrect: DHCP reservations** — Reservations do not affect cooling.
- **Incorrect: Fiber connector polish only** — Connector polish does not explain rack-wide heat.
- **Incorrect: DNS resolver response** — DNS is unrelated to heat.

### Empty rack spaces allow hot exhaust to return to the intake side. Which remedy fits?
Difficulty: application
- **Incorrect: Remove all rack doors without assessment** — Removing doors may disrupt designed airflow.
- **Incorrect: Increase switch speed** — Speed does not seal gaps.
- **Correct: Install appropriate blanking panels** — Blanking panels help limit recirculation.
- **Incorrect: Disable temperature monitoring** — Monitoring should remain enabled.

### Why is very low humidity a concern in equipment rooms?
Difficulty: comprehension
- **Incorrect: Guaranteed condensation** — Condensation depends on dew point and surfaces.
- **Incorrect: Automatic optical attenuation** — Low humidity does not automatically attenuate fiber.
- **Incorrect: Higher DHCP utilization** — DHCP is unrelated.
- **Correct: Electrostatic discharge risk** — Dry conditions increase static discharge risk.

### A cold equipment surface is below the room air dew point. What risk arises?
Difficulty: analysis
- **Incorrect: VLAN hopping** — VLAN hopping is unrelated.
- **Incorrect: Electrostatic discharge only** — Static is not the principal dew-point risk.
- **Correct: Condensation** — Moisture can condense on surfaces below dew point.
- **Incorrect: Power factor correction** — Power factor correction is unrelated.

### A server room requires fire protection. What is the appropriate design approach?
Difficulty: application
- **Incorrect: Disable required sprinklers** — Disabling required protection is unsafe.
- **Incorrect: Rely only on a temperature alert** — Alerts do not suppress fires.
- **Correct: Use a code-compliant system designed by qualified specialists** — Fire protection must account for codes, equipment and life safety.
- **Incorrect: Select an agent without occupancy review** — Agent selection requires occupancy and safety assessment.

### A rack installation needs future expansion. What should be reserved?
Difficulty: application
- **Incorrect: Only rack height** — Height alone ignores power and cooling.
- **Incorrect: Only switch port labels** — Labels do not provide capacity.
- **Incorrect: Only IP addresses** — Address space alone is insufficient.
- **Correct: Rack space, power, cooling and cable capacity** — Growth requires multiple physical resources.

### A cable is sharply bent at a fiber panel and optical loss rises. What should be checked?
Difficulty: analysis
- **Correct: Manufacturer bend-radius limits and routing** — Excessive bending can increase optical loss.
- **Incorrect: DHCP scope** — Address allocation does not affect optical loss.
- **Incorrect: PDU voltage** — Voltage does not explain bend-related loss.
- **Incorrect: Rack unit numbering** — Rack numbering does not change bend radius.

### A heavy UPS must be installed in a rack. Which practice is appropriate?
Difficulty: application
- **Incorrect: Support it with patch cords** — Patch cords cannot support equipment.
- **Incorrect: Ignore rack anchoring** — Anchoring and load limits matter.
- **Incorrect: Mount it at the top regardless of rating** — Top-heavy loading can increase tipping risk.
- **Correct: Follow manufacturer mounting instructions and place heavy equipment low where suitable** — Proper mounting and low placement improve stability.

### A technician finds a rack PDU near its rated load before adding equipment. What is the next step?
Difficulty: analysis
- **Incorrect: Assume more sockets mean more capacity** — Outlet count is not electrical capacity.
- **Incorrect: Ignore the rating if the UPS is larger** — UPS size does not override PDU limits.
- **Incorrect: Add an outlet splitter immediately** — A splitter does not increase capacity.
- **Correct: Assess circuit and PDU capacity before adding load** — All upstream and distribution ratings must be respected.

### A rack has 12U free but a planned device needs 14U. What is required?
Difficulty: application
- **Incorrect: Install it in 12U by removing rails** — Removing required rails is unsafe and does not create height.
- **Correct: Reallocate space or use another suitable rack** — The device requires adequate mounting space.
- **Incorrect: Use a larger patch cable** — Cable size does not create space.
- **Incorrect: Increase supply voltage** — Voltage does not create rack space.

### What does MDF stand for?
Difficulty: knowledge
- **Incorrect: Managed device fabric** — This is not the defined expansion.
- **Incorrect: Media distribution frequency** — This is not the defined expansion.
- **Incorrect: Modular data firewall** — This is not the defined expansion.
- **Correct: Main distribution frame** — MDF is the main distribution frame.

### A floor loses connectivity when its single uplink to the MDF fails. Which physical design change addresses that failure domain?
Difficulty: analysis
- **Incorrect: Larger UPS only** — Backup power does not repair a failed link.
- **Correct: Redundant appropriately designed uplinks** — Redundant paths can preserve connectivity after one link failure.
- **Incorrect: Higher room humidity** — Humidity does not restore connectivity.
- **Incorrect: Additional patch labels only** — Labels aid maintenance but do not add paths.

### A technician must trace a permanent copper run from a desk to the closet. What documentation is most useful?
Difficulty: application
- **Incorrect: UPS runtime chart** — Runtime charts concern power.
- **Correct: Cable map and patch panel labels** — Cable maps and labels identify termination points.
- **Incorrect: Wireless channel plan** — Channel plans concern RF.
- **Incorrect: Fire suppression inspection record** — Fire records do not map cables.

### An equipment room alarm reports rising inlet temperature after a fan failure. What should be prioritized?
Difficulty: analysis
- **Correct: Follow thermal incident procedure and restore cooling safely** — Cooling failure threatens equipment and requires controlled response.
- **Incorrect: Disable the alarm** — Disabling alarms hides risk.
- **Incorrect: Increase workload** — Higher workload may increase heat.
- **Incorrect: Change DNS records** — DNS changes do not restore cooling.

### A metered PDU reports 6 A at 120 V. What is the apparent power?
Difficulty: application
- **Incorrect: 126 VA** — 126 incorrectly adds unlike quantities.
- **Incorrect: 20 VA** — 20 is voltage divided by current.
- **Incorrect: 720 W regardless of power factor** — Real watts depend on power factor.
- **Correct: 720 VA** — Voltage times current gives 720 VA.

### Two redundant power supplies connect to separate PDUs that share one upstream circuit. What remains?
Difficulty: analysis
- **Incorrect: No need for load planning** — Capacity planning remains necessary.
- **Incorrect: Complete electrical independence** — Separate PDUs alone do not ensure independence.
- **Correct: A common upstream failure point** — A shared circuit can disable both paths.
- **Incorrect: Guaranteed doubled runtime** — Runtime depends on backup design.

### A fiber distribution panel is installed in a busy closet. Which practice protects connections?
Difficulty: application
- **Incorrect: Leave unused connectors exposed** — Exposure invites contamination.
- **Incorrect: Pull cables tightly around corners** — Tight bends can cause loss or damage.
- **Correct: Use proper strain relief, dust protection and labeling** — Proper handling protects optical terminations.
- **Incorrect: Clean connectors with ordinary clothing** — Clothing can contaminate connectors.

### A new rack fits the floor plan but blocks equipment service access. What should be revised?
Difficulty: analysis
- **Incorrect: DHCP options** — DHCP does not create clearance.
- **Incorrect: SSID names** — SSID naming does not create clearance.
- **Incorrect: Switch routing protocol** — Routing does not change physical access.
- **Correct: Placement and required front/rear service clearance** — Installation must allow safe maintenance and airflow.