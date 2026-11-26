import io, os

SOURCES = {
  "finance": {
    "prefix": "Finance",
    "subtitle": "Banks, Microfinance Banks, FinTechs &amp; Insurance",
    "title": "Trusted Branch Continuity, CBN/NDPA-Compliant Segmentation &amp; Dedicated Secondary IT Power Backup.",
    "headache": "Single-link failures, power changeover drops, and unsegmented branch networks freeze ATMs and teller screens, stall customer queues, and create compliance audit risks.",
    "impact": "Lost transaction fees, customer churn in banking halls, regulatory penalties under CBN/NDPA mandates, and multi-vendor finger-pointing during branch downtime.",
    "layers": [
      "High-Availability Connectivity: Dual-link automatic failover (EdgeFiber&#8482; + EdgeWireless&#8482;) ensuring teller workflows, ATMs, and POS gateways never drop.",
      "Dedicated 24/7 Secondary IT Power Backup: Isolated secondary power backup system exclusively for branch IT racks, switches, and ATMs to eliminate changeover reboots.",
      "CBN &amp; NDPA Network Segmentation: Next-Gen Firewall isolation separating core banking and ATM subnets from staff and public Wi-Fi.",
      "Vault &amp; Lobby AI Surveillance: Facial-recognition intelligent monitoring with 60-day local audit archiving across vaults and ATM lobbies.",
      "Encrypted Inter-Branch Intercoms: Zero-cost IP voice calling connecting tellers, branch managers, and head office over isolated voice channels."
    ]
  },
  "healthcare": {
    "prefix": "Health",
    "subtitle": "Hospitals, Diagnostic Centers &amp; Multi-Specialty Clinics",
    "title": "Trusted 24/7 Clinical Uptime for Electronic Medical Records (EMR), Diagnostics &amp; Hospital Security.",
    "headache": "When clinical networks falter or power changeovers reboot hospital switches, EMR servers go unreachable, radiology scan transfers stall, and sensitive wards lose visibility.",
    "impact": "Delayed clinical decision-making, stalled patient admissions and billing revenue, and compromised pharmacy or ICU security oversight.",
    "layers": [
      "Dedicated Clinical Connectivity: High-capacity symmetrical links with automatic wireless failover for instant EMR and PACS diagnostic imaging access.",
      "Dedicated 24/7 Secondary IT Power Backup: Secondary power backup system exclusively supporting hospital servers, clinical switches, Wi-Fi, intercoms, and cameras 24/7.",
      "Isolated Medical Subnets: Strict logical separation keeping clinical data and diagnostic devices insulated from patient and visitor Wi-Fi.",
      "ICU &amp; Pharmacy AI Surveillance: High-definition intelligent camera monitoring across ICUs, pharmacies, reception, and corridors.",
      "Clinical Voice Intercoms: Instant, zero-cost desk-to-desk voice intercoms linking nurse stations, doctors&#8217; consulting rooms, and laboratories."
    ]
  },
  "hospitality": {
    "prefix": "Hotel",
    "subtitle": "Hotels, Resorts &amp; Serviced Apartments",
    "title": "Dead-Zone-Free Guest Wi-Fi Everywhere, Protected Front-Desk Check-Ins &amp; 24/7 Property Security.",
    "headache": "Guest bedroom Wi-Fi dead zones, frozen Property Management System (PMS) terminals during power transitions, and unmonitored corridors ruin guest ratings.",
    "impact": "Poor online hospitality reviews, lost conference and corporate bookings, front-desk billing bottlenecks, and guest security liabilities.",
    "layers": [
      "Property-Wide High-Density Wi-Fi: Seamless wireless roaming from guest rooms and conference halls to outdoor lounges with branded captive portal login.",
      "Dedicated 24/7 Secondary IT Power Backup: Secondary power backup system exclusively for front-desk PMS terminals, core switches, guest Wi-Fi, and surveillance.",
      "Guest &amp; Corporate Isolation: Hardware firewall separation protecting hotel accounting and keycard systems from public guest traffic.",
      "Low-Light Hallway &amp; Perimeter AI CCTV: Continuous high-definition security visibility across corridors, lobbies, car parks, and entry points.",
      "In-Room Guest IP Intercoms: Modern room-to-reception, concierge, and restaurant voice communications with zero call charges."
    ]
  },
  "retail": {
    "prefix": "Retail",
    "subtitle": "Supermarkets, Pharmacy Chains &amp; Quick-Service Restaurants",
    "title": "Instant POS Checkout Processing, Secondary IT Power Backup &amp; Anti-Shrinkage Store Surveillance.",
    "headache": "Power switchover drops and unstable checkout connections cause failed customer transfers and long queues, while camera blind spots fuel inventory shrinkage.",
    "impact": "Abandoned shopping carts at checkout, delayed multi-branch ERP inventory reconciliation, and preventable stock and cash leakage.",
    "layers": [
      "Dedicated Storefront Connectivity: Priority bandwidth engineered for instant POS card/transfer approvals and real-time cloud ERP sync.",
      "Dedicated 24/7 Secondary IT Power Backup: Secondary power backup system exclusively keeping POS checkout switches, payment gateways, and store cameras running 24/7.",
      "Protected Payment VLANs: Dedicated network isolation safeguarding POS payment terminals from back-office or public Wi-Fi traffic.",
      "Anti-Shrinkage AI Surveillance: High-definition intelligent cameras monitoring cash registers, high-value aisles, and stock receiving bays.",
      "Rapid Land-and-Expand Scaling: Add new branches, warehouses, or checkout lanes via a simple one-page addendum with zero upfront CAPEX."
    ]
  },
  "manufacturing": {
    "prefix": "Industry",
    "subtitle": "Factories, Logistics Hubs, Agro-Industrial &amp; Free Trade Zones",
    "title": "Ruggedized Industrial Campus Networking, IT/OT Firewall Isolation &amp; Secondary IT/OT Power Backup.",
    "headache": "Factory heat, dust, vibration, and power transition gaps reset automated production controllers (PLCs/SCADA), spoil raw material batches, and disconnect warehouses.",
    "impact": "Spoiled production batches, costly assembly line restarts, disconnected yard machinery, and cross-network cyber exposure.",
    "layers": [
      "Industrial Campus Fiber &amp; Private Wireless: High-capacity campus fiber, local edge compute cabinets, and wide-area wireless covering yards and warehouses.",
      "Dedicated 24/7 Secondary IT/OT Power Backup: Isolated secondary power backup system keeping industrial switches, PLC/SCADA gateways, and plant networks online through transitions.",
      "IT/OT Convergence Firewalls: Strict segmentation between plant-floor operational technology (OT), corporate IT offices, and staff housing networks.",
      "Thermal &amp; Rugged AI Monitoring: Anti-corrosion and thermal cameras detecting machinery overheating early before breakdowns occur.",
      "Rugged Plant-Floor Intercoms: Weatherproof, noise-resistant IP intercoms connecting assembly lines, control rooms, and loading docks."
    ]
  },
  "government": {
    "prefix": "Gov",
    "subtitle": "Federal &amp; State MDAs, Judiciary &amp; Public Sector Institutions",
    "title": "Zero-Downtime Citizen Portals, Encrypted Inter-Agency Intranets &amp; Full NITDA/NDPA Compliance.",
    "headache": "Public-facing portals and registries suffer downtime during power disruptions, while inter-agency communications face cyber risks and strict compliance mandates.",
    "impact": "Stalled civic service delivery, vulnerability of sensitive government and judicial records, and NITDA/NDPA compliance exposure.",
    "layers": [
      "High-Availability Government Transit: Dedicated symmetrical fiber paired with automatic EdgeWireless&#8482; failover and air-gapped encryption.",
      "Dedicated 24/7 Secondary IT Power Backup: Secondary power backup system exclusively supporting e-government portal servers, core switches, and security archives 24/7.",
      "NITDA &amp; NDPA Compliant Firewalls: Deep-packet inspection and strict logical segmentation separating public portals, judicial vaults, and staff workflows.",
      "Perimeter &amp; Access AI Surveillance: Facial-recognition access monitoring and perimeter cameras with 60-day local audit archiving.",
      "Encrypted Inter-Agency Voice: Secure SIP desk telephony and intercoms for confidential inter-departmental communication."
    ]
  },
  "events": {
    "prefix": "Event",
    "subtitle": "Conventions, Trade Expos, Stadiums &amp; Cultural Festivals",
    "title": "Rapid-Deploy High-Density Crowd Wi-Fi, Priority POS Lanes &amp; Portable Secondary IT Power Backup.",
    "headache": "Standard networks collapse under high-density crowd traffic, stalling ticket validation, vendor POS terminals, and live media broadcast streams.",
    "impact": "Long entry gate bottlenecks, failed merchant sales across exhibition booths, dropped live broadcasts, and crowd-safety blind spots.",
    "layers": [
      "Rapid-Deploy Bonded Backhaul: Multi-link high-capacity event connectivity engineered for thousands of simultaneous attendees and media crews.",
      "Portable 24/7 Secondary IT Power Backup: Self-contained secondary power backup unit exclusively keeping event switches, ticketing gates, POS lanes, and broadcast links live.",
      "4-Sector Traffic Segmentation: Dedicated priority lanes for merchant POS payments, live media encoders, and event ops &#8212; isolated from crowd Wi-Fi.",
      "Live Crowd-Control AI Surveillance: Rapidly deployed high-definition perimeter and crowd-density monitoring cameras.",
      "On-Site Engineering Command: Trusted i-World field engineers stationed on-site throughout your event for real-time management."
    ]
  },
}


