/**
 * Section 05 — Networking & Infrastructure content.
 * Topology, live-looking CLI transcripts and the administration toolkit.
 */

export interface TopologyNode {
  id: string;
  label: string;
  sub: string;
  detail: string;
  tier: "wan" | "core" | "distribution" | "access";
}

export interface TopologyVlan {
  id: string;
  vlan: string;
  label: string;
  subnet: string;
  detail: string;
  icon: "workstation" | "server" | "wifi";
}

export const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: "wan",
    label: "ISP WAN Uplink",
    sub: "Fiber / Ethernet · PPPoE client",
    detail:
      "Single carrier uplink terminated as a PPPoE client interface with a /32 address, MTU 1480 and a standby static route for the backup link.",
    tier: "wan",
  },
  {
    id: "core",
    label: "MikroTik RouterOS Core",
    sub: "PPPoE Server / L2TP VPN / QoS",
    detail:
      "RouterOS handles address allocation, PPPoE service for subscribers, L2TP/IPsec remote access, firewall filter rules and simple-queue bandwidth management per VLAN and per client.",
    tier: "core",
  },
  {
    id: "switch",
    label: "L2/L3 Managed Switch (24-Port)",
    sub: "802.1Q trunks · VLAN 10/20/30",
    detail:
      "Downlink ports are access ports in their service VLAN; uplinks carry 802.1Q trunks with an explicit allowed-VLAN list. Storm control and port security are enabled on every access port.",
    tier: "distribution",
  },
];

export const VLAN_LIST: TopologyVlan[] = [
  {
    id: "vlan10",
    vlan: "VLAN 10",
    label: "Workstations",
    subnet: "10.10.10.0/24",
    detail:
      "Office and reception PCs. DHCP from the RouterOS pool, DNS pointing at the domain controller, and a shared 40 Mbit simple queue with per-client limits.",
    icon: "workstation",
  },
  {
    id: "vlan20",
    vlan: "VLAN 20",
    label: "Windows Server 2019 — AD DS",
    subnet: "10.10.20.0/24",
    detail:
      "Domain controller, DNS, DHCP reservations and file services. Only VLAN 10 and the management host may reach TCP/53, 88, 135, 389, 445 and 636.",
    icon: "server",
  },
  {
    id: "vlan30",
    vlan: "VLAN 30",
    label: "Enterprise Wi-Fi APs",
    subnet: "10.10.30.0/24",
    detail:
      "CAPsMAN-managed access points with a corporate 802.1X SSID and a segregated guest SSID; guest traffic is NATed and rate-limited away from internal subnets.",
    icon: "wifi",
  },
];

export const NETWORK_TAGS = [
  "MikroTik RouterOS",
  "PPPoE Server",
  "VLAN Segmentation",
  "L2TP / IPsec VPN",
  "Bandwidth Queues",
  "Firewall Filter",
  "Windows Server 2019",
  "Active Directory DS",
  "Group Policy",
  "DNS & DHCP",
  "Hardware Diagnostics",
  "Mobile Firmware Flashing",
];

/* ------------------------------------------------------------------ */
/* CLI diagnostic console                                              */
/* ------------------------------------------------------------------ */

export interface CliSession {
  id: string;
  label: string;
  host: string;
  system: "MikroTik RouterOS" | "Windows Server 2019";
  prompt: string;
  blocks: { cmd: string; out: string[]; note?: string }[];
}

