/**
 * Initial Smart Theatre content adapted strictly from https://bsquareglobal.github.io/website/
 * Rebranded exclusively for AimSoft Edu Theatre.
 * All temporary Smart Theatre images can be imported into Cloudinary and replaced via Admin Dashboard.
 */

export const TEMP_MEDIA_SOURCES = {
  smartTheatreHeroCard:
    'https://res.cloudinary.com/dmirik63/image/upload/f_auto,q_auto/v1795792573/bsquare-global/qglhejs0lugbx899rio0.png',
  edu01: 'https://bsquareglobal.com/wp-content/uploads/2025/08/edu01.jpg',
  edu02: 'https://bsquareglobal.com/wp-content/uploads/2025/08/edu02.jpg',
  edu03: 'https://bsquareglobal.com/wp-content/uploads/2025/08/edu03.jpg',
  smartClassroom: 'https://bsquareglobal.com/wp-content/uploads/2025/08/Screenshot_22.png',
  traditionalClassroom:
    'https://bsquareglobal.com/wp-content/uploads/2025/08/Gemini_Generated_Image_76oa6v76oa6v76oa-2.png',
  studio001: 'https://bsquareglobal.com/wp-content/uploads/2025/08/001.png',
  theatre008: 'https://bsquareglobal.com/wp-content/uploads/2025/08/theatre008-1024x628.jpg',
};

export const DEFAULT_SETTINGS = {
  siteName: 'AimSoft Edu Theatre',
  tagline: 'Transforming Classrooms into Smart Educational Theatres',
  logoUrl: './assets/logo.png',
  faviconUrl: './favicon.png',
  companyDescription:
    'AimSoft Edu Theatre engineers turnkey Smart Educational Theatre environments equipped with cinema-grade audio-visual systems, precision acoustic treatments, and interactive learning technology for modern educational institutions.',
  email: 'info@aimsoftsolutions.com',
  copyrightText: '© 2026 AimSoft Edu Theatre — AimSoft Solutions Pvt. Ltd. All rights reserved.',
  offices: [
    {
      id: 'trivandrum',
      region: 'India — Head Office',
      name: 'AimSoft Solutions Pvt. Ltd. (Trivandrum)',
      address:
        '5th Floor, Amstor Annex Building, Technopark, Kazhakkoottam, Trivandrum, Kerala-695581, India',
      phone: '+91 7561028711',
      phoneHref: '+917561028711',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Amstor+Annex+Building+Technopark+Kazhakkoottam+Trivandrum+Kerala+695581',
      embedUrl:
        'https://maps.google.com/maps?q=Technopark%20Kazhakkoottam%20Trivandrum%20Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed',
    },
    {
      id: 'chathannoor',
      region: 'Kerala — Marketing Office',
      name: 'AimSoft Solutions Pvt. Ltd. (Chathannoor)',
      address:
        'Ground Floor, Sreepadmam Building, Opp Civil Station, Chathannoor, Kerala-691579, India',
      phone: '+91 9495840799',
      phoneHref: '+919495840799',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Civil+Station+Chathannoor+Kerala+691579',
      embedUrl:
        'https://maps.google.com/maps?q=Chathannoor%20Civil%20Station%20Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed',
    },
  ],
  socialLinks: {
    youtube: '',
    instagram: '',
    linkedin: '',
    facebook: '',
  },
  navigation: [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'projects', label: 'Projects', path: '/projects' },
    { id: 'gallery', label: 'Gallery', path: '/gallery' },
    { id: 'contact', label: 'Contact', path: '/contact' },
  ],
  theme: {
    primaryColor: '#0F2347',
    accentColor: '#0099FF',
    backgroundColor: '#F8FAFC',
    surfaceColor: '#FFFFFF',
    textColor: '#0F172A',
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    baseFontSize: 16,
    buttonStyle: 'pill', // 'pill' | 'rounded' | 'sharp'
  },
};

