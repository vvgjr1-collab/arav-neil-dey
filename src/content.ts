/**
 * All site copy lives here. Facts come from Arav's CV; the boAt and Tata.ev
 * figures come from the final decks for those projects, and the Everpaw
 * figures from Arav's individual report.
 */

export const person = {
  name: 'Arav Neil Dey',
  role: 'Brand & Marketing',
  location: 'Mumbai, India',
  email: 'aravneil@icloud.com',
  phone: '+91 75063 39898',
  availability: 'Open to opportunities · Mid-2027',
  /** Put a photo in /public and set e.g. './arav.jpg'. Empty shows the bow and arrow. */
  portrait: '',
  resume: './documents/arav-neil-dey-resume.pdf',
}

/** The project folders under the cover. `focus` is the image's object-position. */
export const folders = [
  { slug: 'bare', label: 'BARE', line: 'An intimacy brand with nothing to hide', image: './work/bare-pack.jpg', focus: '45% 50%' },
  { slug: 'boat', label: 'boAt', line: 'An audio brand that rarely mentions sound', image: './work/boat-wave.jpg', focus: '50% 50%' },
  { slug: 'tata-ev', label: 'Tata.ev', line: 'How to sell 200,000 electric cars in a year', image: './work/tata-home.jpg', focus: '45% 50%' },
  { slug: 'everpaw', label: 'Everpaw', line: 'Pet insurance, offered by the vet you trust', image: './shadows/cat.jpg', focus: '50% 88%' },
  { slug: 'gilded-paw', label: 'The Gilded Paw', line: 'Building a luxury brand for pets', image: './shadows/marvel.jpg', focus: '40% 86%' },
]

/** Four sides of Arav, as shadows on a sunlit wall. The idea and captions are his; `name` picks the drawing in Shadow.tsx. */
export const shadows = [
  {
    title: 'Archer',
    text: 'National silver medallist, under-19, at the ISSO National Games in 2022.',
    name: 'archer',
    alt: 'Shadow of three arrows in a quiver on a sunlit wall',
  },
  {
    title: 'Diplomat, in rehearsal',
    text: 'Model UN awards at Harvard, Doon School and VMUN. Chaired NATO at SISMUN, and a G20 summit.',
    name: 'diplomat',
    alt: 'Shadow of three table flags on a sunlit wall',
  },
  {
    title: 'Marvel’s human',
    text: 'He is our golden retriever, and first tester for The Gilded Paw.',
    name: 'marvel',
    alt: 'Shadow of a sitting retriever, panting, on a sunlit wall',
  },
  {
    title: 'Brand builder',
    text: 'Co-created BARE, from the first survey to the packaging. Now shaping The Gilded Paw.',
    name: 'builder',
    alt: 'Shadow of a shopping bag and swing tag on a sunlit wall',
  },
] as const

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Selected Work' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const facts = [
  ['Degree', 'BA International Studies'],
  ['Minor', 'Marketing'],
  ['University', 'FLAME University'],
  ['Graduating', 'May 2027'],
  ['Based in', 'Mumbai, India'],
]

/** The About section's idea: the same skill under two names. */
export const translations = [
  ['Soft power', 'Luxury branding'],
  ['Public opinion', 'Consumer behaviour'],
  ['Blocs and publics', 'Research and segmentation'],
  ['National narrative', 'Positioning and storytelling'],
  ['Statecraft', 'Entrepreneurship'],
]

export type Role = {
  no: string
  company: string
  title: string
  place: string
  dates: string
  points: string[]
  featured?: boolean
}

export const roles: Role[] = [
  {
    no: '01',
    company: 'Star Hypermarket Ltd',
    title: 'Marketing Intern, Tata Group',
    place: 'Mumbai',
    dates: 'June 2026 – September 2026',
    points: [
      'Conducted customer calls and surveys to develop two core consumer personas.',
      'Wrote 100+ StarQuik app push notifications, all published live. Curiosity-led hooks and timing drove sales.',
      'Analysed six quick-commerce competitors to inform messaging.',
      'Developed ad-monetisation pitch decks for FMCG brands and Tata Neu.',
    ],
  },
  {
    no: '02',
    company: 'Pawsome Love',
    title: 'Co-Founder & Director',
    place: 'Mumbai',
    dates: '2026 – Present',
    featured: true,
    points: [
      'Leading brand strategy, marketing and design for a pre-launch pet products company.',
      'Developing The Gilded Paw, a luxury vertical focused on premium pet beds.',
    ],
  },
  {
    no: '03',
    company: 'Organisation for Research on China and Asia',
    title: 'Research Intern, ORCA',
    place: 'Pune',
    dates: 'October 2025 – December 2025',
    points: [
      'Wrote daily newsletters and analytical briefs covering policy, economic and media developments.',
      'Tracked narratives across authoritative media sources to identify emerging trends and implications.',
      'Each day came down to deciding what mattered and saying it clearly. It is the discipline I now bring to reading a market.',
    ],
  },
]