def build_section(d):
    items = []
    for i, x in enumerate(d["layers"]):
        label, _, desc = x.partition(":")
        items.append('                <li style="display:flex;gap:12px;align-items:flex-start"><span style="font-family:var(--font-display);color:#B45309;font-weight:600;flex:0 0 24px">0%d</span><span><strong>%s:</strong>%s</span></li>' % (i + 1, label, desc))
    return """
  <section class="band band--surface">
    <div class="wrap">
      <div class="grid12">
        <div class="c6">
          <p class="kicker" style="color:#B45309">The everyday Nigerian HEADACHE</p>
          <h3 class="h3 mt-12" style="max-width:24ch">%(title)s</h3>
          <p class="lead mt-16">%(headache)s</p>
          <div class="panel panel--yellow mt-24">
            <span class="g-eyebrow" style="color:#C2410C">Business impact of downtime</span>
            <p style="margin:.5em 0 0;color:#3D2F07">%(impact)s</p>
          </div>
        </div>
        <div class="c6">
          <div class="panel">
            <span class="g-eyebrow">How %(prefix)sONE&#8482; underwrites 24/7 continuity (5 managed layers)</span>
            <ol class="mt-16" style="padding:0;list-style:none;display:flex;flex-direction:column;gap:12px;margin:0">
%(items)s
            </ol>
            <div class="btn-row mt-24"><a class="g-btn g-btn--filled" href="tel:08000033000">Book the audit &#8212; 0800 003 3000</a><a class="g-btn g-btn--outline" href="/contact.html">Get the proposal in writing</a></div>
          </div>
        </div>
      </div>
    </div>
  </section>
""" % {"items": "\n".join(items), "title": d["title"], "headache": d["headache"], "impact": d["impact"], "prefix": d["prefix"]}


for folder, d in SOURCES.items():
    f = "i-world-one/%s/index.html" % folder
    s = io.open(f, encoding="utf-8").read()
    sec = build_section(d)
    idx = s.rfind("</main>")
    if idx == -1:
        print("NO MAIN", f)
        continue
    s = s[:idx] + sec + s[idx:]
    io.open(f, "w", encoding="utf-8").write(s)
    print("injected into", f)
