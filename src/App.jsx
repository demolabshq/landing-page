import "../styles.css";

const features = [
  ["AI-Powered Generation", "Record your screen and let AI generate interactive hotspots, annotations, and narrative steps."],
  ["Branching Narratives", "Build personalized demo journeys with conditional choices for each persona and use case."],
  ["Deep Analytics", "Track drop-off, watch time, and interaction patterns to improve conversion performance."],
];

const quickFeatures = ["Screen Recording", "Interactive Hotspots", "Instant Generation", "AI Annotations"];

const comparisonLeft = [
  "Days of scripting and re-recording",
  "Passive, one-size-fits-all",
  "Constantly out of date",
  "No tracking and insights",
  "Hours to create",
];

const comparisonRight = [
  "AI text and voiceover generation",
  "Interactive, guided demos",
  "Modular, maintainable content",
  "Track sessions, dropoffs, viewers",
  "Create in seconds",
];

const heroDashboardSrc =
  "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";

const workflowSteps = [
  {
    id: "01",
    title: "Record Your Product",
    description:
      "Capture your screen, application, or workflow with a lightweight recorder. No technical setup required.",
    imageSrc:
      "https://images.unsplash.com/photo-1686061592689-312bbfb5c055?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    imageAlt: "Record Your Product",
  },
  {
    id: "02",
    title: "AI Enhances Automatically",
    description:
      "AI adds hotspots, polished narration, and branching paths so your demo is ready to share quickly.",
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    imageAlt: "AI Enhances Automatically",
  },
  {
    id: "03",
    title: "Share and Track",
    description:
      "Publish by link, embed in docs, or show in-app and track engagement to qualify interest.",
    imageSrc:
      "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    imageAlt: "Share & Track",
  },
];

const testimonials = [
  {
    quote: "Demo Labs transformed how we showcase our product. Conversion increased by 87% in two months.",
    author: "Sarah Chen",
    role: "VP of Sales, TechFlow",
  },
  {
    quote: "We create a polished, interactive demo in under 15 minutes. The branching feature is brilliant.",
    author: "Michael Rodriguez",
    role: "Product Marketing Manager, CloudScale",
  },
  {
    quote: "Analytics are incredibly useful. We know exactly where prospects drop off and optimize immediately.",
    author: "Emma Thompson",
    role: "Head of Customer Success, DataSync",
  },
  {
    quote: "As a startup, we needed every impression to count. We now deliver enterprise-level demos at speed.",
    author: "James Park",
    role: "Founder, StartupKit",
  },
  {
    quote: "Our sales team can customize demos for each industry. Time savings are huge and quality stays high.",
    author: "Lisa Anderson",
    role: "Sales Enablement Director, Enterprise Solutions",
  },
  {
    quote: "The ROI was immediate. Demo engagement grew and sales cycle time dropped within weeks.",
    author: "David Kim",
    role: "Growth Lead, SaaS Ventures",
  },
];

