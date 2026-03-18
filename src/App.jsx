import { useEffect, useMemo, useState } from 'react';

const slides = [
  {
    eyebrow: 'Global Intelligence. Local Excellence.',
    title: 'Transforming Enterprises with AI, IoT & Cybersecurity',
    desc:
      'Bizzapt Enterprises delivers intelligent, secure, and scalable technology solutions for corporates across Saudi Arabia, India, and beyond.',
    accent: 'AI • Cybersecurity • IoT',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80',
  },
  {
    eyebrow: 'Line of Provisions',
    title: 'Securing Digital Futures for Modern Enterprises',
    desc:
      'From critical infrastructure to cyber resilience, we help organizations modernize confidently with future-ready architecture.',
    accent: 'Security • Infrastructure • Continuity',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80',
  },
  {
    eyebrow: 'Saudi Elegance. Hyderabad Innovation.',
    title: 'Engineering Connected, Scalable Business Ecosystems',
    desc:
      'We combine cultural understanding, enterprise design, and technical depth to create impactful digital transformation journeys.',
    accent: 'Cloud • Connectivity • Intelligence',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80',
  },
];

const services = [
  {
    title: 'AI & Predictive Analytics',
    desc: 'Intelligent systems and data-driven insights for enterprise growth.',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Cybersecurity Solutions',
    desc: 'Advanced protection, monitoring, and resilience for digital operations.',
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'IoT Solutions',
    desc: 'Connected ecosystems for smarter operations and real-time visibility.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Managed IT & Operations',
    desc: 'Reliable support and streamlined IT services for modern businesses.',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Hybrid Cloud Solutions',
    desc: 'Scalable cloud environments designed for performance and flexibility.',
    image:
      'https://images.unsplash.com/photo-1451188502541-13943edb6acb?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'ICT Infrastructure',
    desc: 'Robust enterprise infrastructure built for security and continuity.',
    image:
      'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'VSAT & Connectivity',
    desc: 'Seamless communication infrastructure for distributed operations.',
    image:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Data Center Services',
    desc: 'High-availability architecture and secure data center solutions.',
    image:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80',
  },
];

const offices = [
  {
    city: 'Riyadh',
    region: 'Saudi Arabia',
    desc:
      'Serving enterprises with culturally aligned digital transformation, cybersecurity, and infrastructure solutions.',
    image:
      'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1400&q=80',
  },
  {
    city: 'Hyderabad',
    region: 'India',
    desc:
      'Driving innovation, engineering, and delivery with strong technical capability and global execution standards.',
    image:
      'https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?auto=format&fit=crop&w=1400&q=80',
  },
];

const caseStudies = [
  {
    title: 'Enterprise Security Modernization',
    result:
      'Reduced risk exposure and strengthened cyber posture through multi-layered protection.',
    image:
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Smart Operations with IoT',
    result:
      'Enabled connected monitoring and operational visibility for faster decision-making.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Cloud & Infrastructure Optimization',
    result:
      'Improved scalability, business continuity, and system performance across locations.',
    image:
      'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1000&q=80',
  },
];

