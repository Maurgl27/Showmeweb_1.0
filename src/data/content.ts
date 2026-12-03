export type Language = 'en' | 'es';

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  sensors: string;
}

export interface ProjectItem {
  id: string;
  category: 'carbon' | 'flood' | 'lulc' | 'fire';
  categoryLabel: string;
  title: string;
  subtitle: string;
  region: string;
  summary: string;
  methodology: string;
  impact: string;
  metrics: { label: string; value: string }[];
  sensors: string[];
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  tools: string[];
  linkedin?: string;
  initials: string;
}

export interface BlogPost {
  id: string;
  date: string;
  readTime: string;
  tag: string;
  title: string;
  excerpt: string;
  image: string;
  paragraphs: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface SiteContent {
  nav: {
    services: string;
    portfolio: string;
    about: string;
    blog: string;
    resources: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    subheadline: string;
    headline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    telemetry: { label: string; value: string }[];
  };
  solutions: {
    eyebrow: string;
    title: string;
    intro: string;
    bullets: string[];
    cta: string;
    globeCaption: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  valueProps: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: { title: string; description: string; metric: string }[];
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: { id: 'all' | 'carbon' | 'flood' | 'lulc' | 'fire'; label: string }[];
    viewDetails: string;
    methodologyLabel: string;
    impactLabel: string;
    sensorsLabel: string;
    closeLabel: string;
    projects: ProjectItem[];
  };
  team: {
    eyebrow: string;
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
  blog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    readArticle: string;
    closeArticle: string;
    posts: BlogPost[];
  };
  resources: {
    eyebrow: string;
    title: string;
    subtitle: string;
    faqTitle: string;
    faqs: FaqItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    highlights: { label: string; value: string }[];
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
    navTitle: string;
    connectTitle: string;
  };
}

export const CONTENT: Record<Language, SiteContent> = {
  en: {
    nav: {
      services: 'Services',
      portfolio: 'Portfolio',
      about: 'Team',
      blog: 'Blog',
      resources: 'Resources',
      contact: 'Contact',
      cta: 'Start a Project',
    },
    hero: {
      badge: 'EARTH OBSERVATION · GEOSPATIAL INTELLIGENCE',
      subheadline:
        'Delivering advanced remote sensing insights that empower sustainable environmental and land management decisions.',
      headline: 'Experts in advanced remote sensing and Geospatial Data Science',
      ctaPrimary: 'Discover Services',
      ctaSecondary: 'Explore Portfolio',
      telemetry: [
        { label: 'CONSTELLATIONS', value: 'Sentinel · Landsat · Planet · SAR' },
        { label: 'PRECISION FOCUS', value: 'REDD+ · MRV · NbS · Risk' },
        { label: 'COVERAGE', value: 'LATAM · Africa · SE Asia' },
      ],
    },
    solutions: {
      eyebrow: '01 / EARTH OBSERVATION SOLUTIONS',
      title: 'Discover Expert Remote Sensing Solutions',
      intro:
        'Leverage cutting-edge remote sensing to enhance land and forest management, analyze natural disasters, and implement sustainable environmental practices.',
      bullets: [
        'Advanced land use and land cover mapping for precise environmental insights',
        'Accurate forest carbon mapping to support climate action and conservation efforts',
        'Comprehensive fire mapping and analysis to aid in disaster response and prevention',
        'Flood mapping and earth observation data analysis for effective risk management',
      ],
      cta: 'Meet Our Team',
      globeCaption: 'ORBITAL MONITORING · MULTI-TEMPORAL ANALYSIS',
    },
    services: {
      eyebrow: '02 / CORE CAPABILITIES',
      title: 'Innovative Remote Sensing for Nature-Based Solutions',
      subtitle:
        'Explore our expertise in Earth observation to deliver precise land cover mapping, forest carbon assessments, and dynamic fire and flood analysis.',
      items: [
        {
          id: 'lulc',
          code: 'SRV-01',
          title: 'Land Use & Land Cover Mapping',
          description:
            'Detailed multitemporal classification and monitoring of land surfaces, deforestation baselines, and ecosystem transitions to support strategic planning.',
          deliverables: ['Multitemporal LULC maps', 'Accuracy & error matrices', 'Change detection dashboards'],
          sensors: 'Sentinel-2 · Landsat 8/9 · PlanetScope',
        },
        {
          id: 'carbon',
          code: 'SRV-02',
          title: 'Forest Carbon Mapping',
          description:
            'High-integrity assessment of aboveground biomass and forest carbon stocks aligned with REDD+, ARR, and national NDC MRV frameworks.',
          deliverables: ['Biomass & carbon stock layers', 'GHG accounting & MRV reports', 'GEDI + SAR fusion models'],
          sensors: 'GEDI LiDAR · Sentinel-1 · ALOS PALSAR',
        },
        {
          id: 'fire',
          code: 'SRV-03',
          title: 'Fire Mapping & Analysis',
          description:
            'Timely active-fire detection, burn severity indexing (dNBR), and historical fire regime analysis to strengthen prevention and ecological recovery.',
          deliverables: ['Burn severity mapping', 'Fuel & risk zonation', 'Post-fire regeneration tracking'],
          sensors: 'MODIS · VIIRS · Sentinel-2 SWIR',
        },
        {
          id: 'flood',
          code: 'SRV-04',
          title: 'Flood Mapping & Hydrologic Risk',
          description:
            'All-weather radar and optical flood extent mapping, bathymetric integration, and inundation modeling for resilient infrastructure and disaster response.',
          deliverables: ['SAR flood extent time-series', 'Exposure & vulnerability maps', 'Watershed risk diagnostics'],
          sensors: 'Sentinel-1 SAR · DEM · Optical Fusion',
        },
      ],
    },
    valueProps: {
      eyebrow: '03 / WHY SHOWMEWHERE',
      title: 'Harnessing Remote Sensing to Address Environmental Challenges',
      subtitle:
        'We combine rigorous geospatial science, cloud computing, and ecological field expertise to turn raw satellite streams into defensible decisions.',
      cards: [
        {
          title: 'Nature-Based Solutions Expertise',
          description:
            'We leverage Earth observation data to design, monitor, and verify ecosystem restoration, biodiversity conservation, and carbon projects with scientific rigor.',
          metric: 'REDD+ · ARR · NDC MRV',
        },
        {
          title: 'Comprehensive Land Use & Cover Mapping',
          description:
            'Our machine-learning classification pipelines provide accurate, reproducible land cover time-series enabling smarter territorial and resource management.',
          metric: '10m–30m Resolution',
        },
        {
          title: 'Advanced Fire and Flood Risk Analysis',
          description:
            'Combining radar and multispectral imagery, we identify fire and flood patterns even under heavy cloud cover to inform rapid mitigation and response.',
          metric: 'All-Weather SAR + Optical',
        },
      ],
    },
    portfolio: {
      eyebrow: '04 / SELECTED PROJECTS',
      title: 'Turning Satellite Data into Strategic Solutions',
      subtitle:
        'Explore standout projects that demonstrate technical rigor, scalable geospatial workflows, and measurable environmental impact.',
      filters: [
        { id: 'all', label: 'All Projects' },
        { id: 'carbon', label: 'Forest Carbon' },
        { id: 'flood', label: 'Flood Risk' },
        { id: 'lulc', label: 'Land Cover' },
        { id: 'fire', label: 'Fire Analysis' },
      ],
      viewDetails: 'Inspect Case Study',
      methodologyLabel: 'Methodology & Pipeline',
      impactLabel: 'Environmental Impact',
      sensorsLabel: 'Sensors & Stack',
      closeLabel: 'Close',
      projects: [
        {
          id: 'forest-carbon-assessment',
          category: 'carbon',
          categoryLabel: 'Carbon Stock Analysis',
          title: 'Advanced Forest Carbon Assessment',
          subtitle: 'Multi-sensor aboveground biomass estimation for REDD+ & ARR initiatives',
          region: 'Paraguay · Brazil · Panama · Indonesia',
          summary:
            'Integrated GEDI spaceborne LiDAR, Sentinel-1 SAR backscatter, and Sentinel-2 optical indices calibrated with field inventory plots to produce wall-to-wall carbon stock baselines.',
          methodology:
            'Random Forest and Gradient Boosting spatial models executed in Google Earth Engine and Python, validated via stratified cross-validation with full uncertainty propagation.',
          impact:
            'Delivered audit-ready carbon accounting layers supporting international climate finance, NDC MRV compliance, and long-term forest conservation.',
          metrics: [
            { label: 'SPATIAL RESOLUTION', value: '10 m' },
            { label: 'COUNTRIES', value: '6+' },
            { label: 'FRAMEWORK', value: 'REDD+ / MRV' },
          ],
          sensors: ['GEDI LiDAR', 'Sentinel-1 SAR', 'Sentinel-2', 'Google Earth Engine', 'Python'],
          image: '/images/portfolio-flood-carbon.jpg',
        },
        {
          id: 'flood-risk-mapping',
          category: 'flood',
          categoryLabel: 'Flood Impact Visualization',
          title: 'Comprehensive Flood Risk Mapping',
          subtitle: 'All-weather SAR inundation monitoring and river basin vulnerability diagnostics',
          region: 'Paraguay River Basin · South America',
          summary:
            'Combined multi-temporal Sentinel-1 C-band radar imagery with high-resolution elevation and hydrographic surveys to delineate peak flood extents and affected corridors.',
          methodology:
            'Automated backscatter thresholding and change-detection pipelines paired with bathymetric and terrain modeling in QGIS, Python, and R for rapid flood recurrence analysis.',
          impact:
            'Enabled local authorities and land planners to visualize high-risk floodplains, prioritize drainage interventions, and reduce socio-economic exposure.',
          metrics: [
            { label: 'ALL-WEATHER', value: 'SAR C-Band' },
            { label: 'REVISIT CYCLE', value: '6–12 Days' },
            { label: 'DELIVERY', value: 'GIS + Web' },
          ],
          sensors: ['Sentinel-1 SAR', 'DEM', 'QGIS', 'Python', 'R'],
          image: '/images/coastal-mangroves.jpg',
        },
        {
          id: 'mangrove-multitemporal',
          category: 'lulc',
          categoryLabel: 'Multitemporal Classification',
          title: 'Coastal Mangrove Dynamics & LULC',
          subtitle: 'Decadal monitoring of blue-carbon mangrove ecosystems and coastal conversion',
          region: 'Indonesia · Tropical Coastlines',
          summary:
            'Long-term Landsat and Sentinel-2 time-series analysis tracking mangrove extent, aquaculture expansion, and natural regeneration across dynamic coastal deltas.',
          methodology:
            'Cloud-free seasonal composites, spectral indices (MNDWI, NDVI, CMRI), and supervised classification trained on high-resolution reference samples.',
          impact:
            'Quantified coastal habitat loss and identified priority zones for blue-carbon restoration and community-led coastal protection.',
          metrics: [
            { label: 'TIME SERIES', value: '10+ Years' },
            { label: 'ECOSYSTEM', value: 'Blue Carbon' },
            { label: 'PLATFORM', value: 'GEE + QGIS' },
          ],
          sensors: ['Landsat 8/9', 'Sentinel-2', 'Google Earth Engine', 'JavaScript'],
          image: '/images/portfolio-flood-carbon.jpg',
        },
        {
          id: 'wildfire-severity',
          category: 'fire',
          categoryLabel: 'Fire Regime & Severity',
          title: 'Wildfire Burn Severity & Recovery Tracking',
          subtitle: 'Rapid post-fire dNBR diagnostics and landscape resilience monitoring',
          region: 'Gran Chaco · Cerrado',
          summary:
            'Near-real-time fire perimeter extraction and burn severity classification across dry forests and wetlands to guide emergency response and post-fire restoration.',
          methodology:
            'Pre- and post-fire NBR differencing (dNBR / RdNBR) using Sentinel-2 SWIR bands integrated with VIIRS thermal anomalies and wind/fuel covariates.',
          impact:
            'Provided actionable severity maps within days of containment, guiding targeted reforestation and firebreak planning.',
          metrics: [
            { label: 'INDEX', value: 'dNBR / RdNBR' },
            { label: 'THERMAL', value: 'VIIRS 375m' },
            { label: 'OPTICAL', value: 'Sentinel-2 20m' },
          ],
          sensors: ['Sentinel-2 SWIR', 'VIIRS', 'MODIS', 'Python', 'QGIS'],
          image: '/images/earth-globe.jpg',
        },
      ],
    },
    team: {
      eyebrow: '05 / THE TEAM',
      title: 'Specialists in Advanced Remote Sensing Solutions',
      subtitle:
        'A multidisciplinary team of environmental engineers, remote sensing scientists, biodiversity experts, and geospatial analysts.',
      members: [
        {
          id: 'carlos',
          name: 'Carlos Giménez',
          role: 'Director · Remote Sensing Scientist',
          bio: 'Environmental engineer with 9+ years in GIS and remote sensing. Led NDC MRV initiatives in Paraguay and REDD+/ARR carbon projects across Brazil, Panama, Nicaragua, Ghana, and Indonesia.',
          specialties: ['REDD+ & ARR', 'NDC MRV', 'Forest Carbon', 'Earth Observation'],
          tools: ['R', 'Python', 'JavaScript', 'QGIS', 'GEE'],
          linkedin: 'https://www.linkedin.com/in/carlos-gim%C3%A9nez-3b3267169/',
          initials: 'CG',
        },
        {
          id: 'cecilia',
          name: 'Cecilia Nuñez',
          role: 'GIS & Remote Sensing Analyst',
          bio: 'Environmental Engineer specializing in biodiversity conservation, participatory environmental processes, and spatial analysis for sustainable territorial management.',
          specialties: ['Biodiversity Conservation', 'Spatial Analysis', 'Participatory GIS'],
          tools: ['QGIS', 'Remote Sensing', 'Cartography'],
          initials: 'CN',
        },
        {
          id: 'alicia',
          name: 'Alicia Knapps',
          role: 'Biodiversity Expert',
          bio: 'Environmental Engineer and M.Sc. candidate in Wildlife & Biodiversity at the University of Freiburg. Experienced in carbon crediting methodologies, GHG accounting, and tropical bioacoustics.',
          specialties: ['Wildlife & Biodiversity', 'GHG Accounting', 'Carbon Methodologies', 'Bioacoustics'],
          tools: ['R', 'Acoustic Analysis', 'MRV'],
          linkedin: 'https://www.linkedin.com/in/alicia-mar%C3%ADa-knapps-46510514b/',
          initials: 'AK',
        },
        {
          id: 'diego',
          name: 'Diego Fernando Gómez Duarte',
          role: 'Senior Geographic Data Analyst',
          bio: 'Environmental Engineer & MSc. in Environmental Policy and Legislation with 7+ years in GIS, geoprocessing, and hydrographic/bathymetric surveys on the Paraguay River.',
          specialties: ['Geoprocessing', 'Hydrography & Bathymetry', 'Environmental Policy'],
          tools: ['QGIS', 'ArcGIS', 'GEE', 'Python', 'R', 'Power BI'],
          initials: 'DG',
        },
      ],
    },
    blog: {
      eyebrow: '06 / INSIGHTS & RESEARCH',
      title: 'Blog',
      subtitle:
        'Explore articles and technical analyses on remote sensing, environmental monitoring, and land use innovations.',
      readArticle: 'Read Article',
      closeArticle: 'Close Article',
      posts: [
        {
          id: 'mangroves-indonesia',
          date: 'Oct 4, 2025',
          readTime: '5 min read',
          tag: 'Remote Sensing',
          title: 'Advancements in Remote Sensing for Sustainable Practices',
          excerpt:
            'Mapping Indonesia’s Mangroves Over Time: A multitemporal classification study showcasing how satellite archives empower coastal conservation.',
          image: '/images/coastal-mangroves.jpg',
          paragraphs: [
            'Mangrove ecosystems store up to four times more carbon per hectare than terrestrial tropical forests while buffering coastal communities against storm surges and erosion. Yet tracking their rapid transformation across thousands of islands has historically been a monumental challenge.',
            'Using cloud-native Earth observation platforms like Google Earth Engine alongside multi-decadal Landsat and Sentinel-2 archives, our team builds reproducible multitemporal classification pipelines that isolate tidal water fluctuations from true canopy gain or loss.',
            'By combining spectral indices such as MNDWI and NDVI with radar backscatter from Sentinel-1, stakeholders gain transparent, audit-ready maps that directly guide blue-carbon restoration and sustainable coastal zoning.',
          ],
        },
        {
          id: 'lulc-classifications',
          date: 'Oct 4, 2025',
          readTime: '4 min read',
          tag: 'Land Cover',
          title: 'Land Cover and Land Use Classifications: How We See and Understand Changes on Our Planet',
          excerpt:
            'Have you ever wondered how we know how much deforestation has occurred or how agricultural frontiers evolve over time? Here is how Earth observation reveals the story.',
          image: '/images/portfolio-flood-carbon.jpg',
          paragraphs: [
            'Every pixel captured by an orbiting satellite carries a spectral signature—reflectance across visible, near-infrared, and shortwave-infrared wavelengths—that reveals whether a patch of Earth is primary forest, cropland, wetland, or urban infrastructure.',
            'Distinguishing Land Cover (the biophysical surface) from Land Use (how humans manage that surface) requires combining multi-season satellite composites with machine-learning classifiers and rigorous field-validated reference datasets.',
            'When executed with transparent accuracy assessments, LULC time-series become the backbone of deforestation-free supply chains, national greenhouse gas inventories, and regional conservation planning.',
          ],
        },
      ],
    },
    resources: {
      eyebrow: '07 / TECHNICAL FAQ & RESOURCES',
      title: 'Harnessing Earth Observation for Nature-Based Solutions',
      subtitle:
        'Common technical questions about our satellite methodologies, data sources, and project deliverables.',
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'How does ShowMeWhere ensure accuracy in Land Use & Land Cover (LULC) mapping?',
          a: 'We follow best-practice stratified sampling and independent validation protocols, reporting confusion matrices, user’s/producer’s accuracy, and area-adjusted confidence intervals alongside every map deliverable.',
        },
        {
          q: 'Which satellite sensors and standards do you use for Forest Carbon assessments?',
          a: 'We integrate GEDI spaceborne LiDAR, Sentinel-1 SAR, ALOS PALSAR, and Sentinel-2 optical series calibrated with field plot measurements, aligned with IPCC guidelines, REDD+, ARR, and national NDC MRV requirements.',
        },
        {
          q: 'Can you map floods and fires when regions are covered by clouds or smoke?',
          a: 'Yes. For floods we rely primarily on Synthetic Aperture Radar (Sentinel-1 SAR), which penetrates cloud cover day and night. For fire mapping we fuse thermal anomalies (VIIRS/MODIS) with cloud-free Sentinel-2 SWIR composites.',
        },
        {
          q: 'In what formats are final deliverables provided?',
          a: 'All deliverables can be supplied as cloud-optimized GeoTIFFs (COGs), GeoPackages/Shapefiles, Google Earth Engine assets, interactive web maps, Power BI dashboards, and technical audit reports.',
        },
      ],
    },
    contact: {
      eyebrow: '08 / GET IN TOUCH',
      title: 'Contact us',
      subtitle:
        'Ready to turn satellite data into actionable environmental intelligence? Tell us about your study area, objectives, and timeline.',
      highlights: [
        { label: 'RESPONSE TIME', value: '< 24–48 business hours' },
        { label: 'ENGAGEMENTS', value: 'Consultancy · MRV · Custom GIS Pipelines' },
        { label: 'LANGUAGES', value: 'English · Español' },
      ],
      form: {
        name: 'Name *',
        namePlaceholder: 'Your full name',
        email: 'Email *',
        emailPlaceholder: 'you@organization.org',
        subject: 'Subject',
        subjectPlaceholder: 'e.g. Forest Carbon Baseline / Flood Risk Study',
        message: 'Message *',
        messagePlaceholder: 'Tell us about your project, area of interest, and goals...',
        submit: 'Submit Inquiry',
        sending: 'Sending...',
        successTitle: 'Message received',
        successBody:
          'Thank you for reaching out to ShowMeWhere. Our geospatial team will review your inquiry and reply shortly.',
        sendAnother: 'Send another message',
      },
    },
    footer: {
      tagline: 'Advanced Remote Sensing & Geospatial Data Science for a sustainable planet.',
      rights: 'All rights reserved.',
      navTitle: 'Navigation',
      connectTitle: 'Connect',
    },
  },

  es: {
    nav: {
      services: 'Servicios',
      portfolio: 'Portafolio',
      about: 'Equipo',
      blog: 'Blog',
      resources: 'Recursos',
      contact: 'Contacto',
      cta: 'Iniciar Proyecto',
    },
    hero: {
      badge: 'OBSERVACIÓN TERRESTRE · CIENCIA DE DATOS GEOESPACIALES',
      subheadline:
        'Brindamos análisis avanzados de teledetección que impulsan decisiones sostenibles de gestión ambiental y territorial.',
      headline: 'Expertos en teledetección avanzada y Ciencia de Datos Geoespaciales',
      ctaPrimary: 'Ver Servicios',
      ctaSecondary: 'Explorar Portafolio',
      telemetry: [
        { label: 'CONSTELACIONES', value: 'Sentinel · Landsat · Planet · SAR' },
        { label: 'ESPECIALIDAD', value: 'REDD+ · MRV · SbN · Riesgos' },
        { label: 'COBERTURA', value: 'LATAM · África · Sudeste Asiático' },
      ],
    },
    solutions: {
      eyebrow: '01 / SOLUCIONES DE OBSERVACIÓN TERRESTRE',
      title: 'Descubre Soluciones Expertas en Teledetección',
      intro:
        'Aprovecha la teledetección de última generación para optimizar la gestión forestal y del territorio, analizar desastres naturales e implementar prácticas ambientales sostenibles.',
      bullets: [
        'Mapeo avanzado de uso y cobertura del suelo para diagnósticos ambientales precisos',
        'Mapeo preciso de carbono forestal para respaldar la acción climática y la conservación',
        'Detección y análisis integral de incendios para prevención y respuesta ante emergencias',
        'Mapeo de inundaciones y análisis satelital para una gestión efectiva del riesgo',
      ],
      cta: 'Conoce al Equipo',
      globeCaption: 'MONITOREO ORBITAL · ANÁLISIS MULTITEMPORAL',
    },
    services: {
      eyebrow: '02 / CAPACIDADES PRINCIPALES',
      title: 'Teledetección Innovadora para Soluciones Basadas en la Naturaleza',
      subtitle:
        'Explora nuestra experiencia en observación de la Tierra para entregar mapas de cobertura, evaluaciones de carbono forestal y análisis dinámicos de incendios e inundaciones.',
      items: [
        {
          id: 'lulc',
          code: 'SRV-01',
          title: 'Mapeo de Uso y Cobertura del Suelo',
          description:
            'Clasificación multitemporal detallada y monitoreo de superficies terrestres, líneas base de deforestación y transiciones ecosistémicas para la planificación estratégica.',
          deliverables: ['Mapas LULC multitemporales', 'Matrices de precisión y error', 'Tableros de detección de cambios'],
          sensors: 'Sentinel-2 · Landsat 8/9 · PlanetScope',
        },
        {
          id: 'carbon',
          code: 'SRV-02',
          title: 'Mapeo de Carbono Forestal',
          description:
            'Evaluación de alta integridad de biomasa aérea y reservas de carbono forestal alineada con esquemas REDD+, ARR y marcos nacionales de MRV para NDC.',
          deliverables: ['Capas de biomasa y carbono', 'Reportes GEI y MRV', 'Modelos de fusión GEDI + SAR'],
          sensors: 'GEDI LiDAR · Sentinel-1 · ALOS PALSAR',
        },
        {
          id: 'fire',
          code: 'SRV-03',
          title: 'Mapeo y Análisis de Incendios',
          description:
            'Detección oportuna de focos activos, índices de severidad de quema (dNBR) y análisis de regímenes históricos de fuego para fortalecer la prevención y recuperación.',
          deliverables: ['Mapas de severidad de quema', 'Zonificación de riesgo y combustible', 'Seguimiento post-incendio'],
          sensors: 'MODIS · VIIRS · Sentinel-2 SWIR',
        },
        {
          id: 'flood',
          code: 'SRV-04',
          title: 'Mapeo de Inundaciones y Riesgo Hídrico',
          description:
            'Mapeo de extensión de inundaciones mediante radar y sensores ópticos, integración batimétrica y modelado hídrico para infraestructura resiliente.',
          deliverables: ['Series temporales SAR de inundación', 'Mapas de exposición y vulnerabilidad', 'Diagnósticos de cuenca'],
          sensors: 'Sentinel-1 SAR · DEM · Fusión Óptica',
        },
      ],
    },
    valueProps: {
      eyebrow: '03 / POR QUÉ SHOWMEWHERE',
      title: 'Teledetección Aplicada a los Grandes Desafíos Ambientales',
      subtitle:
        'Combinamos rigor científico geoespacial, computación en la nube y experiencia en campo para transformar imágenes satelitales en decisiones defendibles.',
      cards: [
        {
          title: 'Especialistas en Soluciones Basadas en la Naturaleza',
          description:
            'Utilizamos datos de observación terrestre para diseñar, monitorear y verificar proyectos de restauración ecológica, conservación de biodiversidad y carbono.',
          metric: 'REDD+ · ARR · NDC MRV',
        },
        {
          title: 'Mapeo Integral de Uso y Cobertura del Suelo',
          description:
            'Nuestros flujos de machine learning generan series temporales precisas y reproducibles que permiten una gestión inteligente del territorio y los recursos.',
          metric: 'Resolución 10m–30m',
        },
        {
          title: 'Análisis Avanzado de Riesgos de Incendio e Inundación',
          description:
            'Al fusionar imágenes de radar y multiespectrales, identificamos patrones de fuego e inundación incluso bajo nubosidad densa para mitigar impactos.',
          metric: 'Radar SAR + Óptico',
        },
      ],
    },
    portfolio: {
      eyebrow: '04 / PROYECTOS DESTACADOS',
      title: 'Transformando Datos Satelitales en Soluciones Estratégicas',
      subtitle:
        'Explora proyectos que demuestran rigor técnico, flujos geoespaciales escalables e impacto ambiental medible.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'carbon', label: 'Carbono Forestal' },
        { id: 'flood', label: 'Inundaciones' },
        { id: 'lulc', label: 'Cobertura' },
        { id: 'fire', label: 'Incendios' },
      ],
      viewDetails: 'Ver Caso de Estudio',
      methodologyLabel: 'Metodología y Flujo Técnico',
      impactLabel: 'Impacto Ambiental',
      sensorsLabel: 'Sensores y Stack',
      closeLabel: 'Cerrar',
      projects: [
        {
          id: 'forest-carbon-assessment',
          category: 'carbon',
          categoryLabel: 'Análisis de Stock de Carbono',
          title: 'Evaluación Avanzada de Carbono Forestal',
          subtitle: 'Estimación multisensor de biomasa aérea para iniciativas REDD+ y ARR',
          region: 'Paraguay · Brasil · Panamá · Indonesia',
          summary:
            'Integración de LiDAR espacial GEDI, retrodispersión radar Sentinel-1 e índices ópticos Sentinel-2 calibrados con parcelas de inventario en campo.',
          methodology:
            'Modelos espaciales Random Forest y Gradient Boosting ejecutados en Google Earth Engine y Python, con validación cruzada estratificada y propagación de incertidumbre.',
          impact:
            'Generación de capas de contabilidad de carbono auditables para financiamiento climático, cumplimiento NDC MRV y conservación forestal a largo plazo.',
          metrics: [
            { label: 'RESOLUCIÓN', value: '10 m' },
            { label: 'PAÍSES', value: '6+' },
            { label: 'MARCO', value: 'REDD+ / MRV' },
          ],
          sensors: ['GEDI LiDAR', 'Sentinel-1 SAR', 'Sentinel-2', 'Google Earth Engine', 'Python'],
          image: '/images/portfolio-flood-carbon.jpg',
        },
        {
          id: 'flood-risk-mapping',
          category: 'flood',
          categoryLabel: 'Visualización de Impacto Hídrico',
          title: 'Mapeo Integral de Riesgo de Inundaciones',
          subtitle: 'Monitoreo radar SAR todo-clima y diagnóstico de vulnerabilidad de cuencas',
          region: 'Cuenca del Río Paraguay · Sudamérica',
          summary:
            'Combinación de series multitemporales radar Sentinel-1 banda C con modelos de elevación y relevamientos hidrográficos para delimitar manchas de inundación.',
          methodology:
            'Pipelines automatizados de umbralización radar y detección de cambios integrados con batimetría y modelado en QGIS, Python y R.',
          impact:
            'Permitió a planificadores y autoridades visualizar llanuras de alto riesgo, priorizar obras y reducir la exposición socioeconómica.',
          metrics: [
            { label: 'TODO CLIMA', value: 'SAR Banda C' },
            { label: 'REVISITA', value: '6–12 Días' },
            { label: 'ENTREGA', value: 'SIG + Web' },
          ],
          sensors: ['Sentinel-1 SAR', 'DEM', 'QGIS', 'Python', 'R'],
          image: '/images/coastal-mangroves.jpg',
        },
        {
          id: 'mangrove-multitemporal',
          category: 'lulc',
          categoryLabel: 'Clasificación Multitemporal',
          title: 'Dinámica de Manglares Costeros y LULC',
          subtitle: 'Monitoreo decadal de ecosistemas de carbono azul y transformación costera',
          region: 'Indonesia · Costas Tropicales',
          summary:
            'Análisis de series históricas Landsat y Sentinel-2 para rastrear extensión de manglares, expansión acuícola y regeneración natural en deltas costeros.',
          methodology:
            'Compuestos estacionales libres de nubes, índices espectrales (MNDWI, NDVI, CMRI) y clasificación supervisada entrenada con muestras de alta resolución.',
          impact:
            'Cuantificación precisa de pérdida de hábitat costero e identificación de zonas prioritarias para restauración de carbono azul.',
          metrics: [
            { label: 'SERIE TEMPORAL', value: '10+ Años' },
            { label: 'ECOSISTEMA', value: 'Carbono Azul' },
            { label: 'PLATAFORMA', value: 'GEE + QGIS' },
          ],
          sensors: ['Landsat 8/9', 'Sentinel-2', 'Google Earth Engine', 'JavaScript'],
          image: '/images/portfolio-flood-carbon.jpg',
        },
        {
          id: 'wildfire-severity',
          category: 'fire',
          categoryLabel: 'Régimen y Severidad de Fuego',
          title: 'Severidad de Incendios y Recuperación Vegetal',
          subtitle: 'Diagnóstico rápido post-incendio (dNBR) y monitoreo de resiliencia del paisaje',
          region: 'Gran Chaco · Cerrado',
          summary:
            'Extracción casi en tiempo real de perímetros quemados y clasificación de severidad en bosques secos y humedales para guiar la respuesta y restauración.',
          methodology:
            'Diferenciación espectral NBR pre y post-incendio (dNBR / RdNBR) con bandas SWIR de Sentinel-2 combinadas con anomalías térmicas VIIRS.',
          impact:
            'Mapas accionables de severidad entregados pocos días después de la contención, orientando reforestación y cortafuegos.',
          metrics: [
            { label: 'ÍNDICE', value: 'dNBR / RdNBR' },
            { label: 'TÉRMICO', value: 'VIIRS 375m' },
            { label: 'ÓPTICO', value: 'Sentinel-2 20m' },
          ],
          sensors: ['Sentinel-2 SWIR', 'VIIRS', 'MODIS', 'Python', 'QGIS'],
          image: '/images/earth-globe.jpg',
        },
      ],
    },
    team: {
      eyebrow: '05 / NUESTRO EQUIPO',
      title: 'Especialistas en Soluciones Avanzadas de Teledetección',
      subtitle:
        'Un equipo multidisciplinario de ingenieros ambientales, científicos de teledetección, expertos en biodiversidad y analistas geoespaciales.',
      members: [
        {
          id: 'carlos',
          name: 'Carlos Giménez',
          role: 'Director · Científico en Teledetección',
          bio: 'Ingeniero ambiental con más de 9 años en SIG y teledetección. Lideró iniciativas NDC MRV en Paraguay y proyectos de carbono REDD+/ARR en Brasil, Panamá, Nicaragua, Ghana e Indonesia.',
          specialties: ['REDD+ y ARR', 'NDC MRV', 'Carbono Forestal', 'Observación Terrestre'],
          tools: ['R', 'Python', 'JavaScript', 'QGIS', 'GEE'],
          linkedin: 'https://www.linkedin.com/in/carlos-gim%C3%A9nez-3b3267169/',
          initials: 'CG',
        },
        {
          id: 'cecilia',
          name: 'Cecilia Nuñez',
          role: 'Analista SIG y Teledetección',
          bio: 'Ingeniera Ambiental enfocada en conservación de la biodiversidad, procesos ambientales participativos y análisis espacial para la gestión sostenible del territorio.',
          specialties: ['Conservación de Biodiversidad', 'Análisis Espacial', 'SIG Participativo'],
          tools: ['QGIS', 'Teledetección', 'Cartografía'],
          initials: 'CN',
        },
        {
          id: 'alicia',
          name: 'Alicia Knapps',
          role: 'Experta en Biodiversidad',
          bio: 'Ingeniera Ambiental y candidata a M.Sc. en Vida Silvestre y Biodiversidad en la Universidad de Friburgo. Experta en metodologías de créditos de carbono, contabilidad GEI y bioacústica tropical.',
          specialties: ['Vida Silvestre', 'Contabilidad GEI', 'Metodologías de Carbono', 'Bioacústica'],
          tools: ['R', 'Análisis Acústico', 'MRV'],
          linkedin: 'https://www.linkedin.com/in/alicia-mar%C3%ADa-knapps-46510514b/',
          initials: 'AK',
        },
        {
          id: 'diego',
          name: 'Diego Fernando Gómez Duarte',
          role: 'Analista Senior de Datos Geográficos',
          bio: 'Ingeniero Ambiental y MSc. en Política y Legislación Ambiental con más de 7 años en SIG, geoprocesamiento y relevamientos hidrográficos/batimétricos en el Río Paraguay.',
          specialties: ['Geoprocesamiento', 'Hidrografía y Batimetría', 'Política Ambiental'],
          tools: ['QGIS', 'ArcGIS', 'GEE', 'Python', 'R', 'Power BI'],
          initials: 'DG',
        },
      ],
    },
    blog: {
      eyebrow: '06 / ARTÍCULOS E INVESTIGACIÓN',
      title: 'Blog',
      subtitle:
        'Explora artículos y análisis técnicos sobre teledetección, monitoreo ambiental e innovación en el uso del suelo.',
      readArticle: 'Leer Artículo',
      closeArticle: 'Cerrar Artículo',
      posts: [
        {
          id: 'mangroves-indonesia',
          date: '4 Oct 2025',
          readTime: '5 min de lectura',
          tag: 'Teledetección',
          title: 'Avances en Teledetección para Prácticas Sostenibles',
          excerpt:
            'Mapeando los manglares de Indonesia a lo largo del tiempo: un estudio de clasificación multitemporal que potencia la conservación costera.',
          image: '/images/coastal-mangroves.jpg',
          paragraphs: [
            'Los ecosistemas de manglares almacenan hasta cuatro veces más carbono por hectárea que los bosques tropicales terrestres, además de proteger a las comunidades costeras frente a marejadas y erosión.',
            'Mediante plataformas de observación terrestre en la nube como Google Earth Engine y archivos históricos de Landsat y Sentinel-2, construimos flujos de clasificación multitemporal reproducibles que separan la dinámica de mareas de la pérdida o recuperación real del dosel.',
            'Al combinar índices espectrales (MNDWI y NDVI) con retrodispersión radar de Sentinel-1, los tomadores de decisiones obtienen mapas auditables para la restauración de carbono azul y el ordenamiento costero.',
          ],
        },
        {
          id: 'lulc-classifications',
          date: '4 Oct 2025',
          readTime: '4 min de lectura',
          tag: 'Cobertura del Suelo',
          title: 'Clasificaciones de Uso y Cobertura del Suelo: Cómo Entendemos los Cambios en Nuestro Planeta',
          excerpt:
            '¿Alguna vez te preguntaste cómo sabemos cuánta deforestación ocurrió o cómo evolucionan las fronteras agrícolas? Así es como la observación satelital cuenta la historia.',
          image: '/images/portfolio-flood-carbon.jpg',
          paragraphs: [
            'Cada píxel capturado por un satélite en órbita contiene una firma espectral —reflectancia en bandas visibles, infrarrojo cercano e infrarrojo de onda corta— que revela si una superficie corresponde a bosque primario, cultivo, humedal o infraestructura urbana.',
            'Diferenciar Cobertura del Suelo (superficie biofísica) de Uso del Suelo (gestión humana) exige combinar compuestos satelitales multiestacionales con algoritmos de aprendizaje automático y muestras validadas en campo.',
            'Cuando se acompañan de evaluaciones transparentes de precisión, las series temporales LULC se convierten en la base de cadenas de suministro libres de deforestación, inventarios nacionales de GEI y planes de conservación.',
          ],
        },
      ],
    },
    resources: {
      eyebrow: '07 / PREGUNTAS FRECUENTES Y RECURSOS',
      title: 'Observación Terrestre para Soluciones Basadas en la Naturaleza',
      subtitle:
        'Respuestas técnicas sobre nuestras metodologías satelitales, fuentes de datos y entregables.',
      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        {
          q: '¿Cómo garantiza ShowMeWhere la precisión en el mapeo de Uso y Cobertura del Suelo (LULC)?',
          a: 'Aplicamos protocolos de muestreo estratificado y validación independiente, entregando matrices de confusión, precisión del usuario/productor e intervalos de confianza ajustados por área junto con cada mapa.',
        },
        {
          q: '¿Qué sensores satelitales y estándares utilizan para evaluaciones de Carbono Forestal?',
          a: 'Integramos LiDAR espacial GEDI, radar Sentinel-1 SAR, ALOS PALSAR y series ópticas Sentinel-2 calibradas con parcelas de campo, alineados con directrices IPCC, REDD+, ARR y marcos nacionales NDC MRV.',
        },
        {
          q: '¿Es posible mapear inundaciones e incendios en zonas con nubes o humo?',
          a: 'Sí. Para inundaciones utilizamos principalmente radar de apertura sintética (Sentinel-1 SAR), que atraviesa nubes de día y de noche. Para incendios fusionamos anomalías térmicas (VIIRS/MODIS) con compuestos SWIR de Sentinel-2.',
        },
        {
          q: '¿En qué formatos entregan los resultados finales?',
          a: 'Entregamos archivos Cloud-Optimized GeoTIFF (COG), GeoPackage/Shapefile, activos en Google Earth Engine, mapas web interactivos, tableros Power BI e informes técnicos auditables.',
        },
      ],
    },
    contact: {
      eyebrow: '08 / CONTACTO',
      title: 'Contáctanos',
      subtitle:
        '¿Listo para convertir datos satelitales en inteligencia ambiental accionable? Cuéntanos sobre tu área de estudio, objetivos y plazos.',
      highlights: [
        { label: 'TIEMPO DE RESPUESTA', value: '< 24–48 horas hábiles' },
        { label: 'MODALIDADES', value: 'Consultoría · MRV · Pipelines SIG a medida' },
        { label: 'IDIOMAS', value: 'Español · English' },
      ],
      form: {
        name: 'Nombre *',
        namePlaceholder: 'Tu nombre completo',
        email: 'Correo electrónico *',
        emailPlaceholder: 'tu@organizacion.org',
        subject: 'Asunto',
        subjectPlaceholder: 'Ej. Línea base de carbono forestal / Estudio de inundaciones',
        message: 'Mensaje *',
        messagePlaceholder: 'Cuéntanos sobre tu proyecto, zona de interés y objetivos...',
        submit: 'Enviar Consulta',
        sending: 'Enviando...',
        successTitle: 'Mensaje recibido',
        successBody:
          'Gracias por contactar a ShowMeWhere. Nuestro equipo geoespacial revisará tu consulta y te responderá a la brevedad.',
        sendAnother: 'Enviar otro mensaje',
      },
    },
    footer: {
      tagline: 'Teledetección Avanzada y Ciencia de Datos Geoespaciales para un planeta sostenible.',
      rights: 'Todos los derechos reservados.',
      navTitle: 'Navegación',
      connectTitle: 'Conectar',
    },
  },
};