export type CaseStudy = {
  headline: string
  intro: string
  sections: { title: string; body: string[]; list?: string[] }[]
  chart?: { title: string; note: string; unit: string; rows: { label: string; value: number; accent?: boolean }[] }
  /** Files in /public, e.g. { src: './work/bare-pack.jpg', alt: '…' } */
  images?: { src: string; alt: string; width: number; height: number; caption?: string; half?: boolean }[]
  /** Opens the page, above the text. */
  cover?: { src: string; alt: string; width: number; height: number }
  /** Brand colours, shown as a strip. */
  palette?: { name: string; hex: string; light?: boolean }[]
  credit: string
}

export type Project = {
  slug: 'bare' | 'boat' | 'tata-ev' | 'gilded-paw' | 'everpaw'
  no: string
  title: string
  category: string
  description: string
  scope: string[]
  /** The original deck or report, a PDF in /public/documents. */
  document?: { href: string; label: string; detail: string }
  /** Add this to give a project its own page; the link appears by itself. */
  caseStudy?: CaseStudy
}

export const boatAttributes = [
  { label: 'Design', value: 68 },
  { label: 'Lifestyle and identity', value: 52 },
  { label: 'Pop culture', value: 40 },
  { label: 'Swag and style', value: 40 },
  { label: 'Battery life', value: 32 },
  { label: 'Bass and sound quality', value: 20, accent: true },
  { label: 'Price', value: 4 },
]

/** One square on the page is 1,000 cars. */
export const tataChannels = [
  { id: 'dealers', label: 'EV-ready dealers', cars: 186_600, squares: 187 },
  { id: 'pods', label: 'Tata.ev pods', cars: 5_400, squares: 5 },
  { id: 'fleet', label: 'Fleet, sold direct', cars: 8_000, squares: 8 },
]

/** Everpaw's Year 1 forecast: new policies a month, and how many come from vet clinics. */
export const everpawMonths = [
  { month: 'April', clinics: 30, total: 58 },
  { month: 'May', clinics: 90, total: 172 },
  { month: 'June', clinics: 150, total: 288 },
  { month: 'July', clinics: 236, total: 438 },
  { month: 'August', clinics: 338, total: 612 },
  { month: 'September', clinics: 454, total: 936 },
  { month: 'October', clinics: 585, total: 1167 },
  { month: 'November', clinics: 660, total: 1616 },
  { month: 'December', clinics: 720, total: 1576 },
  { month: 'January', clinics: 780, total: 1955 },
  { month: 'February', clinics: 840, total: 1777 },
  { month: 'March', clinics: 885, total: 2202 },
]

