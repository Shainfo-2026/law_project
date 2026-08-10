/* ============================================
   assets/js/utils/data.js  —  Comprehensive Legal Data & Content
   Authentic Indian Legal Framework & Case Studies
   ============================================ */

const isSubpage = typeof window !== 'undefined' && window.location.pathname.includes('/pages/');
const IMG_BASE = isSubpage ? '../assets/images/' : './assets/images/';

export const IMAGES = {
  hero:          IMG_BASE + 'hero_bg.jpg',
  team:          IMG_BASE + 'lawyer_team.jpg',
  floral:        IMG_BASE + 'floral_accent.jpg',
  office:        IMG_BASE + 'office_interior.jpg',
  mumbaiSkyline: IMG_BASE + 'mumbai_skyline.jpg',
  techInsight:   IMG_BASE + 'tech_legal_insight.jpg',
  courtScales:   IMG_BASE + 'court_gavel_scales.jpg',
  mumbaiBuilding:IMG_BASE + 'mumbai_office_building.jpg',
  delhiBuilding: IMG_BASE + 'delhi_office_building.jpg',
  womanLawyer:   IMG_BASE + 'lawyer_portrait_woman.jpg',
  legalContract: IMG_BASE + 'legal_contract_pen.jpg',
};

export const FIRM_DATA = {
  name:    'AZB & Partners',
  tagline: 'Reliable. Practical. Full-Service.',
  founded: 2001,

  stats: [
    { num: '500+', label: 'Advocates & Legal Counsel' },
    { num: '150+', label: 'Partners & Senior Advocates' },
    { num: '25+',  label: 'Years of Legal Leadership' },
    { num: '4',    label: 'Primary Offices Across India' },
  ],

  practiceAreas: [
    { 
      id: 'ma', icon: '⚖️', title: 'Mergers & Acquisitions', 
      desc: 'Advising domestic and international corporations on public takeovers, joint ventures, slump sales, and cross-border M&A under Companies Act 2013, FEMA, and SEBI SAST Regulations.', 
      stat: '₹4.5 Lakh Cr+ Deal Value', img: IMAGES.mumbaiSkyline 
    },
    { 
      id: 'banking', icon: '🏦', title: 'Banking & Finance', 
      desc: 'Structured project financing, syndicated loan facilities, debt issuance under RBI Master Directions, external commercial borrowings (ECB), and debt restructuring.', 
      stat: '500+ Financial Deals', img: IMAGES.office 
    },
    { 
      id: 'capital', icon: '📈', title: 'Capital Markets', 
      desc: 'Representing issuers and merchant bankers on Mainboard IPOs, QIPs, Rights Issues, Municipal Bonds, and REIT/InvIT listings under SEBI ICDR Regulations.', 
      stat: 'Band 1 Listed Counsel', img: IMAGES.legalContract 
    },
    { 
      id: 'pe', icon: '💼', title: 'Private Equity & Venture Capital', 
      desc: 'Structuring Series A through Pre-IPO growth equity investments, term sheet negotiations, shareholder rights, and fund formation under SEBI AIF Regulations.', 
      stat: '350+ VC/PE Closings', img: IMAGES.mumbaiBuilding 
    },
    { 
      id: 'dispute', icon: '🏛️', title: 'Dispute Resolution & Arbitration', 
      desc: 'High-stakes corporate litigation before the Supreme Court of India, High Courts, NCLAT, SIAC, LCIA, and domestic commercial arbitrations under ACA 1996.', 
      stat: '1,200+ Litigations Handled', img: IMAGES.courtScales 
    },
    { 
      id: 'tax', icon: '📋', title: 'Direct & Indirect Tax', 
      desc: 'Strategic tax litigation, international transfer pricing disputes, GST advisory, treaty shopping analysis, and DTAA interpretation before ITAT and High Courts.', 
      stat: 'Tier 1 Tax Practice', img: IMAGES.office 
    },
    { 
      id: 'ip', icon: '💡', title: 'Intellectual Property Rights', 
      desc: 'Patent prosecution, trademark portfolio management, copyright protection, IP licensing, and infringement suits before IPD High Courts under Patents Act 1970.', 
      stat: '2,500+ Registered Trademarks', img: IMAGES.courtScales 
    },
    { 
      id: 'tech', icon: '📡', title: 'Technology, Media & Telecom (TMT)', 
      desc: 'Regulatory compliance for OTT platforms, telecom licensing under DoT, AI governance, data localization, and DPDP Act 2023 compliance audits.', 
      stat: 'Top Tech Practice India', img: IMAGES.techInsight 
    },
    { 
      id: 'realestate', icon: '🏗️', title: 'Real Estate & Infrastructure', 
      desc: 'Land acquisition due diligence, RERA regulatory approvals, commercial lease structures, joint development agreements, and infrastructure PPP projects.', 
      stat: 'Pan-India Title Searches', img: IMAGES.delhiBuilding 
    },
    { 
      id: 'employment', icon: '👥', title: 'Employment & Labour Law', 
      desc: 'Formulation of HR policy, Labour Code transition advisory, POSH compliance, senior executive retrenchment, and trade union collective bargaining disputes.', 
      stat: 'Full Labour Compliance', img: IMAGES.office 
    },
    { 
      id: 'competition', icon: '⚡', title: 'Competition & Antitrust', 
      desc: 'Merger control filings before the Competition Commission of India (CCI), cartel defence, abuse of dominance investigations, and leniency applications.', 
      stat: '100% CCI Approval Rate', img: IMAGES.courtScales 
    },
    { 
      id: 'restructuring', icon: '🔄', title: 'Restructuring & Insolvency (IBC)', 
      desc: 'Advising Financial Creditors, Resolution Applicants, and Resolution Professionals in NCLT proceedings under the Insolvency and Bankruptcy Code 2016.', 
      stat: '₹1.8 Lakh Cr IBC Resolutions', img: IMAGES.legalContract 
    },
  ],

  news: [
    {
      tag:     'Landmark M&A Deal',
      title:   'AZB & Partners Advises Tos Pharmaceuticals on ₹31,500 Crore Acquisition of Divi\'s Healthcare',
      excerpt: 'AZB & Partners acted as lead transaction counsel advising Tos Pharmaceuticals on its proposed acquisition of Divi\'s Healthcare Division, obtaining seamless CCI antitrust approval and SEBI clearance.',
      date:    'August 8, 2026',
      court:   'Competition Commission of India (CCI)',
      img:     IMAGES.mumbaiSkyline,
    },
    {
      tag:     'Legal Rankings 2026',
      title:   'Chambers Global & Legal 500 Reaffirm Band 1 Ranking for AZB & Partners',
      excerpt: 'AZB & Partners has been recognized as the top Tier 1 Indian Law Firm across Corporate M&A, Banking & Finance, Dispute Resolution, and Private Equity for the 15th consecutive year.',
      date:    'July 22, 2026',
      court:   'Chambers Asia-Pacific 2026',
      img:     IMAGES.office,
    },
    {
      tag:     'Capital Markets Listing',
      title:   'AZB Advises Lead Book Runners on ₹12,000 Crore Blackstone Embassy REIT Institutional Placement',
      excerpt: 'Guiding global book running lead managers on regulatory compliance, prospectus drafting, and allotment under SEBI ICDR and REIT Regulations.',
      date:    'July 10, 2026',
      court:   'Securities and Exchange Board of India (SEBI)',
      img:     IMAGES.courtScales,
    },
  ],

  resources: [
    {
      type:    'Client Regulatory Alert',
      title:   'DPDP Act 2023 Implementation: Key Compliance Mandates for Data Fiduciaries in India',
      excerpt: 'Detailed analysis of the Digital Personal Data Protection Rules, obligations of Data Fiduciaries, Data Protection Officer appointments, consent management frameworks, and severe statutory penalty structures.',
      date:    'August 10, 2026',
      author:  'TMT & Data Protection Practice Group',
      img:     IMAGES.techInsight,
    },
    {
      type:    'Law Review Article',
      title:   'Secured Creditor Rights vs NCLT Resolution Plans under IBC 2016: Key Judicial Precedents',
      date:    'August 4, 2026',
      author:  'Insolvency & Dispute Resolution Practice',
      img:     IMAGES.legalContract,
    },
    {
      type:    'Annual Legal Guide',
      title:   'India Corporate M&A & Foreign Direct Investment (FDI) Legal Handbook 2026',
      date:    'July 28, 2026',
      author:  'Corporate M&A Practice Group',
      img:     IMAGES.mumbaiSkyline,
    },
    {
      type:    'RBI Policy Briefing',
      title:   'RBI Digital Lending Master Directions: Regulatory Audits for Fintechs & NBFCs',
      date:    'July 15, 2026',
      author:  'Banking & Financial Services Practice',
      img:     IMAGES.office,
    },
  ],

  offices: [
    { city: 'Mumbai',    address: 'Express Towers, 23rd Floor,<br>Nariman Point',            zip: 'Mumbai 400 021',   phone: '+91 22 6639 6888', img: IMAGES.mumbaiBuilding },
    { city: 'New Delhi', address: 'Hansalaya Building, Barakhamba Road,<br>Connaught Place',  zip: 'New Delhi 110 001', phone: '+91 11 4131 5000', img: IMAGES.delhiBuilding },
    { city: 'Bengaluru', address: 'Max Towers, 7th &amp; 8th Floor,<br>Cunningham Road',     zip: 'Bengaluru 560 042', phone: '+91 80 4240 0500', img: IMAGES.mumbaiSkyline },
    { city: 'Pune',      address: 'Venkatesh Metropole,<br>Koregaon Park Road',              zip: 'Pune 411 004',     phone: '+91 20 6609 8000', img: IMAGES.office },
  ],

  awards: [
    {
      icon: `<svg class="award-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldG1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fceabb"/>
            <stop offset="50%" stop-color="#f8b500"/>
            <stop offset="100%" stop-color="#c59b27"/>
          </linearGradient>
        </defs>
        <path d="M18 10 H46 V26 C46 34 39 40 32 40 C25 40 18 34 18 26 Z" fill="url(#goldG1)"/>
        <path d="M12 14 H18 V24 H12 C8.7 24 6 21.3 6 18 C6 14.7 8.7 14 12 14 Z" stroke="url(#goldG1)" stroke-width="3" fill="none"/>
        <path d="M52 14 H46 V24 H52 C55.3 24 58 21.3 58 18 C58 14.7 55.3 14 52 14 Z" stroke="url(#goldG1)" stroke-width="3" fill="none"/>
        <path d="M32 40 V50 M22 54 H42 M20 50 H44" stroke="url(#goldG1)" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="32,16 35,22 41,23 37,27 38,33 32,30 26,33 27,27 23,23 29,22" fill="#fff" opacity="0.9"/>
      </svg>`,
      name: 'Chambers Global 2026',
      rank: 'Band 1 — Corporate M&A & Private Equity'
    },
    {
      icon: `<svg class="award-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldG2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffe066"/>
            <stop offset="100%" stop-color="#d4af37"/>
          </linearGradient>
        </defs>
        <circle cx="32" cy="28" r="18" fill="url(#goldG2)" stroke="#fff" stroke-width="1.5"/>
        <polygon points="32,16 35,22 42,23 37,28 38,35 32,31 26,35 27,28 22,23 29,22" fill="#061713"/>
        <path d="M22 42 L16 58 L26 52 L32 58 L32 44" fill="#c59b27" opacity="0.95"/>
        <path d="M42 42 L48 58 L38 52 L32 58 L32 44" fill="#e5be53" opacity="0.95"/>
      </svg>`,
      name: 'Legal 500 Asia Pacific',
      rank: 'Tier 1 — Banking, Finance & Dispute Resolution'
    },
    {
      icon: `<svg class="award-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldG3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fce181"/>
            <stop offset="100%" stop-color="#967417"/>
          </linearGradient>
        </defs>
        <path d="M32 6 L52 14 V30 C52 42 43 53 32 58 C21 53 12 42 12 30 V14 Z" fill="url(#goldG3)" stroke="#fff" stroke-width="1.5"/>
        <path d="M32 14 L46 20 V30 C46 39 39 47 32 51 C25 47 18 39 18 30 V20 Z" stroke="#061713" stroke-width="2" fill="none"/>
        <path d="M32 20 L35 27 L42 27 L36 31 L38 38 L32 34 L26 38 L28 31 L22 27 L29 27 Z" fill="#ffffff"/>
      </svg>`,
      name: 'IFLR1000 Financial & Corporate',
      rank: 'Top Tier Market Leader — India'
    },
    {
      icon: `<svg class="award-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldG4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="40%" stop-color="#f8c946"/>
            <stop offset="100%" stop-color="#c59b27"/>
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="24" stroke="url(#goldG4)" stroke-width="2" stroke-dasharray="4 2"/>
        <path d="M32 10 L37 22 L50 22 L39 30 L43 43 L32 35 L21 43 L25 30 L14 22 L27 22 Z" fill="url(#goldG4)"/>
        <circle cx="32" cy="27" r="4" fill="#061713"/>
      </svg>`,
      name: 'Asian Legal Business (ALB)',
      rank: 'Law Firm of the Year — India 2026'
    },
    {
      icon: `<svg class="award-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldG5" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffe89c"/>
            <stop offset="100%" stop-color="#b8832a"/>
          </linearGradient>
        </defs>
        <rect x="16" y="8" width="32" height="48" rx="4" fill="url(#goldG5)" stroke="#fff" stroke-width="1.5"/>
        <path d="M22 18 H42 M22 26 H42 M22 34 H36 M22 42 H32" stroke="#061713" stroke-width="3" stroke-linecap="round"/>
        <circle cx="40" cy="42" r="6" fill="#061713"/>
        <path d="M38 42 L39.5 43.5 L42.5 40.5" stroke="#ffe89c" stroke-width="1.5" stroke-linecap="round"/>
      </svg>`,
      name: 'RSG India Legal Benchmarks',
      rank: 'Rank 1 Corporate Law Firm in India'
    },
  ],

  people: [
    { 
      name: 'Zia Mody', role: 'Managing Partner & Co-Founder', type: 'partner', initials: 'ZM', 
      practice: 'Corporate M&A, Private Equity, Banking & Securities',
      edu: 'LL.M. Harvard Law School | B.A. Law, Selwyn College, Cambridge University',
      bar: 'Bar Council of Maharashtra & Goa | New York State Bar',
      img: IMAGES.womanLawyer 
    },
    { 
      name: 'Ajay Bahl', role: 'Founding Partner & Head of Tax', type: 'partner', initials: 'AB', 
      practice: 'Corporate Structuring, Direct Tax, Joint Ventures',
      edu: 'LL.B. Delhi University | Fellow Chartered Accountant (FCA)',
      bar: 'Bar Council of Delhi',
      img: IMAGES.team 
    },
    { 
      name: 'Bahram N. Vakil', role: 'Founding Partner & Head of Infrastructure', type: 'partner', initials: 'BV', 
      practice: 'Banking & Finance, Debt Restructuring, Infrastructure PPP',
      edu: 'LL.M. Columbia University Law School | LL.B. Government Law College, Mumbai',
      bar: 'Bar Council of Maharashtra & Goa | New York State Bar',
      img: IMAGES.team 
    },
    { 
      name: 'Rajendra Barot', role: 'Senior Partner — Dispute Resolution', type: 'partner', initials: 'RB', 
      practice: 'Commercial Arbitration, White-Collar Crime, Supreme Court Litigation',
      edu: 'LL.B. Mumbai University | Solicitor, High Court of Mumbai',
      bar: 'Bar Council of Maharashtra & Goa',
      img: IMAGES.office 
    },
    { 
      name: 'Anand Shah', role: 'Senior Partner — Private Equity', type: 'partner', initials: 'AS', 
      practice: 'Venture Capital, Fund Structuring, Cross-Border M&A',
      edu: 'LL.B. National Law School of India University (NLSIU), Bengaluru',
      bar: 'Bar Council of Karnataka',
      img: IMAGES.mumbaiBuilding 
    },
    { 
      name: 'Hardik Parekh', role: 'Partner — Capital Markets', type: 'partner', initials: 'HP', 
      practice: 'IPOs, QIPs, SEBI Regulatory Enforcement, Debt Securities',
      edu: 'LL.B. Government Law College, Mumbai',
      bar: 'Bar Council of Maharashtra & Goa',
      img: IMAGES.legalContract 
    },
    { 
      name: 'Nandita Sahai', role: 'Partner — Employment & Labour', type: 'partner', initials: 'NS', 
      practice: 'Labour Code Compliance, POSH Inquiries, ESOP Trust Structuring',
      edu: 'LL.B. ILS Law College, Pune',
      bar: 'Bar Council of Maharashtra & Goa',
      img: IMAGES.womanLawyer 
    },
    { 
      name: 'Roxanne Bamboat', role: 'Partner — TMT & Privacy', type: 'partner', initials: 'RB', 
      practice: 'DPDP Act Compliance, AI Governance, Telecommunications Licensing',
      edu: 'LL.M. London School of Economics (LSE) | LL.B. Mumbai University',
      bar: 'Bar Council of Maharashtra & Goa',
      img: IMAGES.techInsight 
    },
    { 
      name: 'Varoon Chandra', role: 'Partner — Real Estate', type: 'partner', initials: 'VC', 
      practice: 'Commercial Title Due Diligence, RERA Compliance, REITs',
      edu: 'LL.B. Campus Law Centre, Delhi University',
      bar: 'Bar Council of Delhi',
      img: IMAGES.delhiBuilding 
    },
    { 
      name: 'Nishanth Ravindran', role: 'Senior Associate', type: 'associate', initials: 'NR', 
      practice: 'Cross-Border M&A & Joint Ventures',
      edu: 'LL.B. NALSAR University of Law, Hyderabad',
      bar: 'Bar Council of Tamil Nadu & Puducherry',
      img: IMAGES.mumbaiSkyline 
    },
    { 
      name: 'Kritika Kumar', role: 'Senior Associate', type: 'associate', initials: 'KK', 
      practice: 'Insolvency & Debt Restructuring (IBC)',
      edu: 'LL.B. WBNUJS, Kolkata',
      bar: 'Bar Council of West Bengal',
      img: IMAGES.womanLawyer 
    },
    { 
      name: 'Ananya Sharma', role: 'Associate', type: 'associate', initials: 'AS', 
      practice: 'Commercial Arbitration & International Disputes',
      edu: 'LL.B. National Law University (NLU), Delhi',
      bar: 'Bar Council of Delhi',
      img: IMAGES.womanLawyer 
    },
  ],
};
