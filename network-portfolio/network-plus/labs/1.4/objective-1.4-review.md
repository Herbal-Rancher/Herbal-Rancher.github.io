# Objective 1.4 — Ports, protocols, services and traffic types

Independent Network+ N10-009 development draft. Based on the scope of the supplied CompTIA objectives, version 5.0; explanations are independently authored technical learning material.

## Service reference

| Service | Conventional port / transport | Purpose |
|---|---|---|
| FTP — File Transfer Protocol | TCP 20/21 | Active data/control; passive data uses negotiated ports |
| SFTP — SSH File Transfer Protocol | TCP 22 | Encrypted file transfer over SSH |
| SSH — Secure Shell | TCP 22 | Secure remote administration |
| Telnet | TCP 23 | Unencrypted terminal |
| SMTP — Simple Mail Transfer Protocol | TCP 25 | Mail relay |
| DNS — Domain Name System | UDP/TCP 53 | Name resolution; TCP also used for fallback and zone transfers |
| DHCP — Dynamic Host Configuration Protocol | UDP 67/68 | IPv4 server/client address configuration |
| TFTP — Trivial File Transfer Protocol | UDP 69 initially | Simple file transfer; negotiated transfer ports |
| HTTP — Hypertext Transfer Protocol | TCP 80 | Web traffic |
| NTP — Network Time Protocol | UDP 123 | Clock synchronization |
| SNMP — Simple Network Management Protocol | UDP 161/162 | Polling/notifications |
| LDAP — Lightweight Directory Access Protocol | TCP 389 | Directory access; StartTLS possible |
| HTTPS — Hypertext Transfer Protocol Secure | TCP 443; HTTP/3 uses UDP 443 | Encrypted web traffic |
| SMB — Server Message Block | TCP 445 | File and resource sharing |
| Syslog | UDP 514 traditionally | Event logging; secure variants exist |
| SMTP submission | TCP 587 | Authenticated mail submission, commonly STARTTLS |
| LDAPS — LDAP over TLS | TCP 636 | Implicit TLS directory access |
| SQL Server — Structured Query Language Server | TCP 1433 | Conventional Microsoft SQL Server default instance |
| RDP — Remote Desktop Protocol | TCP/UDP 3389 | Remote desktop |
| SIP — Session Initiation Protocol | TCP/UDP 5060; TCP 5061 with TLS | Call signaling, separate from media |

The supplied exam outline labels 587 SMTPS; technically 587 is message submission, commonly with STARTTLS, while implicit TLS submission commonly uses 465. Ports are defaults, not proof of application identity.

## IP protocols and traffic types

TCP (Transmission Control Protocol) provides ordered reliable byte-stream delivery; UDP (User Datagram Protocol) provides datagrams without built-in delivery guarantees. ICMP (Internet Control Message Protocol) carries diagnostics and control messages. GRE (Generic Routing Encapsulation) uses IP protocol 47. IPsec (Internet Protocol Security) includes AH (Authentication Header, IP protocol 51), ESP (Encapsulating Security Payload, IP protocol 50), and IKE (Internet Key Exchange, commonly UDP 500 and 4500 for NAT traversal). IP protocol numbers are not transport ports.

Unicast targets one destination; multicast targets a subscribed group; anycast routes to one instance of a shared address; IPv4 broadcast targets a broadcast domain. IPv6 does not use broadcast.

## Practical verification

- Windows: `Test-NetConnection server.example -Port 443` tests TCP reachability, not application health.
- Linux: `ss -tuln` lists local listening TCP and UDP sockets; `dig +tcp example.com` tests DNS over TCP.
- Wireshark display filters: `tcp.port == 443`, `udp.port == 53`, `icmp`, `ip.proto == 47`. A port match alone does not establish the application protocol.
- Compare source and destination ports, transport protocol, firewall direction and state before changing rules. Use authorized lab systems.

## Question review

### 1. An administrator permits TCP 21 to an active-mode FTP server. Login succeeds but directory listings fail. Which additional flow should be investigated?

Difficulty: application

