// Mock data for Nasu Agency clone

export const navData = {
  brand: 'Nasu Group',
  groups: [
    {
      label: 'Nasu Management',
      items: [
        { label: 'About', href: '/about' },
        { label: 'What We Offer', href: '/what-we-offer' }
      ]
    },
    {
      label: 'Nasu Agency',
      items: [
        { label: 'Services', href: '/services' },
        { label: 'Our Work', href: '/work' },
        { label: 'Blog', href: '/blog' }
      ]
    }
  ],
  cta: { label: 'Book a strategy session', href: '/contact' }
};

export const heroImages = [
  'https://images.unsplash.com/photo-1543269865-0a740d43b90c?w=900&q=80',
  'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=900&q=80',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80',
  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&q=80'
];

const createLogoDataUri = ({
  label,
  width = 320,
  height = 96,
  background = 'transparent',
  color = '#12367F',
  fontSize = 46,
  fontWeight = 800,
  letterSpacing = 2,
  radius = 18,
  border = 'none',
  extra = ''
}) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">
      <rect width="${width}" height="${height}" rx="${radius}" fill="${background}" ${border !== 'none' ? `stroke="${border}" stroke-width="2"` : ''} />
      ${extra}
      <text
        x="50%"
        y="52%"
        text-anchor="middle"
        dominant-baseline="middle"
        font-family="Arial, Helvetica, sans-serif"
        font-size="${fontSize}"
        font-weight="${fontWeight}"
        letter-spacing="${letterSpacing}"
        fill="${color}"
      >${label}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const brandLogos = [
  { name: 'Birds Eye', src: createLogoDataUri({ label: 'Birds Eye', width: 280, color: '#004F9F', fontSize: 34, fontWeight: 700, letterSpacing: 1 }) },
  { name: 'Suntory', src: createLogoDataUri({ label: 'SUNTORY', width: 300, color: '#1F4E96', fontSize: 36, fontWeight: 800, letterSpacing: 2 }) },
  { name: 'THR Ring', src: createLogoDataUri({ label: 'THR RING', width: 320, color: '#12367F', fontSize: 34, fontWeight: 800, letterSpacing: 1 }) },
  { name: 'Co-op', src: createLogoDataUri({ label: 'co-op', width: 240, color: '#00A7CE', fontSize: 42, fontWeight: 700, letterSpacing: 0 }) },
  { name: 'Live Nation', src: createLogoDataUri({ label: 'LIVE NATION', width: 360, color: '#0B5FFF', fontSize: 34, fontWeight: 800, letterSpacing: 1 }) },
  { name: 'GoPuff', src: createLogoDataUri({ label: 'goPuff', width: 260, color: '#13294B', fontSize: 38, fontWeight: 800, letterSpacing: 0 }) },
  { name: 'Aldi', src: createLogoDataUri({ label: 'ALDI', width: 220, color: '#00539F', fontSize: 40, fontWeight: 900, letterSpacing: 1 }) },
  { name: 'Riyadh Season', src: createLogoDataUri({ label: 'RIYADH SEASON', width: 420, color: '#2C2C7B', fontSize: 28, fontWeight: 800, letterSpacing: 1 }) },
  { name: 'Nohrlund', src: createLogoDataUri({ label: 'NOHRLUND', width: 340, color: '#5B6268', fontSize: 32, fontWeight: 700, letterSpacing: 1 }) },
  { name: '2K Games', src: createLogoDataUri({ label: '2K', width: 140, background: '#D71920', color: '#FFFFFF', fontSize: 52, fontWeight: 900, letterSpacing: 0, radius: 16 }) },
  { name: 'GEA', src: createLogoDataUri({ label: 'GEA', width: 180, color: '#0066B3', fontSize: 42, fontWeight: 900, letterSpacing: 2 }) }
];

