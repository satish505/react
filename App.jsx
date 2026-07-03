import { useState, useEffect } from "react";
import "./App.css";

import {
  FaBars,
  FaTimes,
  FaCheckCircle,
  FaRobot,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";
const features = [
  {
    icon: "🤖",
    title: "AI Resume Builder",
    desc: "Generate professional resumes instantly."
  },
  {
    icon: "📄",
    title: "ATS Friendly",
    desc: "Optimized for Applicant Tracking Systems."
  },
  {
    icon: "🎨",
    title: "Modern Templates",
    desc: "Choose from beautiful resume templates."
  },
  {
    icon: "⚡",
    title: "Fast Generation",
    desc: "Create resumes in under 5 minutes."
  },
  {
    icon: "📈",
    title: "Resume Score",
    desc: "Analyze resume quality instantly."
  },
  {
    icon: "☁️",
    title: "Cloud Storage",
    desc: "Access your resumes anywhere."
  },
];

const testimonials = [
  {
    name: "John Smith",
    role: "Software Engineer",
    review:
      "Amazing AI! My resume became ATS-friendly and professional.",
  },
  {
    name: "Sophia",
    role: "UI Designer",
    review:
      "Beautiful templates and very easy to use.",
  },
  {
    name: "David",
    role: "Marketing Manager",
    review:
      "Received interview calls within a week after updating my resume.",
  },
];

const pricing = [
  {
    plan: "Free",
    price: "$0",
    features: [
      "1 Resume",
      "PDF Download",
      "Basic Templates",
    ],
  },
  {
    plan: "Professional",
    price: "$12",
    popular: true,
    features: [
      "Unlimited Resumes",
      "ATS Checker",
      "Premium Templates",
      "AI Suggestions",
    ],
  },
  {
    plan: "Enterprise",
    price: "$29",
    features: [
      "Unlimited Users",
      "Analytics",
      "Priority Support",
    ],
  },
];

const faq = [
  {
    question: "What is ATS?",
    answer:
      "ATS stands for Applicant Tracking System used by recruiters.",
  },
  {
    question: "Can AI build my resume?",
    answer:
      "Yes. AI generates professional resume content based on your information.",
  },
  {
    question: "Can I download PDF?",
    answer:
      "Yes. One click PDF download is available.",
  },
];
function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [activeFAQ, setActiveFAQ] = useState(null);

  const [navbarShadow, setNavbarShadow] =
    useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setNavbarShadow(window.scrollY > 20);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);
      return (
    <>
    <nav className={navbarShadow ? "navbar shadow" : "navbar"}>

  <div className="logo">
    ResumeAI
  </div>

  <ul className={menuOpen ? "nav-links active" : "nav-links"}>

    <li><a href="#home">Home</a></li>

    <li><a href="#features">Features</a></li>

    <li><a href="#works">How It Works</a></li>

    <li><a href="#builder">Resume Builder</a></li>

    <li><a href="#screening">Screening</a></li>

    <li><a href="#pricing">Pricing</a></li>

    <li><a href="#faq">FAQ</a></li>

  </ul>

  <div className="nav-buttons">

    <button className="login-btn">
      Login
    </button>

    <button className="primary-btn">
      Get Started
    </button>

  </div>

  <div
    className="mobile-menu"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    {menuOpen ? <FaTimes /> : <FaBars />}
  </div>

</nav>
      
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-left">
            <span className="hero-tag">
              🚀 AI Powered Resume Builder
            </span>

            <h1>
              Build ATS-Friendly <br />
              Resumes with AI
            </h1>

            <p>
              Create professional resumes in minutes using Artificial
              Intelligence. Improve your chances of getting interviews with
              ATS-optimized templates and smart suggestions.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn">
                Get Started
                <FaArrowRight className="btn-icon" />
              </button>

              <button className="secondary-btn">
                Learn More
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-card">
                <h2>50K+</h2>
                <span>Users</span>
              </div>

              <div className="stat-card">
                <h2>98%</h2>
                <span>ATS Score</span>
              </div>

              <div className="stat-card">
                <h2>4.9★</h2>
                <span>Rating</span>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image-card">
              <FaRobot className="hero-robot" />

              <h3>AI Resume Builder</h3>

              <p>
                Generate modern resumes with AI assistance.
              </p>

              <button className="primary-btn">
                Generate Resume
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-title">
          <h2>Powerful Features</h2>

          <p>
            Everything you need to create a professional resume.
          </p>
        </div>

        <div className="features-grid">
          {features.map((item, index) => (
            <div
              className="feature-card"
              key={index}
            >
              <div className="feature-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <button className="feature-btn">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>
           
      <section className="how-it-works" id="works">
        <div className="section-title">
          <h2>How It Works</h2>
          <p>
            Create your resume in four simple steps.
          </p>
        </div>

        <div className="steps-container">

          <div className="step-card">
            <div className="step-number">1</div>

            <h3>Create Account</h3>

            <p>
              Sign up in seconds and start building your professional resume.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>

            <h3>Enter Your Details</h3>

            <p>
              Fill in your education, skills, projects, and experience.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>

            <h3>AI Generates Resume</h3>

            <p>
              Our AI creates an ATS-friendly resume with professional formatting.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">4</div>

            <h3>Download PDF</h3>

            <p>
              Download your resume instantly and start applying for jobs.
            </p>
          </div>

        </div>
      </section>

      <section className="resume-builder" id="builder">

        <div className="builder-left">

          <span className="section-badge">
            AI Resume Builder
          </span>

          <h2>
            Build Professional Resumes
            Faster Than Ever
          </h2>

          <p>
            Our intelligent resume builder helps you create modern,
            recruiter-friendly resumes using Artificial Intelligence.
            Save hours of manual work and impress hiring managers.
          </p>

          <div className="builder-list">

            <div className="list-item">
              <FaCheckCircle className="check-icon" />
              <span>AI Content Suggestions</span>
            </div>

            <div className="list-item">
              <FaCheckCircle className="check-icon" />
              <span>ATS Optimized Resume</span>
            </div>

            <div className="list-item">
              <FaCheckCircle className="check-icon" />
              <span>Professional Templates</span>
            </div>

            <div className="list-item">
              <FaCheckCircle className="check-icon" />
              <span>One Click PDF Download</span>
            </div>

            <div className="list-item">
              <FaCheckCircle className="check-icon" />
              <span>Cover Letter Generator</span>
            </div>

            <div className="list-item">
              <FaCheckCircle className="check-icon" />
              <span>Unlimited Editing</span>
            </div>

          </div>

          <button className="primary-btn">
            Start Building
          </button>

        </div>

        <div className="builder-right">

          <div className="builder-card">

            <FaRobot className="builder-icon" />

            <h3>Smart AI Assistant</h3>

            <p>
              AI analyzes your profile and automatically generates
              professional resume content based on industry standards.
            </p>

            <div className="mini-cards">

              <div className="mini-card">
                ATS Ready
              </div>

              <div className="mini-card">
                AI Suggestions
              </div>

              <div className="mini-card">
                PDF Export
              </div>

              <div className="mini-card">
                Live Preview
              </div>

            </div>

          </div>

        </div>

      </section>

      <section className="resume-screening" id="screening">
        <div className="section-title">
          <span className="section-badge">AI Resume Screening</span>

          <h2>Analyze Your Resume Like a Recruiter</h2>

          <p>
            Our AI scans your resume and provides detailed insights to improve
            your chances of getting shortlisted.
          </p>
        </div>

        <div className="screening-grid">

          <div className="screen-card">
            <div className="screen-icon">📊</div>
            <h3>Resume Score</h3>
            <p>
              Get an overall ATS compatibility score with actionable insights.
            </p>
          </div>

          <div className="screen-card">
            <div className="screen-icon">🔍</div>
            <h3>Keyword Matching</h3>
            <p>
              Match your resume with job descriptions using AI keyword analysis.
            </p>
          </div>

          <div className="screen-card">
            <div className="screen-icon">✍️</div>
            <h3>Grammar Check</h3>
            <p>
              Detect spelling and grammar mistakes automatically.
            </p>
          </div>

          <div className="screen-card">
            <div className="screen-icon">💼</div>
            <h3>Skill Analysis</h3>
            <p>
              Discover missing technical and soft skills required for the job.
            </p>
          </div>

          <div className="screen-card">
            <div className="screen-icon">💡</div>
            <h3>Improvement Tips</h3>
            <p>
              Receive personalized recommendations to strengthen your resume.
            </p>
          </div>

          <div className="screen-card">
            <div className="screen-icon">✅</div>
            <h3>ATS Compatibility</h3>
            <p>
              Ensure your resume passes Applicant Tracking Systems with ease.
            </p>
          </div>

        </div>
      </section>

      <section className="benefits">

        <div className="benefits-left">

          <span className="section-badge">
            Why Choose ResumeAI
          </span>

          <h2>
            Everything You Need to Land Your Dream Job
          </h2>

          <p>
            ResumeAI combines Artificial Intelligence with modern resume design
            to help professionals stand out in today's competitive job market.
          </p>

          <div className="benefit-list">

            <div className="benefit-item">
              <FaCheckCircle className="check-icon" />
              <span>Save Hours of Manual Work</span>
            </div>

            <div className="benefit-item">
              <FaCheckCircle className="check-icon" />
              <span>Increase Interview Calls</span>
            </div>

            <div className="benefit-item">
              <FaCheckCircle className="check-icon" />
              <span>Professional Resume Templates</span>
            </div>

            <div className="benefit-item">
              <FaCheckCircle className="check-icon" />
              <span>Easy Resume Editing</span>
            </div>

            <div className="benefit-item">
              <FaCheckCircle className="check-icon" />
              <span>Secure Cloud Storage</span>
            </div>

            <div className="benefit-item">
              <FaCheckCircle className="check-icon" />
              <span>AI Recommendations</span>
            </div>

          </div>

          <button className="primary-btn">
            Explore Features
          </button>

        </div>

        <div className="benefits-right">

          <div className="benefit-card">

            <h3>Success Metrics</h3>

            <div className="metric">
              <h2>95%</h2>
              <span>ATS Success Rate</span>
            </div>

            <div className="metric">
              <h2>50K+</h2>
              <span>Happy Users</span>
            </div>

            <div className="metric">
              <h2>1M+</h2>
              <span>Resumes Generated</span>
            </div>

            <div className="metric">
              <h2>4.9★</h2>
              <span>Customer Rating</span>
            </div>

          </div>

        </div>

      </section>
          
      <section className="testimonials">
        <div className="section-title">
          <span className="section-badge">
            Testimonials
          </span>

          <h2>What Our Users Say</h2>

          <p>
            Thousands of job seekers trust ResumeAI to build
            professional resumes.
          </p>
        </div>

        <div className="testimonial-grid">

          {testimonials.map((item, index) => (
            <div
              className="testimonial-card"
              key={index}
            >

              <div className="stars">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="review">
                "{item.review}"
              </p>

              <div className="user-info">

                <div className="avatar">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>

              </div>

            </div>
          ))}

        </div>
      </section>

      <section
        className="pricing"
        id="pricing"
      >

        <div className="section-title">

          <span className="section-badge">
            Pricing
          </span>

          <h2>
            Choose Your Perfect Plan
          </h2>

          <p>
            Flexible pricing for students,
            professionals and businesses.
          </p>

        </div>

        <div className="pricing-grid">

          {pricing.map((plan, index) => (

            <div
              key={index}
              className={
                plan.popular
                  ? "pricing-card popular"
                  : "pricing-card"
              }
            >

              {plan.popular && (
                <div className="popular-badge">
                  Most Popular
                </div>
              )}

              <h3>{plan.plan}</h3>

              <h1>{plan.price}</h1>

              <p className="plan-text">
                Per Month
              </p>

              <div className="pricing-features">

                {plan.features.map((feature, i) => (
                  <div
                    className="price-item"
                    key={i}
                  >
                    <FaCheckCircle className="price-icon" />

                    <span>{feature}</span>
                  </div>
                ))}

              </div>

              <button className="pricing-btn">

                {plan.plan === "Free"
                  ? "Get Started"
                  : "Choose Plan"}

              </button>

            </div>

          ))}

        </div>

      </section>
            
      <section
        className="faq"
        id="faq"
      >
        <div className="section-title">
          <span className="section-badge">
            FAQ
          </span>

          <h2>Frequently Asked Questions</h2>

          <p>
            Find answers to the most commonly
            asked questions.
          </p>
        </div>

        <div className="faq-container">

          {faq.map((item, index) => (

            <div
              key={index}
              className="faq-item"
            >

              <div
                className="faq-question"
                onClick={() =>
                  setActiveFAQ(
                    activeFAQ === index
                      ? null
                      : index
                  )
                }
              >

                <h3>{item.question}</h3>

                <span>
                  {activeFAQ === index
                    ? "-"
                    : "+"}
                </span>

              </div>

              {activeFAQ === index && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}

            </div>

          ))}

        </div>
      </section>

      <section className="cta">

        <div className="cta-content">

          <h2>
            Ready to Build Your Dream Resume?
          </h2>

          <p>
            Join thousands of professionals
            using ResumeAI to land their dream
            jobs.
          </p>

          <button className="cta-btn">
            Get Started Free
          </button>

        </div>

      </section>

    
      <footer className="footer">

        <div className="footer-grid">

          <div>

            <h2>ResumeAI</h2>

            <p>
              Build ATS-friendly resumes
              powered by Artificial
              Intelligence.
            </p>

          </div>

          <div>

            <h3>Company</h3>

            <ul>

              <li>About</li>

              <li>Careers</li>

              <li>Blog</li>

              <li>Contact</li>

            </ul>

          </div>

          <div>

            <h3>Product</h3>

            <ul>

              <li>Resume Builder</li>

              <li>Resume Screening</li>

              <li>Templates</li>

              <li>Pricing</li>

            </ul>

          </div>

          <div>

            <h3>Support</h3>

            <ul>

              <li>Help Center</li>

              <li>Privacy Policy</li>

              <li>Terms</li>

              <li>FAQ</li>

            </ul>

          </div>

        </div>

        <hr />

        <p className="copyright">

          © 2026 ResumeAI.
          All Rights Reserved.

        </p>

      </footer>

    </>
  );
}

export default App;