export const DEFAULT_HERO = {
  visible: true,
  videoUrl: './assets/hero-video.mp4',
  posterUrl: './assets/hero-poster.jpg',
  badge: 'Turnkey Smart Educational Theatre',
  heading: 'Transforming Classrooms into Smart Theatres.',
  subheading: 'Scroll to watch an ordinary room evolve into an immersive learning theatre.',
  description:
    'Engineered with state-of-the-art audio-visual systems, acoustic wall treatments, tiered ergonomic seating, and interactive digital podiums for seminars, lectures, and high-definition screenings.',
  primaryButtonText: 'Explore Projects',
  primaryButtonLink: '/projects',
  secondaryButtonText: 'Request Consultation',
  secondaryButtonLink: '/contact',
  textColor: '#FFFFFF',
  textAlignment: 'left', // 'left' | 'center' | 'right'
  overlayColor: '#09152B',
  overlayOpacity: 0.42,
};

export const DEFAULT_HOMEPAGE_SECTIONS = [
  {
    id: 'about',
    type: 'about',
    enabled: true,
    order: 1,
    badge: 'About AimSoft Edu Theatre',
    heading: 'Pioneering Smart Educational Theatre Environments',
    subheading: 'Reimagining institutional learning spaces with precision audio-visual engineering.',
    description:
      'AimSoft Edu Theatre crafts turnkey academic theatres designed to revolutionize ageing classroom infrastructure and elevate everyday teaching. By combining cinema-grade projection, professional acoustic wall systems, and interactive presentation tools, we empower institutions to deliver engaging, memorable, and impactful learning experiences.',
    imageUrl: TEMP_MEDIA_SOURCES.edu01,
    secondaryImageUrl: TEMP_MEDIA_SOURCES.edu02,
    buttonText: 'Talk to Our Team',
    buttonLink: '/contact',
    bgColor: '#FFFFFF',
    textColor: '#0F172A',
    highlights: [
      { title: 'Smart Podium & AV', subtitle: 'Interactive Lecture & Seminar Stage' },
      { title: 'Immersive Learning', subtitle: 'Acoustic Classroom & Screening Seating' },
    ],
  },
  {
    id: 'smart-theatre-showcase',
    type: 'smart_theatre',
    enabled: true,
    order: 2,
    badge: 'Flagship Smart Theatre Solution',
    heading: 'From Traditional Classroom to Next-Gen Smart Theatre.',
    subheading:
      'Drag the interactive slider below to compare a conventional classroom with a turnkey AimSoft Edu Theatre transformation.',
    description:
      'Build a revolutionary education space for learning, seminars, presentations, conferences, and high-definition video screening.',
    beforeImageUrl: TEMP_MEDIA_SOURCES.traditionalClassroom,
    afterImageUrl: TEMP_MEDIA_SOURCES.smartClassroom,
    beforeLabel: 'Traditional Classroom',
    afterLabel: 'Smart Educational Theatre',
    videoEmbedUrl: 'https://www.youtube.com/embed/l00Rf9foZVY?rel=0',
    videoPosterUrl: TEMP_MEDIA_SOURCES.edu03,
    pillars: [
      {
        number: '01',
        title: 'What is the Smart Theatre?',
        body: 'Smart Theatre is an advanced educational space designed with state-of-the-art audio-visual systems, interactive tools, and immersive technology. It transforms traditional classrooms into dynamic environments, making learning more engaging, memorable, and impactful for students, educators, and professionals across diverse academic and training needs.',
      },
      {
        number: '02',
        title: 'Why Choose Smart Theatre?',
        body: 'Choosing Smart Theatre means embracing the future of education. It offers immersive visuals, crystal-clear sound, and smart automation that simplify teaching and presentations. Flexible for seminars, conferences, and screenings, it creates an engaging, professional, and modern environment that improves communication and knowledge sharing.',
      },
      {
        number: '03',
        title: 'What Are the Benefits of Smart Theatre?',
        body: 'Smart Theatre empowers educational institutes to grow into next-generation learning spaces. By adopting modern audio-visual technology, institutes attract students, host advanced seminars, and provide impactful learning experiences—enhancing teaching quality and strengthening institutional reputation.',
      },
    ],
    bgColor: '#F8FAFC',
    textColor: '#0F172A',
  },
  {
    id: 'features',
    type: 'features',
    enabled: true,
    order: 3,
    badge: 'Specifications & Capabilities',
    heading: 'Engineered for Crystal-Clear Sight & Sound',
    subheading:
      'Every AimSoft Edu Theatre integrates balanced acoustics, vivid projection, and streamlined presenter control.',
    description: '',
    bgColor: '#FFFFFF',
    textColor: '#0F172A',
    items: [
      {
        title: 'Educational Presentations',
        description:
          'Wide-format, high-lumen projection and interactive digital displays tailored for detailed academic visuals and curriculum delivery.',
        icon: 'MonitorPlay',
      },
      {
        title: 'Seminars & Academic Talks',
        description:
          'Digital presenter podiums, seamless source switching, and ergonomic tiered seating engineered for clear sightlines from every row.',
        icon: 'Presentation',
      },
      {
        title: 'Conferences & Symposia',
        description:
          'Zero-clutter integrated AV architecture with beamforming microphones and multi-source routing for institutional events.',
        icon: 'Users',
      },
      {
        title: 'High-Definition Video Screenings',
        description:
          'Cinema-grade surround sound reinforcement and controlled ambient lighting scenes for documentaries and educational films.',
        icon: 'Film',
      },
      {
        title: 'Interactive Digital Learning',
        description:
          'Single-touch control over projection, lighting, and audio so educators focus on teaching rather than managing hardware.',
        icon: 'Sparkles',
      },
      {
        title: 'Professional Audio & Acoustic Walls',
        description:
          'Custom fabric acoustic wall panelling and ceiling treatments engineered to eliminate echo and deliver intelligible speech.',
        icon: 'Volume2',
      },
    ],
  },
  {
    id: 'applications',
    type: 'applications',
    enabled: true,
    order: 4,
    badge: 'Applications & Benefits',
    heading: 'Built for Modern Educational & Training Institutions',
    subheading:
      'Adaptable turnkey theatre architecture tailored to the needs of every academic and professional learning environment.',
    description: '',
    bgColor: '#F8FAFC',
    textColor: '#0F172A',
    sectors: [
      {
        title: 'Schools',
        description:
          'Transform visual science, history, and interactive lessons into memorable, high-retention classroom experiences.',
        icon: 'BookOpen',
      },
      {
        title: 'Colleges',
        description:
          'Host departmental seminars, guest lectures, and multimedia presentations in an acoustic tiered auditorium.',
        icon: 'GraduationCap',
      },
      {
        title: 'Universities',
        description:
          'Equip academic symposia, research conferences, and large-scale lecture halls with centralized AV automation.',
        icon: 'Building2',
      },
      {
        title: 'Training Centres',
        description:
          'Deliver distraction-free technical workshops, demonstrations, and high-definition instructional screenings.',
        icon: 'Layers',
      },
      {
        title: 'Corporate Institutions',
        description:
          'Run executive briefings, town halls, and enterprise learning sessions with crisp speech clarity and one-touch control.',
        icon: 'Briefcase',
      },
      {
        title: 'Educational Establishments',
        description:
          'Upgrade conventional convention halls and campus rooms into future-ready hubs that elevate institutional prestige.',
        icon: 'Award',
      },
    ],
  },
  {
    id: 'featured-projects',
    type: 'featured_projects',
    enabled: true,
    order: 5,
    badge: 'Featured Installations',
    heading: 'Smart Theatre Projects',
    subheading:
      'Explore turnkey classroom-to-theatre transformations engineered for immersive learning, seminars, and academic screenings.',
    buttonText: 'View All Projects',
    buttonLink: '/projects',
    bgColor: '#FFFFFF',
    textColor: '#0F172A',
  },
  {
    id: 'featured-gallery',
    type: 'featured_gallery',
    enabled: true,
    order: 6,
    badge: 'Visual Showcase',
    heading: 'Inside the Smart Edu Theatre',
    subheading:
      'Inspect acoustic wall treatments, tiered seating layouts, and interactive podium installations.',
    buttonText: 'View Full Gallery',
    buttonLink: '/gallery',
    bgColor: '#F8FAFC',
    textColor: '#0F172A',
  },
  {
    id: 'contact-cta',
    type: 'contact_cta',
    enabled: true,
    order: 7,
    badge: 'Start Your Transformation',
    heading: 'Ready to Upgrade Your Campus into a Smart Edu Theatre?',
    subheading:
      'Connect with our Trivandrum Head Office or Chathannoor Marketing Office for site assessment, acoustic planning, and turnkey implementation.',
    buttonText: 'Send an Enquiry',
    buttonLink: '/contact',
    secondaryButtonText: 'Call +91 7561028711',
    secondaryButtonLink: 'tel:+917561028711',
    bgColor: '#0F2347',
    textColor: '#FFFFFF',
  },
];