export const services = [
  {
    id: 'creator-360',
    title: 'Creator 360',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1200&q=80',
    body: 'Capitalise on the power of authentic human connections. People are more likely to buy when they hear from the creators they already trust and follow. We deliver end-to-end management of social-first marketing using exclusive data from globally recognised creators \u2014 generating brand awareness, conversions and even advocacy.',
    detail: [
      'Capture attention in a loud space through full-funnel social strategies, powered by creators. Whatever your goal \u2014 from brand awareness to revenue growth \u2014 Nasu Group is the all-in-one social powerhouse to get you there. We launch campaigns with some of the world\u2019s most influential creators.',
      'This gives us real-time learnings to shape our strategies, avoid inflated fees, and keep your brand ahead of the competition. From one-off launches to long-term retainers, creators are your in-way to culture, helping you build authentic, lasting connections with your audience.'
    ]
  },
  {
    id: 'community-seeding',
    title: 'Community Seeding',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80',
    body: 'More than just gifting, this is your ticket to connect to storytellers in your niche \u2014 at scale. We strategically seed your product to fans of your brand, targeting nano creators with highly engaged audiences. The outcome: Guaranteed UGC and social media\u2019s most trusted peer-to-peer recommendations.',
    detail: [
      'Insert your brand naturally into the conversation and stay relevant. We strategically seed your product to fans of your brand, targeting nano creators with engaged audiences.',
      'Community seeding has fast become the go-to strategy for UGC and social\u2019s most trusted peer-to-peer recommendations. We nurture your brand\u2019s growth consistently and organically by connecting with storytellers in your niche. Every interaction is authentic. Every touchpoint is valuable.'
    ]
  },
  {
    id: 'paid-media',
    title: 'Paid Media',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
    body: 'Capitalise on high-performance social content. We amplify your creator campaigns using paid spend to build awareness and drive action. Your content has never worked so hard. And your ROI has never looked so good.',
    detail: [
      'Stop throwing money at paid media that doesn\u2019t perform. Get in on the secret everyone else seems to know: Paid media is game-changing. At Nasu Group, we manage your budget to amplify high-performing content.',
      'That starts with a fractional budget to test bidding strategies, content and targeting for a pulse check before ramping things up. It ends with hitting your goals, whether that be awareness or conversions.'
    ]
  },
  {
    id: 'social-media-management',
    title: 'Social Media Management',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=1200&q=80',
    body: 'Best-in-class videographers, editors, strategists, graphic designers and community managers aren\u2019t always in the budget. So, swap in-house hires for a social-first agency and plug a whole team of experts into your strategy.',
    detail: [
      'Tried social media marketing and got the scars to prove it? You just haven\u2019t found your people yet. We can take over full management of your socials, including strategy, content creation, community engagement, and reporting. This is the cost-effective way to plug the gaps in your in-house resources.',
      'We believe in data-led strategies over vanity metrics. Proaction over letting the competition lead. We analyse past campaigns to help us hit your goals, turning social into one of your biggest revenue drivers. Finally unlock the capacity to put your ideas into action, and see what happens when data and creative come together. We\u2019re talking revenue, not just likes.'
    ]
  },
  {
    id: 'content-production',
    title: 'Content Production',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80',
    body: 'From HIFI YouTube clips to snappy LOFI TikToks, get platform-specific social content that keeps you top-of-mind for your audience. From ideation to production and post-production, we cover all bases, with the consistency you need to grow your brand.',
    detail: [
      'Creating high-quality content that resonates isn\u2019t as simple as it sounds. Ideas can fall flat without the right talent, time and equipment. But we\u2019ve found the winning formula, so leave it to us. We usually focus on long-form YouTube videos that we can cut down into platform-specific clips that perform.',
      'Partner with Nasu Group for content that keeps up with the speed of social. Let your competitors wonder why you\u2019re the brand everyone\u2019s talking about.'
    ]
  }
];