- **A. Server TCP 20 data connection — Correct:** Active File Transfer Protocol (FTP) normally initiates its data connection from server TCP 20.
- **B. UDP 69 — Incorrect:** Trivial File Transfer Protocol (TFTP) is a separate protocol.
- **C. TCP 22 — Incorrect:** Secure Shell (SSH) and SFTP use this port, not classic FTP data.
- **D. TCP 25 — Incorrect:** Simple Mail Transfer Protocol (SMTP) transports mail.


### 2. A partner requires encrypted file transfers using an existing SSH service. Which protocol should be selected?

Difficulty: application

- **A. Telnet — Incorrect:** Telnet provides remote terminal access without native encryption.
- **B. SFTP — Correct:** SSH File Transfer Protocol (SFTP) uses the SSH transport, normally TCP 22.
- **C. TFTP — Incorrect:** TFTP does not provide native encryption or authentication.
- **D. FTP — Incorrect:** Classic FTP transmits credentials and data without encryption.


### 3. A firewall permits TCP 23 for switch administration. Which replacement provides encrypted command-line access?

Difficulty: application

- **A. TCP 3389 — Incorrect:** Remote Desktop Protocol (RDP) typically provides graphical remote access.
- **B. UDP 161 — Incorrect:** Simple Network Management Protocol (SNMP) supports monitoring and management queries.
- **C. TCP 22 — Correct:** Secure Shell (SSH) encrypts remote terminal sessions.
- **D. TCP 443 — Incorrect:** HTTPS supports secure web management, not the requested SSH terminal.


### 4. An email server can resolve recipient MX records but cannot connect to external mail exchangers on TCP 25. Which service is directly affected?

Difficulty: analysis

- **A. DNS resolution — Incorrect:** Domain Name System (DNS) already returned the MX records.
- **B. SMB file sharing — Incorrect:** Server Message Block (SMB) uses TCP 445 for modern direct-hosted sharing.
- **C. NTP synchronization — Incorrect:** Network Time Protocol (NTP) normally uses UDP 123.
- **D. SMTP server-to-server delivery — Correct:** Simple Mail Transfer Protocol (SMTP) normally relays mail between servers on TCP 25.


### 5. Small DNS queries succeed through a firewall, but a truncated UDP response is followed by failed TCP connections to the resolver. What rule is missing?

Difficulty: analysis

- **A. TCP 53 — Correct:** DNS clients can retry over TCP 53 after a truncated UDP response.
- **B. UDP 67 — Incorrect:** DHCP server traffic is unrelated to DNS fallback.
- **C. TCP 389 — Incorrect:** Lightweight Directory Access Protocol (LDAP) queries directory services.
- **D. TCP 80 — Incorrect:** Hypertext Transfer Protocol (HTTP) is not conventional DNS fallback.


### 6. A packet capture shows a new IPv4 client sending UDP from port 68 to port 67. What is the client attempting?

Difficulty: application

- **A. TFTP download — Incorrect:** Initial TFTP requests target UDP 69.
- **B. DHCP address configuration — Correct:** Dynamic Host Configuration Protocol (DHCP) clients use UDP 68 and servers use UDP 67.
- **C. DNS name resolution — Incorrect:** Conventional DNS queries target port 53.
- **D. SNMP polling — Incorrect:** SNMP polling normally targets UDP 161.


### 7. A boot client sends a TFTP read request to UDP 69 and receives a response from a different server UDP port. A strict firewall drops the response. What explains this?

Difficulty: analysis

- **A. TFTP upgrades to SSH — Incorrect:** TFTP has no such automatic upgrade.
- **B. The response must always originate on UDP 69 — Incorrect:** Only the initial request targets the well-known TFTP port.
- **C. TFTP uses transfer identifiers for the data exchange — Correct:** TFTP begins on UDP 69 but the server selects a transfer identifier, represented by a UDP port, for the transfer.
- **D. TFTP switches to TCP 20 — Incorrect:** TCP 20 is associated with active FTP, not TFTP.


### 8. A web application redirects HTTP requests to HTTPS. The redirect arrives but the browser cannot establish the new connection. Which destination port should be checked?

Difficulty: application

