import { subject, unit, topic } from './builder'

export const cn = subject(
  'cn',
  {
    name: 'Computer Networks',
    fullName: 'Computer Networks & Protocols',
    code: 'MCA-105',
    semester: 3,
    credits: 3,
    faculty: 'Prof. N. Bhatt',
    accent: 'cyan',
    icon: 'Network',
    description:
      'Layered models, TCP/IP behaviour and the security basics that show up in every "what happens when you type a URL" question.',
    tags: ['OSI', 'TCP/IP', 'Routing', 'Security'],
    popular: false
  },
  [
    unit('cn-u1', 1, 'Layering & the OSI Model', [
      topic('cn-u1-t1', 'OSI vs TCP/IP', 'Seven layers, four layers and what each is responsible for.', {
        important: true,
        paragraphs: [
          'The OSI model has seven layers: physical, data link, network, transport, session, presentation and application. TCP/IP collapses session/presentation into the application layer, giving four practical layers.',
          'Encapsulation wraps data with headers at each layer downward; decapsulation strips them upward. Each header is addressed to the peer layer on the remote host, not the layer below.'
        ],
        points: [
          'Data link = frames and MAC; network = packets and IP; transport = segments and ports.',
          'A switch operates at layer 2, a router at layer 3, a load balancer often at layer 4 or 7.',
          'MTU fragmentation happens at layer 3; TCP handles it via MSS instead.'
        ],
        faqs: [
          { q: 'Why does the real world use TCP/IP and teach OSI?', a: 'OSI is a clean conceptual reference; TCP/IP is the deployed implementation. Mapping between them is the useful skill.', important: true }
        ]
      })
    ]),
    unit('cn-u2', 2, 'Data Link & MAC', [
      topic('cn-u2-t1', 'Error detection & CSMA/CD', 'CRC, parity and media access control.', {
        paragraphs: [
          'Error detection adds redundancy: parity catches single-bit flips, checksums catch more, and CRC catches burst errors with a polynomial division.',
          'CSMA/CD listens before transmitting, detects collisions and backs off exponentially. Modern switched full-duplex Ethernet removes collisions entirely, so CSMA/CD is largely historical.'
        ],
        points: [
          'CRC with a generator of degree r detects all burst errors up to r bits.',
          'Binary exponential backoff doubles the contention window after each collision.',
          'Sliding window protocols trade bandwidth-delay product against buffer size.'
        ],
        faqs: [
          { q: 'Stop-and-wait vs sliding window?', a: 'Stop-and-wait sends one frame and waits for an ACK; a sliding window pipelines up to W frames, dramatically improving throughput on high-latency links.' }
        ]
      })
    ]),
    unit('cn-u3', 3, 'Network Layer & Routing', [
      topic('cn-u3-t1', 'IPv4, subnetting & NAT', 'Addressing, CIDR and private ranges.', {
        important: true,
        paragraphs: [
          'IPv4 addresses are 32 bits. Classless inter-domain routing (CIDR) splits the address into a network prefix and host bits, and subnetting borrows host bits to create subnets.',
          'NAT lets many private hosts share one public address by rewriting source ports, which is why the private ranges 10/8, 172.16/12 and 192.168/16 are not routable on the internet.'
        ],
        points: [
          '/24 → 256 addresses, 254 usable; /30 → 4 addresses, 2 usable.',
          'Subnet mask ANDed with the address yields the network id.',
          'NAT complicates inbound connections — hence port forwarding and STUN.'
        ],
        faqs: [
          { q: 'How many usable hosts in a /26?', a: '26 network bits leave 6 host bits → 64 addresses, minus network and broadcast = 62 usable.', important: true }
        ]
      }),
      topic('cn-u3-t2', 'Routing algorithms', 'Distance vector, link state and BGP basics.', {
        paragraphs: [
          'Distance-vector protocols (RIP) share whole routing tables with neighbours and iterate Bellman-Ford; they suffer count-to-infinity unless split horizon or poison reverse is used.',
          'Link-state protocols (OSPF) flood topology information so every router builds the same graph and runs Dijkstra. BGP is path-vector and chooses routes by policy rather than distance.'
        ],
        points: [
          'RIP max hop count is 15 — infinity is 16.',
          'OSPF converges faster and scales better inside an AS.',
          'BGP exchanges prefixes plus AS paths between autonomous systems.'
        ],
        faqs: [
          { q: 'IGP vs EGP?', a: 'Interior gateway protocols route inside one organisation (OSPF, IS-IS); exterior protocols route between organisations (BGP).' }
        ]
      })
    ]),
    unit('cn-u4', 4, 'Transport Layer', [
      topic('cn-u4-t1', 'TCP handshake & flow control', 'Three-way handshake, congestion control and retransmission.', {
        important: true,
        paragraphs: [
          'TCP establishes a connection with SYN → SYN-ACK → ACK, negotiating initial sequence numbers and options. Sequence numbers give reliability; acknowledgements plus retransmission give recovery.',
          'Flow control prevents overwhelming the receiver via the advertised window. Congestion control adapts to the network: slow start doubles cwnd per RTT until ssthresh, then congestion avoidance increases linearly, and loss triggers fast recovery or timeout reset.'
        ],
        points: [
          'UDP is connectionless, unordered, unreliable and low overhead — choose it for latency-sensitive media.',
          'TCP head-of-line blocking motivates QUIC over UDP.',
          'TIME_WAIT lasts 2×MSL to absorb duplicate segments.'
        ],
        faqs: [
          { q: 'Why a three-way handshake and not two?', a: 'Both sides must agree on sequence numbers and confirm the other is ready; two messages cannot confirm the client received the server\'s ISN.', important: true },
          { q: 'What is slow start?', a: 'cwnd begins small and doubles each RTT until it reaches ssthresh, ramping up utilisation without instantly flooding the network.' }
        ]
      })
    ]),
    unit('cn-u5', 5, 'Application Layer & Security', [
      topic('cn-u5-t1', 'DNS, HTTP & TLS', 'Resolution, request lifecycle and the TLS handshake.', {
        important: true,
        paragraphs: [
          'DNS resolves names hierarchically: stub resolver → recursive resolver → root → TLD → authoritative. Caching at each level with TTLs keeps the system fast.',
          'HTTP is a request/response text protocol; HTTP/2 multiplexes streams over one TCP connection, and HTTP/3 moves to QUIC. TLS wraps the connection with a handshake that authenticates the server certificate and derives symmetric session keys.'
        ],
        points: [
          'Recursive queries push work to the resolver; iterative queries return referrals.',
          'TLS 1.3 reduces the handshake to one round trip.',
          'HSTS forces HTTPS after the first visit; it cannot protect that first hop.'
        ],
        faqs: [
          { q: 'What happens when you type a URL?', a: 'DNS resolution → TCP handshake → TLS handshake → HTTP request → server response → render. Naming each step with its protocol is the expected answer.', important: true },
          { q: 'Symmetric or asymmetric encryption for bulk data?', a: 'Asymmetric only exchanges keys and authenticates; bulk data uses fast symmetric ciphers with those keys.' }
        ]
      })
    ])
  ]
)