export const DEFAULT_PROJECTS = [
  {
    id: 'next-gen-academic-smart-theatre-auditorium',
    slug: 'next-gen-academic-smart-theatre-auditorium',
    title: 'Next-Gen Academic Smart Theatre Auditorium',
    location: 'Trivandrum, Kerala, India',
    category: 'Smart Auditorium',
    shortDescription:
      'Turnkey transformation of a traditional institutional hall into an acoustic tiered Smart Theatre for interactive learning and conferences.',
    detailedDescription:
      'Engineered by AimSoft Edu Theatre to replace conventional classroom infrastructure with a cinema-grade academic presentation environment.\n\nThis flagship Smart Theatre installation integrates wide-format high-lumen projection, custom fabric acoustic wall treatments, tiered ergonomic seating, digital podium automation, and crystal-clear speech & surround audio reproduction. Educators can switch seamlessly between lectures, video screenings, and interactive seminars with a single touch.',
    services: [
      'Smart Theatre Design',
      'Acoustic Wall Panels',
      'Digital Podium & Interactive AV',
      'Tiered Auditorium Seating',
      'Smart Lighting Control',
    ],
    featuredImage: TEMP_MEDIA_SOURCES.edu01,
    images: [
      TEMP_MEDIA_SOURCES.edu01,
      TEMP_MEDIA_SOURCES.edu02,
      TEMP_MEDIA_SOURCES.edu03,
      TEMP_MEDIA_SOURCES.smartClassroom,
    ],
    videos: ['https://www.youtube.com/embed/l00Rf9foZVY?rel=0'],
    order: 1,
    published: true,
    showOnHome: true,
    isTemporaryMedia: true,
    seo: {
      metaTitle: 'Next-Gen Academic Smart Theatre Auditorium | AimSoft Edu Theatre',
      metaDescription:
        'Turnkey transformation of a traditional institutional hall in Trivandrum into an acoustic tiered Smart Theatre for interactive learning and conferences.',
      metaKeywords: 'Smart Theatre Auditorium, Trivandrum Smart Classroom, AimSoft Edu Theatre',
      ogTitle: 'Next-Gen Academic Smart Theatre Auditorium',
      ogDescription:
        'Acoustic tiered Smart Theatre engineered with digital podium automation and high-lumen projection.',
      ogImage: TEMP_MEDIA_SOURCES.edu01,
    },
  },
  {
    id: 'interactive-smart-classroom-seminar-studio',
    slug: 'interactive-smart-classroom-seminar-studio',
    title: 'Interactive Smart Classroom & Seminar Studio',
    location: 'Educational Hub Installation',
    category: 'Smart Classroom',
    shortDescription:
      'Modern smart classroom transformation featuring dual-display visual systems, ceiling acoustics, and collaborative student seating.',
    detailedDescription:
      'Complete conversion from a traditional chalk-and-board room into a future-ready Smart Classroom and screening studio.\n\nBuilt to elevate student engagement and institutional prestige, this Smart Theatre classroom combines high-contrast projection, distributed ceiling speakers, acoustic wall cladding, and automated lighting scenes tailored for presentations, video screenings, and hybrid seminars.',
    services: [
      'Classroom-to-Theatre Conversion',
      'Interactive Presentation System',
      'Distributed Audio Architecture',
      'Acoustic Ceiling & Wall Treatment',
    ],
    featuredImage: TEMP_MEDIA_SOURCES.smartClassroom,
    images: [
      TEMP_MEDIA_SOURCES.smartClassroom,
      TEMP_MEDIA_SOURCES.traditionalClassroom,
      TEMP_MEDIA_SOURCES.studio001,
      TEMP_MEDIA_SOURCES.edu02,
    ],
    videos: [],
    order: 2,
    published: true,
    showOnHome: true,
    isTemporaryMedia: true,
    seo: {
      metaTitle: 'Interactive Smart Classroom & Seminar Studio | AimSoft Edu Theatre',
      metaDescription:
        'Complete conversion from a traditional classroom into an interactive Smart Classroom and seminar studio with distributed audio and acoustics.',
      metaKeywords: 'Interactive Smart Classroom, Seminar Studio, Acoustic Classroom',
      ogTitle: 'Interactive Smart Classroom & Seminar Studio',
      ogDescription:
        'Dual-display visual systems, ceiling acoustics, and automated lighting scenes.',
      ogImage: TEMP_MEDIA_SOURCES.smartClassroom,
    },
  },
  {
    id: 'executive-auditorium-smart-screening-hall',
    slug: 'executive-auditorium-smart-screening-hall',
    title: 'Executive Auditorium & Smart Screening Hall',
    location: 'Campus Installation',
    category: 'Screening Hall',
    shortDescription:
      'Intelligent auditorium and training environment with automated AV switching, acoustic wall treatments, and high-lumen projection.',
    detailedDescription:
      'Designed to optimize institutional and corporate presentations with zero-clutter integrated technology.\n\nFeatures motorized projection screens, interactive displays, beamforming microphone arrays, and custom acoustic panelling that eliminates echo during conferences and screenings.',
    services: [
      'Smart Theatre AV Architecture',
      'Auditorium Acoustics',
      'Automated Lighting & Shades',
      'Digital Presentation Systems',
    ],
    featuredImage: TEMP_MEDIA_SOURCES.edu02,
    images: [
      TEMP_MEDIA_SOURCES.edu02,
      TEMP_MEDIA_SOURCES.edu01,
      TEMP_MEDIA_SOURCES.theatre008,
    ],
    videos: [],
    order: 3,
    published: true,
    showOnHome: true,
    isTemporaryMedia: true,
    seo: {
      metaTitle: 'Executive Auditorium & Smart Screening Hall | AimSoft Edu Theatre',
      metaDescription:
        'Intelligent auditorium and training environment with automated AV switching, acoustic wall panels, and high-lumen projection.',
      metaKeywords: 'Executive Auditorium, Smart Screening Hall, Automated AV Switching',
      ogTitle: 'Executive Auditorium & Smart Screening Hall',
      ogDescription:
        'Zero-clutter integrated AV architecture with custom acoustic panelling.',
      ogImage: TEMP_MEDIA_SOURCES.edu02,
    },
  },
  {
    id: 'institutional-convention-smart-theatre-hall',
    slug: 'institutional-convention-smart-theatre-hall',
    title: 'Institutional Convention & Smart Theatre Hall',
    location: 'Kerala, India',
    category: 'Convention Theatre',
    shortDescription:
      'High-capacity institutional seminar and screening theatre equipped with stage lighting, line-array audio, and wide-screen projection.',
    detailedDescription:
      'Turns academic convocations, cultural screenings, and seminars into unforgettable immersive experiences.\n\nEngineered with durable commercial seating, high-output acoustic reinforcement, intelligent stage lighting, and multi-source presentation routing.',
    services: [
      'Auditorium Acoustic Engineering',
      'Stage Lighting & Projection',
      'High-Output Sound Reinforcement',
      'Centralized AV Control Desk',
    ],
    featuredImage: TEMP_MEDIA_SOURCES.edu03,
    images: [
      TEMP_MEDIA_SOURCES.edu03,
      TEMP_MEDIA_SOURCES.studio001,
      TEMP_MEDIA_SOURCES.edu01,
    ],
    videos: [],
    order: 4,
    published: true,
    showOnHome: false,
    isTemporaryMedia: true,
    seo: {
      metaTitle: 'Institutional Convention & Smart Theatre Hall | AimSoft Edu Theatre',
      metaDescription:
        'High-capacity institutional seminar and screening theatre in Kerala with stage lighting, line-array audio, and wide-screen projection.',
      metaKeywords: 'Institutional Convention Hall, Kerala Smart Theatre, Auditorium Acoustics',
      ogTitle: 'Institutional Convention & Smart Theatre Hall',
      ogDescription:
        'Durable commercial seating, intelligent stage lighting, and centralized AV control.',
      ogImage: TEMP_MEDIA_SOURCES.edu03,
    },
  },
];