- **A. TCP 80 — Incorrect:** The initial HTTP request already succeeded.
- **B. TCP 636 — Incorrect:** LDAPS protects directory traffic, not ordinary web browsing.
- **C. UDP 123 — Incorrect:** NTP synchronizes clocks.
- **D. TCP 443 — Correct:** Conventional HTTPS over TCP uses destination port 443.


### 9. Several devices report incorrect time, causing log correlation problems. Which outbound service should be permitted to the designated time server?

Difficulty: application

- **A. UDP 123 — Correct:** Network Time Protocol (NTP) synchronizes clocks using UDP 123.
- **B. UDP 514 — Incorrect:** Traditional syslog transports log messages rather than synchronizing clocks.
- **C. UDP 162 — Incorrect:** SNMP notifications report events.
- **D. TCP 53 — Incorrect:** DNS resolves names but does not synchronize clocks.


### 10. A monitoring server successfully polls switches but never receives their unsolicited SNMP traps. Which inbound destination port on the monitoring server should be checked?

Difficulty: analysis

- **A. TCP 445 — Incorrect:** SMB is for file and resource sharing.
- **B. UDP 162 — Correct:** SNMP traps normally target UDP 162 on the notification receiver.
- **C. UDP 161 — Incorrect:** UDP 161 is normally the agent polling destination.
- **D. UDP 123 — Incorrect:** NTP is for time synchronization.


### 11. A directory client is configured for LDAP over TLS from connection establishment, not StartTLS. Which destination port is conventional?

Difficulty: application

- **A. TCP 443 — Incorrect:** HTTPS is secure web traffic.
- **B. TCP 587 — Incorrect:** Port 587 is email submission.
- **C. TCP 636 — Correct:** LDAPS uses implicit Transport Layer Security (TLS) on TCP 636.
- **D. TCP 389 — Incorrect:** LDAP normally uses 389; StartTLS can upgrade that connection but is excluded here.


### 12. A Windows client can ping a file server and resolve its name but cannot access a modern SMB share. Which destination port should be checked?

Difficulty: application

- **A. TCP 3389 — Incorrect:** RDP provides remote desktop access.
- **B. TCP 1433 — Incorrect:** This is the conventional Microsoft SQL Server default-instance port.
- **C. TCP 22 — Incorrect:** SSH provides secure remote access and related services.
- **D. TCP 445 — Correct:** Direct-hosted Server Message Block (SMB) uses TCP 445.


### 13. A router is configured to send traditional UDP syslog to a collector. Which inbound destination port should the collector allow?

Difficulty: application

- **A. UDP 514 — Correct:** Traditional syslog commonly uses UDP 514.
- **B. UDP 162 — Incorrect:** SNMP traps use UDP 162.
- **C. UDP 161 — Incorrect:** SNMP polling targets UDP 161.
- **D. UDP 69 — Incorrect:** TFTP initial requests target UDP 69.


### 14. An employee configures an email client for authenticated message submission with STARTTLS. Which conventional port is appropriate?

Difficulty: application

- **A. TCP 636 — Incorrect:** LDAPS is secure directory access.
- **B. TCP 587 — Correct:** SMTP message submission commonly uses TCP 587 with STARTTLS.
- **C. TCP 25 — Incorrect:** Port 25 is primarily used for server-to-server SMTP relay.
- **D. TCP 443 — Incorrect:** HTTPS is web traffic, not conventional SMTP submission.


### 15. A database application cannot connect to a Microsoft SQL Server default instance configured for its standard static TCP port. Which port should be checked?

Difficulty: application

- **A. TCP 389 — Incorrect:** LDAP supports directory access.
- **B. TCP 3389 — Incorrect:** RDP supports remote desktops.
- **C. TCP 1433 — Correct:** Microsoft SQL Server commonly uses TCP 1433 for a default instance configured with the standard port.
- **D. TCP 445 — Incorrect:** SMB supports file sharing.


### 16. A help desk needs to permit conventional Windows Remote Desktop connections over TCP to a managed host. Which destination port applies?

Difficulty: application