const faqs = [
  {
    question: "How long does it take to create a demo?",
    answer:
      "Most teams create their first interactive demo in under 10 minutes. Record once and Demo Labs auto-generates steps, hotspots, and guided flow.",
  },
  {
    question: "Do I need technical skills?",
    answer:
      "No. Demo Labs is designed for sales, product marketing, and customer success teams with no coding required.",
  },
  {
    question: "Can I customize demos for different audiences?",
    answer:
      "Yes, you can personalize copy, variables, branches, and CTAs by segment, role, or funnel stage.",
  },
  {
    question: "What analytics are included?",
    answer:
      "You can track engagement rate, completion, watch time, click events, and drop-off by step.",
  },
  {
    question: "Can I update demos after publishing?",
    answer: "Yes. Update once and keep the same share link so your team always uses the latest version.",
  },
  {
    question: "How do I share my demos?",
    answer: "Use public links, embeds, gated pages, or in-app widgets to distribute demos anywhere.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    subtitle: "Perfect for trying out Demo Labs",
    cta: "Start Free",
    highlighted: false,
    features: ["Up to 3 demos", "Basic analytics", "AI-powered generation", "Interactive hotspots", "Share via link", "Community support"],
  },
  {
    name: "Professional",
    price: "$49",
    suffix: "/month",
    subtitle: "For teams that need more power",
    cta: "Start Free Trial",
    highlighted: true,
    features: [
      "Unlimited demos",
      "Advanced analytics",
      "Branching narratives",
      "Custom branding",
      "Embed anywhere",
      "Priority support",
      "Team collaboration",
      "API access",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    subtitle: "For organizations at scale",
    cta: "Contact Sales",
    highlighted: false,
    features: [
      "Everything in Professional",
      "Dedicated account manager",
      "Custom integrations",
      "SSO and advanced security",
      "SLA guarantees",
      "Training and onboarding",
      "Custom contracts",
      "White-label options",
    ],
  },
];

function App() {
  const year = new Date().getFullYear();

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#top">
            ✧ Demo Labs
          </a>
          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-actions">
            <a className="sign-in" href="#">
              Sign In
            </a>
            <a className="btn btn-primary btn-small" href="#cta">
              Get Started
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">✧ Demo Labs</p>
              <h1>
                AI-Powered Product Demos
                <span> In Seconds</span>
              </h1>
              <p className="hero-copy">
                Transform screen recordings into interactive, AI-enhanced product
                demos with branching narratives and analytics.
              </p>
              <div className="hero-cta">
                <a className="btn btn-primary" href="#cta">
                  Start Creating Free
                </a>
                <a className="btn btn-outline" href="#features">
                  Watch Demo
                </a>
              </div>
              <div className="hero-social">
                <div className="avatars">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <p>Join 10,000+ teams creating demos</p>
              </div>
            </div>
            <div className="hero-visual">
              <div className="mock-window">
                <div className="mock-top">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="mock-content">
                  <img src={heroDashboardSrc} alt="Interactive demo dashboard" />
                </div>
              </div>
              <div className="score-card">
                <strong>87%</strong>
                <span>Engagement Rate</span>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <div className="container">
            <div className="section-head">
              <h2>
                Everything you need to create
                <span> winning demos</span>
              </h2>
              <p>
                Combine the power of AI with interactive storytelling to create
                product demos that convert.
              </p>
            </div>
            <div className="feature-showcase">
              {features.map(([title, description]) => (
                <article key={title} className="feature-card">
                  <div className="feature-icon">✦</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <div className="chip-row">
              {quickFeatures.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted">
          <div className="container">
            <div className="section-head center">
              <h2>
                Creating product demos
                <span> doesn't have to be painful</span>
              </h2>
            </div>
            <div className="compare-grid">
              <article className="compare-card compare-old">
                <h3>Traditional product demos</h3>
                <ul>
                  {comparisonLeft.map((item) => (
                    <li key={item}>✕ {item}</li>
                  ))}
                </ul>
                <div className="mini-screen bad-screen">✕</div>
              </article>
              <article className="compare-card compare-new">
                <h3>Demo Labs</h3>
                <ul>
                  {comparisonRight.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
                <div className="mini-screen good-screen" />
              </article>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section">
          <div className="container">
            <div className="section-head center">
              <h2>
                From recording to demo
                <span> in 3 simple steps</span>
              </h2>
              <p>Create professional, interactive demos faster than you can write an email.</p>
            </div>
            <div className="workflow-list">
              {workflowSteps.map((step, index) => (
                <article key={step.id} className={`workflow-row ${index % 2 ? "reverse" : ""}`}>
                  <div className="workflow-text">
                    <p className="step-number">{step.id}</p>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  <div className="workflow-visual">
                    <img src={step.imageSrc} alt={step.imageAlt} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted" id="testimonials">
          <div className="container">
            <div className="section-head center">
              <h2>Loved by teams worldwide</h2>
              <p>See what customers are saying about Demo Labs</p>
            </div>
            <div className="testimonial-grid six">
              {testimonials.map((item) => (
                <blockquote key={item.author}>
                  <p className="stars">★★★★★</p>
                  <p>"{item.quote}"</p>
                  <cite>{item.author}</cite>
                  <span className="quote-role">{item.role}</span>
                </blockquote>
              ))}
            </div>
            <div className="stats-row">
              <div>
                <strong>4.9/5</strong>
                <span>Average rating</span>
              </div>
              <div>
                <strong>10K+</strong>
                <span>Active users</span>
              </div>
              <div>
                <strong>500K+</strong>
                <span>Demos created</span>
              </div>
              <div>
                <strong>87%</strong>
                <span>Avg. engagement</span>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="section">
          <div className="container">
            <div className="section-head center">
              <h2>Simple, transparent pricing</h2>
              <p>Choose the plan that's right for you. Always know what you'll pay.</p>
            </div>
            <div className="pricing-grid">
              {pricingPlans.map((plan) => (
                <article key={plan.name} className={`price-card ${plan.highlighted ? "highlighted" : ""}`}>
                  {plan.highlighted ? <span className="popular-tag">Most Popular</span> : null}
                  <h3>{plan.name}</h3>
                  <p className="plan-sub">{plan.subtitle}</p>
                  <p className="plan-price">
                    {plan.price}
                    {plan.suffix ? <small>{plan.suffix}</small> : null}
                  </p>
                  <ul>
                    {plan.features.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>
                  <a className={`btn ${plan.highlighted ? "btn-outline-light" : "btn-primary"}`} href="#cta">
                    {plan.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="container faq-centered">
            <div className="section-head center">
              <h2>Frequently Asked Questions</h2>
              <p>Everything you need to know about Demo Labs</p>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="cta" className="section cta-section">
          <div className="container cta-box">
            <p className="cta-icon">✦</p>
            <h2>Ready to create demos that actually convert?</h2>
            <p>
              Join thousands of teams using Demo Labs to turn product demos into
              their #1 sales asset.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#">
                Start Creating Free
              </a>
              <a className="btn btn-outline-light" href="#">
                Schedule a Demo
              </a>
            </div>
            <div className="cta-stats">
              <div>
                <strong>10K+</strong>
                <span>Active Users</span>
              </div>
              <div>
                <strong>500K+</strong>
                <span>Demos Created</span>
              </div>
              <div>
                <strong>87%</strong>
                <span>Avg. Engagement</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-muted">
        <div className="container footer-grid">
          <div>
            <p className="brand">✧ Demo Labs</p>
            <p className="footer-about">
              Create AI-powered interactive product demos that convert prospects into customers.
            </p>
          </div>
          <div>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">Integrations</a>
          </div>
          <div>
            <h4>Resources</h4>
            <a href="#">Documentation</a>
            <a href="#">API Reference</a>
            <a href="#">Guides</a>
            <a href="#">Blog</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Contact</a>
            <a href="#">Partners</a>
          </div>
          <div>
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
            <a href="#">Security</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>&copy; {year} Demo Labs. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Status</a>
            <a href="#">Sitemap</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;