export const work = [
  {
    id: 'coop-live-nation',
    category: 'Food & Drink',
    title: 'The Co-op x Live Nation',
    subtitle: 'Co-op x Live Nation: Amplifying Festival Fun and Membership Sign-ups',
    image: 'https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?w=1400&q=80',
    description: 'To drive membership sign-ups and elevate Co-op\u2019s presence at festivals, we partnered with Live Nation to create a compelling three-stage content journey, all while highlighting Co-op\u2019s convenient services, membership perks, and delivery options.',
    metrics: [
      { value: '43.2K', label: 'Impressions' },
      { value: '283', label: 'Engagements' },
      { value: '0.64%', label: 'ER Rate' }
    ]
  },
  {
    id: 'birds-eye',
    category: 'Food & Drink',
    title: 'Birds Eye Fast Start',
    subtitle: 'Birds Eye: Celebrating 100 Years of Fast Freezing',
    image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=1400&q=80',
    description: "Birds Eye's '100 Years of Fast Freezing' campaign leveraged micro-influencers to promote special offers across three major retailers, achieving increased engagement and reaching niche audiences through targeted content on Instagram and TikTok.",
    metrics: [
      { value: '1.2M', label: 'Views' },
      { value: '34K', label: 'Engagements' },
      { value: '4.8%', label: 'ER Rate' }
    ]
  },
  {
    id: 'aldi-easter',
    category: 'Food & Drink',
    title: 'Aldi Easter',
    subtitle: 'Aldi\u2019s Easter Campaign: Celebrate Your Way with Aldi',
    image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=1400&q=80',
    description: 'We collaborated with Aldi to promote their Easter range and invite shoppers to \u201ccelebrate Easter their way\u201d. The campaign aimed to place Aldi\u2019s new Easter range at the heart of the conversation, highlighting its variety and quality to support shoppers\u2019 celebrations.',
    metrics: [
      { value: '232K', label: 'Views' },
      { value: '9.2K', label: 'Engagements' },
      { value: '5.20%', label: 'ER Rate' }
    ]
  },
  {
    id: 'nohrlund-live-nation',
    category: 'Food & Drink',
    title: 'Nohrlund x Live Nation',
    subtitle: 'Nohrlund x Live Nation: Amplifying Festival Fun with Organic Cocktails',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1400&q=80',
    description: 'We partnered with organic cocktail brand Nohrlund to create a dynamic campaign that highlighted the brand at key UK festivals \u2014 Download and Isle of Wight. The aim was to amplify brand awareness while engaging festival-goers through authentic, creator-driven content.',
    metrics: [
      { value: '4.7M', label: 'Views' },
      { value: '21.5K', label: 'Engagements' },
      { value: '29%', label: 'ER Rate' }
    ]
  },
  {
    id: 'topspin',
    category: 'Sports & Fitness',
    title: 'TopSpin 2K25',
    subtitle: "2K\u2019s TopSpin 2K25: Building Anticipation for a Grand Slam Release",
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=1400&q=80',
    description: 'We collaborated with 2K Games to generate excitement and awareness for the launch of TopSpin 2K25. The goal of the campaign was to leverage creator partnerships to showcase in-game experiences and brand collaborations, creating buzz around the upcoming game.',
    metrics: [
      { value: '12.5M', label: 'Views' },
      { value: '105K', label: 'Engagements' },
      { value: '8.0%', label: 'ER Rate' }
    ]
  },
  {
    id: 'aldi-team-gb',
    category: 'Sports & Fitness',
    title: 'Aldi Team GB',
    subtitle: 'Aldi X Team GB: A Winning Partnership at the Paris 2024 Olympics',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1400&q=80',
    description: "We collaborated with Aldi to promote their ongoing partnership with Team GB at the Paris 2024 Olympics. The campaign focused on generating excitement around Aldi's involvement in the Games by tapping into creator-driven content.",
    metrics: [
      { value: '4.1M', label: 'Views' },
      { value: '64.2K', label: 'Engagements' },
      { value: '6.20%', label: 'ER Rate' }
    ]
  }
];