export const projects: Project[] = [
  {
    slug: 'bare',
    no: '01',
    title: 'BARE',
    category: 'Brand strategy, consumer research, brand identity',
    description:
      'Co-created BARE, a sexual wellness challenger brand to Durex, and took it from first survey to social campaign.',
    scope: [
      'Research with 100+ respondents',
      'Consumer segmentation',
      'Competitor benchmarking',
      'Brand positioning',
      'Visual identity',
      'Packaging',
      'Social media campaign',
    ],
    caseStudy: {
      headline: 'Condom brands talk about sex. We built one that talks about closeness.',
      intro:
        'BARE is a concept brand for couples who feel the category isn’t speaking to them. We took it from a first survey to the box, and then to the posts that would launch it.',
      cover: { src: './work/bare-pack.jpg', width: 1259, height: 768, alt: 'BARE boxes in ivory, blush and chocolate on a bedside table' },
      palette: [
        { name: 'Ivory', hex: '#e7d0a9' },
        { name: 'Blush', hex: '#c78974' },
        { name: 'Choco brown', hex: '#534130', light: true },
      ],
      sections: [
        {
          title: 'What people told us',
          body: [
            'We surveyed more than 100 people. 80% of the women felt unrepresented by existing brands. 70% of respondents said brands speak to sex but not intimacy, and 65% preferred discreet packaging.',
          ],
        },
        {
          title: 'Who it is for',
          body: [
            'Not Durex loyalists, who cost too much to convert. We chose the people who buy Durex without caring, and those who need one good reason to switch.',
          ],
        },
        {
          title: 'What we made of it',
          body: [
            'A box you don’t have to hide. Matte, soft-cornered and led by type, it is quiet enough for a bedside table and good-looking enough to stay there.',
          ],
        },
        {
          title: 'How it speaks',
          body: ['To couples, where the category speaks to men. One post shares a cricket win. The other hands the purchase to her.'],
        },
      ],
      images: [
        { src: './work/bare-who.jpg', width: 1600, height: 900, alt: 'BARE wordmark over the shadow of two hands meeting on a warm wall' },
        { src: './work/bare-india.jpg', width: 975, height: 880, half: true, alt: 'BARE social post: India won, the whole country felt it together' },
        { src: './work/bare-she.jpg', width: 952, height: 880, half: true, alt: 'BARE social post: she picked it, good choice' },
      ],
      credit: 'Team of five, FLAME University. A concept brand made as an academic project. Not on sale, and not affiliated with Durex.',
    },
  },
  {
    slug: 'boat',
    no: '02',
    title: 'boAt',
    category: 'Marketing analytics, brand research',
    description:
      'A content analysis of one year of boAt brand messaging, coded post by post to see what the audio brand really talks about.',
    scope: [
      'Brand communication analysis',
      'Content categorisation across seven attributes',
      'Cohen’s kappa for inter-coder agreement',
    ],
    caseStudy: {
      headline: 'An audio brand that mostly talks about design.',
      intro:
        'Which product attributes does boAt emphasise most in its campaigns? We coded 50 posts from a year of messaging to find out, then asked what the brand should do about it.',
      sections: [
        {
          title: 'Method',
          body: [
            'We sampled 50 posts from September 2025 to September 2026: 21 Reels and Shorts, 17 long-form YouTube videos and 12 static posts. Each was scored 1 or 0 on seven attributes, four functional and three emotional.',
            'Three teammates piloted the codebook first, which showed that “lifestyle” and “swag” overlapped. We tightened both definitions before the main coding.',
          ],
        },
        {
          title: 'Reliability',
          body: [
            'I was one of two coders on the full sample. We agreed on 330 of 350 decisions, a pooled Cohen’s kappa of 0.878, and settled the other 20 together.',
          ],
        },
        {
          title: 'What we found',
          body: [
            'Design appeared in 68% of posts. Sound quality, the reason headphones exist, appeared in 20%. Format mattered too: Reels sold design, YouTube added swag, and static posts sold identity.',
          ],
        },
        {
          title: 'What we recommended',
          body: [],
          list: [
            'Close the sound gap: make an explicit audio claim in, say, one post in four.',
            'Watch the reliance on pop culture. It is borrowed equity, so build brand-owned distinctiveness beside it.',
            'Keep price rare on purpose. It suits premium positioning, but leaves budget buyers no way in.',
            'Give each format a job, and add a product proof point to static posts.',
          ],
        },
        {
          title: 'Companion study',
          body: [
            'The same project included an SPSS survey of 129 student cyclists at FLAME, using ANOVA, chi-square and Kruskal-Wallis tests. One result was significant: female riders rated their safety lower than male riders, 4.42 against 5.06 out of 7.',
            'Another test gave p = .046, which looks like a finding. Too many of its cells were sparse to trust it, so we did not claim it.',
          ],
        },
      ],
      chart: {
        title: 'What boAt’s posts talk about',
        note: 'Share of 50 posts that foreground each attribute. A post can count towards several.',
        unit: '%',
        rows: boatAttributes,
      },
      credit: 'Team of seven, Marketing Research & Consumer Insights, FLAME University, 2026. Academic project, not affiliated with boAt.',
    },
  },
  {
    slug: 'tata-ev',
    no: '03',
    title: 'Tata.ev',
    category: 'Sales strategy, go-to-market',
    description:
      'Co-designed a 2027 sales and distribution strategy for Tata.ev, built backwards from a target of 200,000 cars.',
    scope: [
      'Dealer, pod and fleet channel design',
      'Sales-force sizing',
      'Sales quotas',
      'AI-assisted lead scoring',
    ],
    caseStudy: {
      headline: 'What it would take to sell 200,000 electric cars.',
      intro:
        'India’s electric car market is growing fast and Tata.ev’s lead is under pressure. Our plan sets out who sells the cars, where, and through which channel in 2027.',
      sections: [
        {
          title: 'The problem',
          body: [
            'Tata.ev’s share of the market fell from 71% in FY24 to 40% in FY26. On our estimate of a 500,000-car market in 2027, holding 40% means selling 200,000.',
          ],
        },
        {
          title: 'Start with the household',
          body: [
            'A car is a family decision. We mapped six roles in it, from the daily commuter to the bank, and gave each one a reason to say yes: a test drive for the user, a home-charger install for the housing society, a running-cost comparison for the head of the household.',
          ],
        },
        {
          title: 'Three routes, one front door',
          body: [
            'EV-ready dealers carry 93% of the volume. Smaller Tata.ev pods reach first-time buyers in tier-2 and tier-3 cities. Fleet is sold direct. All three share one CRM, one customer ID and one price.',
          ],
        },
        {
          title: 'People and quotas',
          body: [
            'Two sizing methods gave us 40 area sales managers and about 3,470 dealer-employed EV consultants across 1,020 outlets. Targets were split across six territories plus fleet.',
          ],
        },
        {
          title: 'Where AI helps',
          body: [
            'Lead scoring and routing come first, aimed at a reply within 15 minutes. Demand forecasting, a concierge chatbot and coaching alerts for outlets support it.',
          ],
        },
      ],
      chart: {
        title: 'Planned 2027 quota by territory',
        note: 'Cars. These are targets in a student plan, not sales results.',
        unit: '',
        rows: [
          { label: 'West', value: 39560, accent: true },
          { label: 'North', value: 38809 },
          { label: 'Rest of India', value: 34614 },
          { label: 'Tamil Nadu and Kerala', value: 33564 },
          { label: 'Telangana and Andhra Pradesh', value: 25974 },
          { label: 'Karnataka', value: 19479 },
          { label: 'Fleet', value: 8000 },
        ],
      },
      credit:
        'Team of five, Selling & Distribution Management, FLAME University, 2026. Academic project, not affiliated with Tata Motors. Market data in our deck: VAHAN via Autocar India and Autocar Pro. Plan figures are the team’s assumptions.',
    },
  },
  {
    slug: 'everpaw',
    no: '04',
    title: 'Everpaw',
    category: 'Sales strategy, distribution',
    description:
      'A first-year sales and distribution strategy for a fictional premium pet insurer, built around the person owners already trust: their vet.',
    scope: [
      'Channel design across vets, breeders, a bank and employers',
      'Demand forecast built up from partners',
      'Sales-force sizing, pay and quotas',
      'Territory planning for three cities',
      'Risks and trade-offs',
    ],
    document: { href: './documents/everpaw-strategy-report.pdf', label: 'View the full report', detail: 'PDF, 33 pages' },
    caseStudy: {
      headline: 'Pet insurance isn’t bought. It’s sold.',
      intro:
        'India has about 39 million pet dogs and cats, and well under 1% are insured. Owners spend on them like family, but almost none have been offered cover by someone they trust.',
      sections: [
        {
          title: 'The idea',
          body: [
            'Most people never search for pet insurance, so advertising to them is slow. Everpaw goes through the people already in the room when it matters: the vet at a first vaccination, or the breeder handing over a puppy.',
            'The choice was whether to own the customer or borrow someone else’s credibility. I chose to borrow it.',
          ],
        },
        {
          title: 'The channels',
          body: [
            'The plan starts in Mumbai, Delhi NCR and Bengaluru with 150 premium vet clinics and 220 breeders and boutiques. A private bank and company HR teams add volume in blocks, and the website stays open for anyone who finds Everpaw alone.',
            'The price is the same everywhere, and a partner keeps credit for 90 days, so nobody loses a sale to the website. Partners only refer. A licensed adviser closes every policy.',
          ],
        },
        {
          title: 'The team',
          body: [
            'A team of 17 is enough for Year 1, including seven partner managers sized from the visits their partners need. Pay leans on the quality of the policies sold, because selling on emotion can easily turn into mis-selling.',
          ],
        },
        {
          title: 'What I gave up',
          body: [
            'Control. Partners take a share of the premium, decide whether insurance comes up that morning, and can be outbid for next year. Selling direct would be safer and much slower. In a market this new, I think slow is the bigger risk.',
          ],
        },
        {
          title: 'The number I trust least',
          body: [
            'The forecast assumes each clinic sees about 30 new pets a month. I reasoned that figure and have no source for it. If the real number is 15, the plan halves. That is why it begins with a survey of about 300 owners at five pilot clinics.',
          ],
        },
        {
          title: 'Three mistakes I caught in my own plan',
          body: [],
          list: [
            'I set a renewal target for year one, when nothing can renew yet.',
            'I quoted a market size I had not checked. The published figures could not all be true, so I rebuilt the forecast from partner counts.',
            'I sized the team three ways and got the same answer. Two of the methods were one assumption in different units.',
          ],
        },
      ],
      chart: {
        title: 'Where Year 1 policies would come from',
        note: 'Forecast new policies by channel, about 12,800 in total. These are my own estimates for a fictional brand.',
        unit: '',
        rows: [
          { label: 'Vet clinics', value: 5768, accent: true },
          { label: 'Breeders and boutiques', value: 2920 },
          { label: 'Online', value: 1670 },
          { label: 'Private bank', value: 1600 },
          { label: 'Company HR schemes', value: 840 },
        ],
      },
      credit:
        'Individual assignment, Sales & Selling Management, FLAME University, 2026. Everpaw is a fictional brand. Market figures as cited in the report: Ken Research, 2026.',
    },
  },
  {
    slug: 'gilded-paw',
    no: '05',
    title: 'Pawsome Love / The Gilded Paw',
    category: 'Entrepreneurship, brand development, luxury branding',
    description:
      'A pre-launch pet products venture, with The Gilded Paw as its premium vertical for luxury pet beds. As co-founder, I lead its brand strategy, marketing and design.',
    scope: ['Brand strategy', 'Marketing', 'Design', 'Luxury vertical for premium pet beds'],
  },
]