export const CLI_SESSIONS: CliSession[] = [
  {
    id: "mikrotik",
    label: "RouterOS Diagnostics",
    host: "RZ-CORE-01",
    system: "MikroTik RouterOS",
    prompt: "[admin@RZ-CORE-01] > ",
    blocks: [
      {
        cmd: "/interface print",
        out: [
          "Flags: X - disabled, R - running, D - dynamic, B - busy",
          " 0  R  name=ether1        type=ether           mtu=1500   running  comment=\"ISP WAN UPLINK\"",
          " 1  R  name=vlan10        type=vlan            mtu=1500   running  comment=\"WORKSTATIONS\"",
          " 2  R  name=vlan20        type=vlan            mtu=1500   running  comment=\"AD DC / SERVER\"",
          " 3  R  name=vlan30        type=vlan            mtu=1500   running  comment=\"ENTERPRISE WI-FI\"",
          " 4  R  name=bridge-lan    type=bridge          mtu=1500   running  comment=\"LAN BRIDGE\"",
          " 5  R  name=pppoe-out1    type=pppoe-client    mtu=1480   running  comment=\"PPPOE UPLINK\"",
          " 6  R  name=l2tp-dynamic  type=l2tp-in         mtu=1450   running  comment=\"REMOTE STAFF\"",
        ],
      },
      {
        cmd: "/ip pool print",
        out: [
          " #   NAME        RANGES                 TOTAL-USAGE  USED",
          " 0   workstations 10.10.10.10-10.10.10.200   191        47",
          " 1   wifi-clients 10.10.30.50-10.10.30.240   191        83",
          " 2   pppoe-subs   10.200.0.2-10.200.15.254   57341      112",
        ],
      },
      {
        cmd: "/ip firewall filter print where chain=forward",
        out: [
          " 0   ;;; block guest -> internal subnets",
          "      chain=forward action=drop src-address=10.10.30.0/24 dst-address=10.10.20.0/24",
          "",
          " 1   ;;; allow workstation -> DC (AD/DNS/SMB)",
          "      chain=forward action=accept src-address=10.10.10.0/24 dst-address=10.10.20.5",
          "      protocol=tcp dst-port=53,88,135,389,445,636,3268",
          "",
          " 2   ;;; drop all other established-invalid",
          "      chain=forward action=drop connection-state=invalid",
          "",
          " 3   ;;; default drop after NAT + VPN hairpin rules",
          "      chain=forward action=drop connection-state=!established",
        ],
        note: "Default-deny forward chain: only documented service flows are accepted.",
      },
      {
        cmd: "/queue simple print",
        out: [
          " 0 name=vl10-workstations target=10.10.10.0/24 max-limit=40M/20M burst-limit=60M/30M",
          " 1 name=vl20-server        target=10.10.20.0/24 max-limit=100M/100M priority=1",
          " 2 name=vl30-wifi          target=10.10.30.0/24 max-limit=25M/25M  burst-threshold=30M/30M",
          " 3 name=guest-portal       target=10.10.31.0/24 max-limit=6M/6M    pcq-rate=1M",
        ],
      },
      {
        cmd: "/ping 8.8.8.8 size=56 interface=pppoe-out1 count=4",
        out: [
          "SEQ HOST                                     SIZE TTL TIME       STATUS",
          "  0 8.8.8.8                                    56 117 12ms345us  sent=1 received=1 packet-loss=0% rtt=12ms345us",
          "  1 8.8.8.8                                    56 117 11ms102us  sent=2 received=2 packet-loss=0% rtt=11ms723us",
          "  2 8.8.8.8                                    56 117 13ms540us  sent=3 received=3 packet-loss=0% rtt=12ms310us",
          "  3 8.8.8.8                                    56 117 11ms880us  sent=4 received=4 packet-loss=0% rtt=12ms213us",
          "                                                 current-24-hour-rate=3M132K",
        ],
        note: "Zero loss and sub-15 ms RTT across the PPPoE uplink.",
      },
    ],
  },
  {
    id: "windows",
    label: "AD / DNS Verification",
    host: "RZ-DC01",
    system: "Windows Server 2019",
    prompt: "PS C:\\> ",
    blocks: [
      {
        cmd: "Get-ADDomainController -Filter * | fl Name,OperatingSystem,IPv4Address,IsGlobalCatalog",
        out: [
          "Name               : RZ-DC01",
          "OperatingSystem    : Windows Server 2019 Standard",
          "IPv4Address        : 10.10.20.5",
          "IsGlobalCatalog    : True",
          "Domain             : rozel.local",
          "Forest             : rozel.local",
          "Site               : Default-First-Site-Name",
        ],
      },
      {
        cmd: "dcdiag /test:advertising /test:sysvolcheck /test:dns /v:c",
        out: [
          "Running initial DCDIAG reported server: RZ-DC01",
          "Doing test: Advertising",
          "    RZ-DC01 ................................. passed test Advertising",
          "Doing test: FrsEvent / SysVolCheck",
          "    RZ-DC01 ................................. passed test SysVolCheck",
          "Doing test: DNS",
          "    RZ-DC01 ................................. passed test DNS",
          "    Allocation repeated 0 errors. Logical check of DNS completed",
          "An explicit test summary: 0 fail, 12 pass",
        ],
        note: "DC is advertising SRV records and replicating SYSVOL cleanly.",
      },
      {
        cmd: "Resolve-DnsName rozel.local -Type SOA | fl",
        out: [
          "Name       : rozel.local",
          "Type       : SOA",
          "MasterName : RZ-DC01.rozel.local",
          "MailAddress: hostmaster.rozel.local",
          "SerialNumber : 2026021407",
          "ZoneScavengeSecs : 600",
        ],
      },
      {
        cmd: "Get-ADComputer -Filter * -Properties LastLogonDate | Sort LastLogonDate -Desc | select -First 4 Name,LastLogonDate",
        out: [
          "Name        LastLogonDate",
          "----        -------------",
          "WS-FRONT-01 2/14/2026 9:41:07 AM",
          "WS-DESIGN-04 2/14/2026 9:12:55 AM",
          "RZ-NAS-01   2/14/2026 8:58:31 AM",
          "WS-ACCOUNTS 2/13/2026 6:04:12 PM",
        ],
      },
      {
        cmd: "gpresult /r /scope computer",
        out: [
          "COMPUTER SETTINGS",
          "    CN=Default Domain Policy,CN=Policies,CN=System,DC=rozel,DC=local",
          "    CN=Workstation Baseline,CN=Policies,CN=System,DC=rozel,DC=local",
          "    CN=Password Policy 180d,CN=Policies,CN=System,DC=rozel,DC=local",
          "    CN=BitLocker & Audit Logging,CN=Policies,CN=System,DC=rozel,DC=local",
          "    The policy was reapplied at: 2/14/2026 9:41:02 AM",
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Toolkit                                                            */
/* ------------------------------------------------------------------ */

export interface ToolkitItem {
  name: string;
  desc: string;
  category: "Routing" | "Directory" | "Testing" | "Physical";
}

export const TOOLKIT: ToolkitItem[] = [
  {
    name: "MikroTik WinBox",
    desc: "Day-to-day RouterOS administration, interface and firewall supervision, live traffic graphs.",
    category: "Routing",
  },
  {
    name: "RouterOS Scripting",
    desc: "Scheduled backups, interface-watchdog failover, netwatch e-mail alerts, dynamic DNS updates.",
    category: "Routing",
  },
  {
    name: "PPPoE & L2TP/IPsec",
    desc: "Subscriber authentication pools, MTU tuning, remote-access VPN with firewall-scoped access.",
    category: "Routing",
  },
  {
    name: "Windows Server 2019 — AD DS / GPO",
    desc: "Domain controller deployment, OU design, delegated administration, Group Policy baselines.",
    category: "Directory",
  },
  {
    name: "DNS · DHCP · File Services",
    desc: "Reverse zones, scoped DHCP with reservations, shared folder and NTFS permission design.",
    category: "Directory",
  },
  {
    name: "VLAN Subnetting",
    desc: "Address planning, 802.1Q trunk design, inter-VLAN routing and default-deny segmentation.",
    category: "Directory",
  },
  {
    name: "Throughput Testing",
    desc: "iPerf3 client/server runs, RouterOS traffic generation, queue and bottleneck verification.",
    category: "Testing",
  },
  {
    name: "Packet & Protocol Analysis",
    desc: "Wireshark captures for DHCP, PPPoE discovery, SMB and replication fault tracing.",
    category: "Testing",
  },
  {
    name: "Hardware & Firmware Diagnostics",
    desc: "POST/RAM and storage health testing, RJ-45 termination, mobile flashing and unlocking.",
    category: "Physical",
  },
];