export const faqs = [
  {
    q: 'What does an influencer marketing agency do?',
    a: 'An influencer marketing agency connects brands with trusted creators, managing campaigns end-to-end (strategy, talent sourcing, content creation, execution and reporting) to deliver authentic, data-driven results across social platforms.'
  },
  {
    q: 'Why should I hire an influencer marketing agency?',
    a: 'Hiring an influencer marketing agency saves time, ensures authentic creator partnerships, maximises ROI, and leverages expert data insights to deliver scroll-stopping campaigns that grow audiences and drive measurable brand impact.'
  },
  {
    q: 'How do you choose the right influencers for a campaign?',
    a: 'We carefully match influencers using exclusive data on audience demographics, engagement, and niche relevance, ensuring authentic collaborations that resonate with target audiences and deliver maximum impact for brand goals.'
  },
  {
    q: 'Which platforms does your influencer marketing agency specialise in?',
    a: 'We specialise in social-first platforms like TikTok, Instagram, YouTube, and more, crafting tailored campaigns that meet audiences where they spend time, driving visibility, engagement, and conversions for every brand partnership.'
  },
  {
    q: 'Can an influencer marketing agency support both B2B and B2C brands?',
    a: 'Absolutely. From consumer-facing brands to B2B organisations, we design social-first campaigns that leverage trusted creator voices, boosting awareness, credibility, and lead generation across both consumer and professional audiences.'
  },
  {
    q: 'How do you measure the success of an influencer marketing campaign?',
    a: 'We track engagement, reach, conversions, and ROI, backed by data-driven reporting. Alongside metrics, we also measure community growth, authentic connections, and long-term audience impact to ensure real campaign success.'
  },
  {
    q: 'How much does it cost to work with an influencer marketing agency?',
    a: 'Costs depend on campaign size, platforms, and creators involved. We build transparent, tailored packages to match your budget, ensuring scalable influencer campaigns that deliver genuine value and measurable results.'
  },
  {
    q: 'How do I get started with your influencer marketing agency?',
    a: 'Contact our team to discuss your goals. We\u2019ll align you with the right creators, build a strategy, and launch your campaign. End-to-end support is included from day one.'
  }
];

export const blogPosts = [
  {
    id: 'finance-influencers',
    category: 'Creator Economy',
    readTime: '5 mins read',
    title: 'Defining Finance Influencers: Who They Are & What They Create',
    excerpt: 'Who are finance influencers, and what content are they creating?',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80'
  },
  {
    id: '2026-predictions',
    category: 'Creator Economy',
    readTime: '5 mins read',
    title: '2026 Creator & Marketing Predictions',
    excerpt: 'Get predictions and insights to shape your marketing strategy.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80'
  },
  {
    id: 'tiktok-trends',
    category: 'YouTube',
    readTime: '4 mins read',
    title: 'TikTok Trends That Will Shape The Year Ahead',
    excerpt: 'A breakdown of the formats and creators leading the algorithm.',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1200&q=80'
  },
  {
    id: 'protecting-creator-time',
    category: 'Creator Economy',
    readTime: '4 mins read',
    title: 'Protecting Creator Time: The Value of Influencer Management',
    excerpt: 'The right team saves you time and transforms how you work.',
    image: 'https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?w=1200&q=80'
  },
  {
    id: 'creator-burnout',
    category: 'Creator Advice',
    readTime: '4 mins read',
    title: 'Creator Burnout: Sustainable Growth Beyond Virality',
    excerpt: 'The pressure to stay relevant is a lot. This is how you manage it.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80'
  },
  {
    id: 'foundations-creator-success',
    category: 'Creator Advice',
    readTime: '5 mins read',
    title: 'Building Strong Foundations For Creator Success: Why You Need Talent Management',
    excerpt: 'If you\u2019re asking, "do I need a talent manager?", this is for you.',
    image: 'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?w=1200&q=80'
  },
  {
    id: 'vr-influencers',
    category: 'Creator Economy',
    readTime: '5 mins read',
    title: 'Virtual Reality Influencers: The Future Of Experiential Marketing',
    excerpt: 'The future of experiential marketing has arrived: VR influencers.',
    image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=1200&q=80'
  },
  {
    id: 'personal-branding',
    category: 'Personal Branding',
    readTime: '6 mins read',
    title: 'Personal Branding 101: Standing Out In A Crowded Feed',
    excerpt: 'How to build a personal brand that customers and creators recognise.',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1200&q=80'
  },
  {
    id: 'gen-zalpha',
    category: 'Gen Zalpha',
    readTime: '4 mins read',
    title: 'Marketing To Gen Zalpha: What Brands Need To Know',
    excerpt: 'Meet the next generation reshaping content and commerce.',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=1200&q=80'
  },
  {
    id: 'community-engagement',
    category: 'Community & Engagement',
    readTime: '5 mins read',
    title: 'Beyond Followers: Building Real Community Around Your Brand',
    excerpt: 'Why community wins where reach falls short.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80'
  },
  {
    id: 'youtube-shorts',
    category: 'YouTube',
    readTime: '3 mins read',
    title: 'YouTube Shorts Strategy: From Snackable To Subscribable',
    excerpt: 'Tactics to convert short-form viewers into long-form subs.',
    image: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=1200&q=80'
  },
  {
    id: 'personal-brand-creators',
    category: 'Personal Branding',
    readTime: '4 mins read',
    title: 'Why Every Creator Needs A Personal Brand Playbook',
    excerpt: 'A clear playbook is what separates hobbyists from full-time creators.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80'
  }
];