export const education = [
  {
    school: 'FLAME University',
    place: 'Pune',
    degree: 'B.A. International Studies, Minor in Marketing',
    dates: 'August 2024 – May 2027',
    award: 'Merit-based scholarship',
    courses: [
      {
        group: 'Marketing and economics',
        items: 'Product & Brand Management, Consumer Behaviour, Advertising, Luxury Branding, Sales & Distribution Management, Design, Principles of Economics',
      },
      {
        group: 'International studies',
        items: 'Peace & Conflict, Security Studies, Development, India’s Foreign Policy',
      },
    ],
  },
  {
    school: 'Singapore International School',
    place: 'Mumbai',
    degree: 'IB Diploma',
    dates: 'July 2021 – May 2023',
    award: 'Chairman’s Excellence Scholarship, 2021–2022',
    courses: [],
  },
]

export const skills = [
  {
    group: 'Brand & Marketing',
    items: [
      'Brand strategy and positioning',
      'Consumer research and personas',
      'Consumer behaviour',
      'Brand messaging',
      'CRM and push campaigns',
      'Competitor analysis',
      'Go-to-market planning',
      'Pitch decks',
    ],
  },
  {
    group: 'Analytics',
    items: ['ANOVA', 'Kruskal-Wallis', 'Correlation', 'Chi-square', 'Media and trend analysis'],
  },
  { group: 'Tools', items: ['SPSS', 'Excel', 'Canva', 'AI tools'] },
]

export const leadership = [
  {
    title: 'Archery',
    mark: 'Silver',
    text: 'National Silver Medallist, U-19, ISSO National Games, 2022.',
  },
  {
    title: 'First Cut Film Festival',
    mark: '50+ countries',
    text: 'Co-created events for an international student-led festival with 500+ registrations.',
  },
  {
    title: 'Model UN',
    mark: 'Award-winner',
    text: 'Awards at Harvard MUN, Doon School MUN and VMUN. Chaired NATO at SISMUN and the FLAME G20 Summit.',
  },
  {
    title: 'Campus events',
    mark: '100+ delegates',
    text: 'Helped organise FLAME’s first Model UN conference, and Blaze, a three-day entrepreneurship festival.',
  },
  {
    title: 'TEDxYouth@SIS',
    mark: 'Head of Event Day',
    text: 'A student-run event, 2022.',
  },
]