export const DEFAULT_GALLERY = [
  {
    id: 'gal-edu-01',
    title: 'Smart Theatre Podium & Interactive Presentation',
    caption: 'Turnkey Smart Theatre educational space with acoustic panelling and presenter console.',
    category: 'Smart Podium',
    mediaType: 'image',
    url: TEMP_MEDIA_SOURCES.edu01,
    thumbnailUrl: TEMP_MEDIA_SOURCES.edu01,
    publicId: '',
    order: 1,
    published: true,
    showOnHome: true,
    isTemporaryMedia: true,
  },
  {
    id: 'gal-edu-02',
    title: 'Smart Theatre Audience & Classroom View',
    caption: 'Immersive learning environment engineered for seminars, conferences, and screenings.',
    category: 'Seating & Acoustics',
    mediaType: 'image',
    url: TEMP_MEDIA_SOURCES.edu02,
    thumbnailUrl: TEMP_MEDIA_SOURCES.edu02,
    publicId: '',
    order: 2,
    published: true,
    showOnHome: true,
    isTemporaryMedia: true,
  },
  {
    id: 'gal-edu-03',
    title: 'Tiered Institutional Auditorium',
    caption: 'Large-format academic and event auditorium with precision acoustic wall systems.',
    category: 'Smart Auditorium',
    mediaType: 'image',
    url: TEMP_MEDIA_SOURCES.edu03,
    thumbnailUrl: TEMP_MEDIA_SOURCES.edu03,
    publicId: '',
    order: 3,
    published: true,
    showOnHome: true,
    isTemporaryMedia: true,
  },
  {
    id: 'gal-smart-classroom',
    title: 'Next-Gen Smart Classroom Transformation',
    caption: 'Transformed Smart Classroom with interactive AV systems and tiered theatre seating.',
    category: 'Smart Classroom',
    mediaType: 'image',
    url: TEMP_MEDIA_SOURCES.smartClassroom,
    thumbnailUrl: TEMP_MEDIA_SOURCES.smartClassroom,
    publicId: '',
    order: 4,
    published: true,
    showOnHome: true,
    isTemporaryMedia: true,
  },
  {
    id: 'gal-walkthrough-video',
    title: 'Experience the Smart Theatre — Walkthrough',
    caption: 'Video showcase demonstrating Smart Educational Theatre acoustics, seating, and projection.',
    category: 'Video Showcase',
    mediaType: 'video',
    url: 'https://www.youtube.com/embed/l00Rf9foZVY?rel=0',
    thumbnailUrl: TEMP_MEDIA_SOURCES.edu03,
    publicId: '',
    order: 5,
    published: true,
    showOnHome: true,
    isTemporaryMedia: true,
  },
];