export const blogCategories = [
  'All',
  'Personal Branding',
  'Gen Zalpha',
  'Community & Engagement',
  'Creator Economy',
  'Creator Advice',
  'YouTube'
];

export const footerLinks = {
  management: {
    label: 'Nasu Management',
    items: [
      { label: 'About', href: '/about' },
      { label: 'What We Offer', href: '/what-we-offer' }
    ]
  },
  agency: {
    label: 'Nasu Agency',
    items: [
      { label: 'Services', href: '/services' },
      { label: 'Work', href: '/work' },
      { label: 'Blog', href: '/blog' }
    ]
  },
  explore: {
    label: 'Explore',
    items: [
      { label: 'Contact', href: '/contact' }
    ]
  }
};

export const offerings = [
  {
    title: 'End-to-end campaign management',
    image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1200&q=80',
    body: [
      'Traditional marketing is old news.',
      'The action is on social. We turn creative briefs into high-impact campaigns. Nasu Group is built to manage the whole process \u2014 from bespoke strategies to hands-on execution.',
      'This is the place for real influence. Where your brand gets a voice to build a community and pull maximum ROI from social. There\u2019s a reason the world\u2019s biggest brands and agencies choose us. See it for yourself.'
    ],
    cta: { label: 'View Our Work', href: '/#work' }
  },
  {
    title: '360\u00b0 Talent Management',
    image: 'https://images.unsplash.com/photo-1496440737103-cd596325d314?w=1200&q=80',
    body: [
      'Do what you love, full-time.',
      'We make it happen through dedicated support for every creator on our roster. That includes day-to-day management, access to brands, content strategy, financial advice, mental health support, and strategic career progression. Plus, the doors to our free London-based studio are always open to you.',
      'We also relieve the admin pressures that have you backed into a corner. You\u2019re free to create content. We\u2019ll keep shit running in the background.'
    ],
    cta: { label: 'View Our Talent', href: '#' }
  },
  {
    title: 'Connecting brands with social-first creators',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80',
    body: [
      'The wrong partnerships can kill even the greatest brands. Authentic connections are where it\u2019s at. We exclusively manage 150+ social-first creators, with a roster spanning fashion, beauty, comedy, lifestyle, family, sports, travel and more.',
      'We merge the world\u2019s biggest brands and agencies with top, trusted creators in your niche. Trust is your best sales tool, so let\u2019s lean into that.',
      'Every brand and creator gets access to a full team of managers. Expect fast reactions and a getting-shit-done attitude. The social landscape doesn\u2019t sit still and neither do we.'
    ],
    cta: { label: 'Enquire Now', href: '/enquiry' }
  }
];