- **A. TCP 22 — Incorrect:** SSH is a secure terminal protocol.
- **B. TCP 23 — Incorrect:** Telnet is an unencrypted terminal protocol.
- **C. TCP 1433 — Incorrect:** Microsoft SQL Server commonly uses this port.
- **D. TCP 3389 — Correct:** Remote Desktop Protocol (RDP) conventionally uses port 3389 and can also use UDP.


### 17. A VoIP phone registers successfully using SIP over TLS, but calls have no audio. Which conclusion is most appropriate?

Difficulty: analysis

- **A. Investigate negotiated media flows separately — Correct:** Session Initiation Protocol (SIP) signaling over TLS commonly uses TCP 5061; audio commonly uses separate Real-time Transport Protocol (RTP) flows.
- **B. Open only TCP 5061 again — Incorrect:** Successful registration already demonstrates signaling connectivity; media may use other ports.
- **C. Replace SIP with DNS — Incorrect:** DNS resolves names and cannot carry call signaling or audio by itself.
- **D. Assume all voice uses TCP 5060 — Incorrect:** SIP signaling and media are distinct; 5060 is conventional non-TLS SIP signaling.


### 18. A host responds to TCP 443 connections but not to ping. Which explanation is consistent with the evidence?

Difficulty: analysis

- **A. HTTPS requires ICMP echo replies — Incorrect:** HTTPS does not require successful ping.
- **B. ICMP echo may be filtered — Correct:** Internet Control Message Protocol (ICMP) echo is independent of TCP service reachability.
- **C. All IP traffic is blocked — Incorrect:** Successful TCP connections disprove this.
- **D. Ping uses TCP 443 — Incorrect:** Ping normally uses ICMP echo, not TCP ports.


### 19. Which transport provides ordered delivery and retransmission of lost data as part of the transport protocol?

Difficulty: comprehension

- **A. ICMP — Incorrect:** ICMP carries control and diagnostic messages.
- **B. GRE — Incorrect:** Generic Routing Encapsulation (GRE) encapsulates packets rather than providing reliable delivery.
- **C. TCP — Correct:** Transmission Control Protocol (TCP) provides a reliable ordered byte stream.
- **D. UDP — Incorrect:** User Datagram Protocol (UDP) does not provide built-in retransmission or ordering.


### 20. A live telemetry application tolerates occasional missing samples but wants to avoid transport-level retransmission delays. Which transport best matches?

Difficulty: application

- **A. TCP — Incorrect:** TCP retransmits missing data and delivers an ordered stream.
- **B. ICMP — Incorrect:** ICMP is not a general application transport.
- **C. AH — Incorrect:** Authentication Header (AH) provides IPsec integrity and authentication, not application transport.
- **D. UDP — Correct:** User Datagram Protocol (UDP) sends datagrams without built-in retransmission.


### 21. A GRE tunnel fails through a firewall that permits TCP and UDP port 47. Which change is needed?

Difficulty: analysis

- **A. Permit IP protocol number 47 — Correct:** Generic Routing Encapsulation (GRE) is IP protocol 47, not TCP or UDP port 47.
- **B. Permit TCP port 47 only — Incorrect:** GRE does not use a TCP port.
- **C. Permit UDP port 47 only — Incorrect:** GRE does not use a UDP port.
- **D. Permit ICMP echo only — Incorrect:** ICMP echo does not carry GRE tunnel traffic.


### 22. An IPsec design requires confidentiality for protected payloads. Which component should be configured with encryption?

Difficulty: application

- **A. GRE — Incorrect:** GRE encapsulates traffic without native encryption.
- **B. ESP — Correct:** Encapsulating Security Payload (ESP) can provide encryption and integrity depending on configuration.
- **C. AH — Incorrect:** Authentication Header (AH) provides integrity and authentication but not confidentiality.
- **D. IKE — Incorrect:** Internet Key Exchange (IKE) negotiates security associations and keys rather than encrypting user payloads itself.


### 23. Which IPsec component authenticates protected packet contents without encrypting them and covers selected immutable IP header fields?

Difficulty: comprehension