export const DEFAULT_PAGES = {
  projects: {
    badge: 'Our Portfolio',
    heading: 'Smart Theatre Installations',
    description:
      'Discover how AimSoft Edu Theatre transforms conventional classrooms and institutional halls into acoustic, cinema-grade learning environments.',
  },
  gallery: {
    badge: 'Media Showcase',
    heading: 'Smart Theatre Gallery',
    description:
      'Browse photos and walkthrough videos showcasing acoustic wall treatments, tiered seating, digital podiums, and projection clarity.',
    categories: [
      'All',
      'Smart Podium',
      'Seating & Acoustics',
      'Smart Auditorium',
      'Smart Classroom',
      'Video Showcase',
    ],
  },
  contact: {
    badge: 'Get in Touch',
    heading: 'Plan Your Smart Educational Theatre',
    description:
      'Reach out to our Trivandrum Head Office or Chathannoor Marketing Office to discuss acoustic design, AV integration, and turnkey campus installations.',
  },
};

export const DEFAULT_SEO = {
  home: {
    metaTitle: 'AimSoft Edu Theatre | Turnkey Smart Educational Theatre Solutions',
    metaDescription:
      'Transform traditional classrooms into immersive Smart Educational Theatres with AimSoft Edu Theatre. Turnkey AV systems, acoustic engineering, and tiered seating.',
    metaKeywords:
      'AimSoft Edu Theatre, Smart Educational Theatre, Smart Classroom Kerala, Acoustic Auditorium, Interactive AV Systems',
    ogTitle: 'AimSoft Edu Theatre — Transforming Classrooms into Smart Theatres',
    ogDescription:
      'Cinema-grade audio-visual systems, acoustic engineering, and interactive digital learning environments for modern institutions.',
    ogImage: TEMP_MEDIA_SOURCES.edu01,
    canonicalUrl: 'https://aimsoftedutheatre.com/',
  },
  projects: {
    metaTitle: 'Smart Theatre Projects | AimSoft Edu Theatre',
    metaDescription:
      'Explore turnkey Smart Educational Theatre installations, interactive smart classrooms, and acoustic institutional auditoriums by AimSoft Edu Theatre.',
    metaKeywords: 'Smart Theatre Projects, Institutional Auditorium Kerala, Smart Classroom Projects',
    ogTitle: 'Smart Theatre Projects — AimSoft Edu Theatre',
    ogDescription: 'Turnkey classroom-to-theatre transformations engineered for modern education.',
    ogImage: TEMP_MEDIA_SOURCES.edu02,
    canonicalUrl: 'https://aimsoftedutheatre.com/#/projects',
  },
  gallery: {
    metaTitle: 'Gallery | AimSoft Edu Theatre',
    metaDescription:
      'View photos and video walkthroughs of Smart Educational Theatres, acoustic wall panels, tiered seating, and interactive podium setups.',
    metaKeywords: 'Smart Theatre Gallery, Smart Classroom Photos, Edu Theatre Videos',
    ogTitle: 'Smart Theatre Gallery — AimSoft Edu Theatre',
    ogDescription: 'Visual showcase of AimSoft Edu Theatre installations and acoustics.',
    ogImage: TEMP_MEDIA_SOURCES.edu03,
    canonicalUrl: 'https://aimsoftedutheatre.com/#/gallery',
  },
  contact: {
    metaTitle: 'Contact Us | AimSoft Edu Theatre — Trivandrum & Chathannoor',
    metaDescription:
      'Contact AimSoft Solutions Pvt. Ltd. in Trivandrum (Technopark) or Chathannoor for Smart Educational Theatre enquiries and campus consultations.',
    metaKeywords: 'Contact AimSoft Edu Theatre, AimSoft Solutions Trivandrum, Smart Theatre Enquiry',
    ogTitle: 'Contact AimSoft Edu Theatre',
    ogDescription: 'Reach our India Head Office in Trivandrum or Kerala Marketing Office in Chathannoor.',
    ogImage: TEMP_MEDIA_SOURCES.edu01,
    canonicalUrl: 'https://aimsoftedutheatre.com/#/contact',
  },
};