export const aboutHeroImages = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
  'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&q=80',
  'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80',
  'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=600&q=80',
  'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&q=80',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80',
  'https://images.unsplash.com/photo-1463453091185-61582044d556?w=600&q=80'
];

export const stats = [
  { label: 'Talent Roster', value: '160+', body: "We represent over 160 of the world\u2019s most relevant social-first content creators." },
  { label: 'Monthly Views', value: '3.3B', body: 'Our talent roster amasses 3.3 billion monthly views across all social platforms.' },
  { label: 'Brand Campaigns', value: '5000+', body: "Since 2020, we\u2019ve successfully run over 5000 campaigns for brands and agencies." },
  { label: 'Brands & Clients', value: '1000+', body: "We\u2019ve worked with over 1000 brands, including Amazon, Google, and Netflix." }
];

export const awards = [
  { name: 'Campaign \u2014 Best Places to Work 2025', tag: 'Campaign' },
  { name: 'Culture 100 \u2014 UK\u2019s Greatest Companies to Work For', tag: 'Culture 100' },
  { name: 'Campaign \u2014 Best Places to Work 2025', tag: 'Campaign' },
  { name: 'Culture 100 \u2014 UK\u2019s Greatest Companies to Work For', tag: 'Culture 100' },
  { name: 'The Drum \u2014 Agency of the Year 2024', tag: 'The Drum' },
  { name: 'Campaign \u2014 Best Places to Work 2025', tag: 'Campaign' },
  { name: 'Culture 100 \u2014 UK\u2019s Greatest Companies to Work For', tag: 'Culture 100' }
];

export const whatWeDo = [
  {
    title: 'Serving success for social-first talent',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80',
    body: [
      'Design a future around your passion. We\u2019re a full-service talent management and micro-influencer agency providing support for creators and micro-creators to earn a living off the back of their own brilliance.',
      'From personalised management to brand partnerships, content strategy and career development, you get a driven, agile team supporting your growth. We\u2019ve helped our creators get life-changing gigs with brands like Disney, ASOS, Sony, Paramount, L\u2019Oreal and more.',
      'We know all about the struggles on the way to the top, too. So we offer mental health and financial support, and operate an \u201calways-open\u201d door policy.'
    ],
    cta: { label: 'View our talent', href: '#' }
  },
  {
    title: 'Giving brands the tools to amplify it all',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80',
    body: [
      'Forget what you know about marketing. Today, brands grow at the core of creator culture and we\u2019re exploiting that. In a big way.',
      'At Nasu Group, we craft game-changing, social-first strategies and scroll-stopping content. We began as a talent agency, so we\u2019ve got unmatched insights into what works \u2014 to shape our strategies and keep your brands ahead of the curve.',
      'With a diverse roster of talent \u2014 from athletes to comedians and beyond \u2014 we\u2019ve got a creator for almost every brief. So, whatever your goals, we\u2019ve got every angle covered. Just call us your all-in-one social powerhouse.'
    ],
    cta: { label: 'View our work', href: '/#work' }
  }
];

export const team = [
  {
    name: 'Benjy Leslie',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80',
    linkedin: '#'
  },
  {
    name: 'Ben Rosen',
    role: 'Head of Talent',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=900&q=80',
    linkedin: '#'
  },
  {
    name: 'Jordan Levy',
    role: 'Business Development Director',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=900&q=80',
    linkedin: '#'
  },
  {
    name: 'Josh Saffer',
    role: 'Head of New Business',
    image: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=900&q=80',
    linkedin: '#'
  },
  {
    name: 'Elisha Kramer',
    role: 'Brand & Talent Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=80',
    linkedin: '#'
  },
  {
    name: 'Oliver Segall',
    role: 'Business Director',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=900&q=80',
    linkedin: '#'
  }
];