- **A. IKE — Incorrect:** IKE negotiates keys and security associations.
- **B. TCP — Incorrect:** TCP provides reliable transport, not cryptographic packet authentication.
- **C. AH — Correct:** Authentication Header (AH) provides integrity and data-origin authentication without encryption.
- **D. ESP — Incorrect:** ESP can provide integrity but does not authenticate the outer IP header in the same way.


### 24. An IPsec peer behind NAT begins IKE negotiation on UDP 500 and then attempts UDP 4500, which is blocked. Which feature explains the port change?

Difficulty: analysis

- **A. GRE encapsulation — Incorrect:** GRE uses IP protocol 47.
- **B. AH encryption — Incorrect:** AH does not encrypt payloads and is generally incompatible with address translation.
- **C. DNS fallback — Incorrect:** DNS fallback typically uses TCP 53.
- **D. NAT traversal — Correct:** Network Address Translation traversal (NAT-T) commonly uses UDP 4500 to carry IKE and UDP-encapsulated ESP.


### 25. A video source must send one stream to subscribed receivers across a multicast-enabled network rather than separate streams to each. Which traffic type fits?

Difficulty: application

- **A. Multicast — Correct:** Multicast delivers traffic to a subscribed group.
- **B. Unicast — Incorrect:** Unicast addresses a single destination per packet.
- **C. Broadcast — Incorrect:** Broadcast targets all hosts in the local broadcast domain.
- **D. Anycast — Incorrect:** Anycast routes traffic to one selected instance of a shared address.


### 26. A global DNS service advertises the same IP address from multiple sites so routing selects one reachable preferred instance. Which traffic type is this?

Difficulty: application

- **A. Ordinary single-site unicast — Incorrect:** Single-site unicast lacks the shared multi-location address described.
- **B. Anycast — Correct:** Anycast uses a shared destination address advertised from multiple locations; routing selects a path.
- **C. Multicast — Incorrect:** Multicast delivers to a group of receivers rather than one selected instance.
- **D. Broadcast — Incorrect:** Broadcast targets all hosts in a local broadcast domain.


### 27. An IPv4 host sends an initial DHCP Discover to 255.255.255.255 before obtaining an address. Which traffic type is used?

Difficulty: application

- **A. Multicast — Incorrect:** Multicast uses a group address, not the limited broadcast address.
- **B. Anycast — Incorrect:** Anycast selects one instance of a shared address.
- **C. Broadcast — Correct:** The limited IPv4 broadcast address targets the local broadcast domain.
- **D. Unicast — Incorrect:** Unicast targets one specific destination.


### 28. A workstation sends a TCP connection request to one file server's unique IP address. Which traffic type is represented?

Difficulty: comprehension

- **A. Multicast — Incorrect:** Multicast addresses a group.
- **B. Broadcast — Incorrect:** Broadcast addresses all hosts in a broadcast domain.
- **C. Anycast — Incorrect:** Anycast requires a shared address reachable through multiple instances, not the unique server address described.
- **D. Unicast — Correct:** Unicast delivers packets to an individual destination address.


### 29. A capture shows TCP SYN to destination 443 from source 53124, then SYN-ACK from source 443 to destination 53124. What does this indicate?

Difficulty: analysis

- **A. A server response to a client ephemeral port — Correct:** The client selected a temporary source port; the server replies from its HTTPS listening port.
- **B. Two unrelated HTTPS servers — Incorrect:** The reversed address and port pair is consistent with a single connection handshake.
- **C. A DNS zone transfer — Incorrect:** Conventional DNS zone transfers use TCP 53.
- **D. A UDP exchange — Incorrect:** SYN and SYN-ACK are TCP flags.


### 30. Which conventional port is used for SIP signaling without TLS?

Difficulty: knowledge

- **A. 636 — Incorrect:** LDAPS commonly uses TCP 636.
- **B. 5060 — Correct:** Session Initiation Protocol (SIP) commonly uses TCP or UDP 5060 without TLS.
- **C. 5061 — Incorrect:** SIP over TLS commonly uses TCP 5061.
- **D. 587 — Incorrect:** SMTP message submission commonly uses TCP 587.