const translations = {
  en: {
    dir: 'ltr',
    nav: ['Home', 'Services', 'Case Studies', 'About', 'Careers', 'Contact'],
    quote: 'Request Quote',
    explore: 'Explore Services',
    trusted: 'Trusted by enterprises across Saudi Arabia & India',
    capabilities: 'Core Capabilities',
    servicesTitle: 'Enterprise solutions built for scale, resilience, and innovation.',
    servicesDesc:
      'Bizzapt Enterprises brings together intelligent technologies, secure systems, and reliable infrastructure to support ambitious organizations in rapidly evolving markets.',
    why: 'Why Bizzapt',
    whyTitle: 'Saudi elegance. Hyderabad innovation. Global enterprise thinking.',
    whyDesc:
      'We blend market awareness, engineering strength, and enterprise-grade delivery to support organizations seeking secure transformation, connected systems, and scalable digital operations.',
    whyPoints: [
      'Enterprise-grade IT strategy and execution',
      'Culturally aligned presence across Saudi Arabia and India',
      'Scalable, future-ready architecture',
      'Strong focus on cybersecurity, cloud, and connected intelligence',
    ],
    global: 'Global Presence',
    globalTitle: 'A cross-border identity with enterprise execution.',
    caseTitle: 'Real business outcomes powered by secure, intelligent technology.',
    caseDesc:
      'Success stories can later be expanded into fully detailed project pages with metrics, industries, challenges, and delivery models.',
    careers: 'Careers & Growth',
    careersTitle: 'Build your future with a culture of learning, leadership, and innovation.',
    careersDesc:
      'At Bizzapt Enterprises, we want talent to grow through mentorship, technical excellence, collaborative projects, and continuous professional development.',
    careerPoints: [
      'Training & development programs',
      'Mentorship and leadership support',
      'Career opportunities across domains',
      'Recognition of employee achievements',
    ],
    ready: 'Ready to Transform Your Business?',
    readyTitle: 'Let’s build secure, scalable, and intelligent enterprise solutions together.',
    readyDesc:
      'This section can connect to a lead generation form, downloadable brochures, and contact workflows in the next phase.',
    contact: 'Contact',
    developer: 'Developer',
    contributor: 'Contributor',
    quickLinks: 'Quick Links',
    language: 'Language',
    line: 'Line of Provisions',
    saudiStrip: 'Saudi Arabia • UAE • India',
  },
  ar: {
    dir: 'rtl',
    nav: ['الرئيسية', 'الخدمات', 'دراسات الحالة', 'من نحن', 'الوظائف', 'اتصل بنا'],
    quote: 'اطلب عرض سعر',
    explore: 'استكشف الخدمات',
    trusted: 'موثوق من قبل المؤسسات في المملكة العربية السعودية والهند',
    capabilities: 'القدرات الأساسية',
    servicesTitle: 'حلول مؤسسية مصممة للتوسع والمرونة والابتكار.',
    servicesDesc:
      'تجمع بيزابت إنتربرايزس بين التقنيات الذكية والأنظمة الآمنة والبنية التحتية الموثوقة لدعم المؤسسات الطموحة في الأسواق المتسارعة.',
    why: 'لماذا بيزابت',
    whyTitle: 'أناقة سعودية. ابتكار حيدرآبادي. فكر مؤسسي عالمي.',
    whyDesc:
      'نمزج بين فهم السوق والقوة الهندسية والتنفيذ المؤسسي لدعم الجهات التي تسعى إلى التحول الآمن والأنظمة المتصلة والعمليات الرقمية القابلة للتوسع.',
    whyPoints: [
      'استراتيجية وتنفيذ تقني بمستوى مؤسسي',
      'حضور متوافق ثقافيًا في السعودية والهند',
      'هندسة مستقبلية قابلة للتوسع',
      'تركيز قوي على الأمن السيبراني والسحابة والأنظمة الذكية المتصلة',
    ],
    global: 'الحضور العالمي',
    globalTitle: 'هوية عابرة للحدود مع تنفيذ مؤسسي قوي.',
    caseTitle: 'نتائج أعمال حقيقية تقودها التكنولوجيا الذكية والآمنة.',
    caseDesc:
      'يمكن توسيع قصص النجاح لاحقًا إلى صفحات مشاريع كاملة تتضمن المقاييس والقطاعات والتحديات ونماذج التنفيذ.',
    careers: 'الوظائف والتطوير',
    careersTitle: 'ابنِ مستقبلك ضمن ثقافة من التعلم والقيادة والابتكار.',
    careersDesc:
      'في بيزابت إنتربرايزس نريد للمواهب أن تنمو من خلال الإرشاد والتميز التقني والمشاريع التعاونية والتطوير المهني المستمر.',
    careerPoints: [
      'برامج التدريب والتطوير',
      'الإرشاد ودعم القيادة',
      'فرص مهنية عبر مجالات متعددة',
      'الاعتراف بإنجازات الموظفين',
    ],
    ready: 'هل أنتم مستعدون لتحويل أعمالكم؟',
    readyTitle: 'دعونا نبني معًا حلولاً مؤسسية ذكية وآمنة وقابلة للتوسع.',
    readyDesc:
      'يمكن ربط هذا القسم لاحقًا بنموذج توليد العملاء المحتملين والكتيبات القابلة للتنزيل ومسارات التواصل.',
    contact: 'اتصل بنا',
    developer: 'المطوّرة',
    contributor: 'المساهم',
    quickLinks: 'روابط سريعة',
    language: 'اللغة',
    line: 'خط التوفير',
    saudiStrip: 'السعودية • الإمارات • الهند',
  },
};

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const t = useMemo(() => translations[lang], [lang]);

  return (
    <div dir={t.dir} className={`app ${lang === 'ar' ? 'arabic' : ''}`}>
      <div className="page-glow" />

      <header className="site-header">
        <div className="container nav-wrap">
          <a className="logo" href="#home">
            <img src="/logo-full.png" alt="Bizzapt Enterprises logo" />
          </a>

          <nav className="desktop-nav">
            <a href="#home">{t.nav[0]}</a>
            <a href="#services">{t.nav[1]}</a>
            <a href="#case-studies">{t.nav[2]}</a>
            <a href="#about">{t.nav[3]}</a>
            <a href="#careers">{t.nav[4]}</a>
            <a href="#contact">{t.nav[5]}</a>
          </nav>

          <div className="nav-actions">
            <button className="ghost-btn" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>
              {lang === 'en' ? 'EN | AR' : 'AR | EN'}
            </button>
            <button className="primary-btn">{t.quote}</button>
          </div>
        </div>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-bg">
          <img src={slides[activeSlide].image} alt={slides[activeSlide].title} />
          <div className="hero-overlay" />
          <div className="hero-grid" />
        </div>

        <div className="container hero-layout">
          <div className="hero-copy glass-card">
            <div className="eyebrow">{slides[activeSlide].eyebrow}</div>
            <div className="hero-strip">{t.saudiStrip}</div>
            <h1>{slides[activeSlide].title}</h1>
            <p>{slides[activeSlide].desc}</p>
            <div className="accent-pill">{slides[activeSlide].accent}</div>
            <div className="hero-actions">
              <button className="light-btn">{t.explore}</button>
              <button className="outline-btn">{t.quote}</button>
            </div>
            <div className="hero-dots">
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  className={index === activeSlide ? 'dot active' : 'dot'}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="hero-brand-card glass-card">
            <div className="mini-badge">Enterprise Ready</div>
            <img className="brand-icon" src="/logo-icon.png" alt="Bizzapt icon" />
            <div className="hero-feature-grid">
              <div className="hero-feature-card">
                <span>Smart</span>
                <strong>AI Solutions</strong>
              </div>
              <div className="hero-feature-card">
                <span>Secure</span>
                <strong>Cyber Defense</strong>
              </div>
              <div className="hero-feature-card">
                <span>Connected</span>
                <strong>IoT Systems</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-content">
          <p>{t.trusted}</p>
          <div className="trust-tags">
            <span>Enterprise IT</span>
            <span>Digital Transformation</span>
            <span>Cybersecurity</span>
            <span>AI & IoT</span>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <div className="section-head centered">
            <div className="section-tag">{t.capabilities}</div>
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesDesc}</p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <div className="card-image-wrap">
                  <img src={service.image} alt={service.title} />
                  <div className="image-gradient" />
                </div>
                <div className="card-copy">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a href="#contact">Learn more →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section dark-section">
        <div className="dark-grid" />
        <div className="container split-layout about-layout">
          <div className="image-panel">
            <img
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80"
              alt="Premium corporate environment"
            />
          </div>
          <div className="text-panel">
            <div className="section-tag light">{t.why}</div>
            <h2>{t.whyTitle}</h2>
            <p>{t.whyDesc}</p>
            <div className="feature-grid">
              {t.whyPoints.map((item) => (
                <div key={item} className="feature-box">
                  <span>✦</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-tag">{t.global}</div>
            <h2>{t.globalTitle}</h2>
          </div>
          <div className="office-grid">
            {offices.map((office) => (
              <article key={office.city} className="office-card">
                <img src={office.image} alt={`${office.city} skyline`} />
                <div className="office-copy">
                  <div className="section-tag small">{t.global}</div>
                  <h3>{office.city}</h3>
                  <h4>{office.region}</h4>
                  <p>{office.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="case-studies" className="section warm-section">
        <div className="container">
          <div className="section-head split-head">
            <div>
              <div className="section-tag">Case Studies</div>
              <h2>{t.caseTitle}</h2>
            </div>
            <p>{t.caseDesc}</p>
          </div>

          <div className="case-grid">
            {caseStudies.map((item, index) => (
              <article key={item.title} className="case-card">
                <div className="card-image-wrap tall">
                  <img src={item.image} alt={item.title} />
                  <div className="image-gradient" />
                  <span className="case-number">0{index + 1}</span>
                </div>
                <div className="card-copy">
                  <h3>{item.title}</h3>
                  <p>{item.result}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="careers" className="section">
        <div className="container career-banner">
          <div className="career-copy">
            <div className="section-tag">{t.careers}</div>
            <h2>{t.careersTitle}</h2>
            <p>{t.careersDesc}</p>
          </div>
          <div className="career-panel">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
              alt="Team collaboration"
            />
            <div className="career-points">
              {t.careerPoints.map((point) => (
                <div key={point} className="career-point">
                  {point}
                </div>
              ))}
              <button className="primary-btn">Join Us</button>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container contact-banner">
          <div className="contact-copy">
            <div className="section-tag light">{t.ready}</div>
            <h2>{t.readyTitle}</h2>
            <p>{t.readyDesc}</p>
          </div>
          <div className="contact-card">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=80"
              alt="Professional meeting"
            />
            <div className="contact-card-copy">
              <div className="section-tag light small">{t.contact}</div>
              <div className="contact-block">
                <small>{t.developer}</small>
                <h3>Rayeesa Mahmood</h3>
                <p>Frontend & Backend Web Developer | Software Engineer</p>
              </div>
              <div className="contact-block">
                <small>Email</small>
                <p>rayeesamhamood8098@gmail.com</p>
              </div>
              <div className="contact-block">
                <small>{t.contributor}</small>
                <h3>Reda Kaleem</h3>
                <p>Open-Source Contributor | Python Developer | Data Science Enthusiast</p>
              </div>
              <div className="contact-block">
                <small>Email</small>
                <p>kaleemreda@gmail.com</p>
              </div>
              <div className="contact-actions">
                <button className="light-btn">{t.quote}</button>
                <button className="outline-btn">{t.contact}</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <img className="footer-logo" src="/logo-full.png" alt="Bizzapt Enterprises logo" />
            <p>
              Global Intelligence. Local Excellence.
              <br />
              <span>{t.line}</span>
            </p>
          </div>
          <div>
            <div className="section-tag small">{t.quickLinks}</div>
            <div className="footer-links">
              <a href="#services">{t.nav[1]}</a>
              <a href="#case-studies">{t.nav[2]}</a>
              <a href="#about">{t.nav[3]}</a>
              <a href="#careers">{t.nav[4]}</a>
            </div>
          </div>
          <div>
            <div className="section-tag small">{t.language}</div>
            <button className="ghost-btn footer-lang" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>
              {lang === 'en' ? 'English | العربية' : 'العربية | English'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
