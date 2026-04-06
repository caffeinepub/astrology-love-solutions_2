import {
  CheckCircle,
  ChevronDown,
  Clock,
  Eye,
  Headphones,
  Heart,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Shield,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const PHONE_DISPLAY = "+91 9650382611";
const WHATSAPP_URL = "https://wa.me/919650382611";
const TEL_URL = "tel:+919650382611";

const ORBITING_STAR_ANGLES = [0, 72, 144, 216, 288] as const;

function StarParticles() {
  const stars = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 3,
    duration: Math.random() * 2 + 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-astro-gold"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: 0.6,
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Vashikaran", href: "#vashikaran" },
  { label: "Black Magic", href: "#blackmagic" },
  { label: "Love Back in 24 Hours", href: "#loveback" },
  { label: "Testimonials", href: "#testimonials" },
];

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleNavClick() {
    setMenuOpen(false);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "shadow-lg" : ""
      }`}
      style={{ backgroundColor: "#2A0D3A" }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2 flex-shrink-0"
            data-ocid="nav.link"
          >
            <Moon className="w-7 h-7" style={{ color: "#D7B56D" }} />
            <span
              className="text-xl font-bold"
              style={{ color: "#D7B56D", fontFamily: "Poppins" }}
            >
              AstroSpiritual
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium px-3 py-2 rounded-md transition-colors hover:text-astro-gold"
                style={{ color: "#E8D8F5", fontFamily: "Poppins" }}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold transition-all hover:opacity-90"
              style={{
                backgroundColor: "#D7B56D",
                color: "#2A0D3A",
                fontFamily: "Poppins",
              }}
              data-ocid="nav.primary_button"
            >
              Get Free Consultation
            </a>
            <button
              type="button"
              className="lg:hidden p-2 rounded-md"
              style={{ color: "#D7B56D" }}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {menuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              backgroundColor: "#2A0D3A",
              borderTop: "1px solid rgba(215,181,109,0.2)",
            }}
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium py-2 px-3 rounded-md transition-colors hover:text-astro-gold"
                  style={{ color: "#E8D8F5", fontFamily: "Poppins" }}
                  onClick={handleNavClick}
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2">
                <button
                  type="button"
                  className="inline-flex w-full items-center justify-center px-4 py-2 rounded-full text-sm font-semibold"
                  style={{ backgroundColor: "#D7B56D", color: "#2A0D3A" }}
                  onClick={() => {
                    setMenuOpen(false);
                    window.location.href = "#contact";
                  }}
                  data-ocid="nav.primary_button"
                >
                  Get Free Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 lg:pt-20 hero-gradient overflow-hidden"
    >
      <StarParticles />

      {/* Decorative circles */}
      <div
        className="absolute top-20 right-10 w-80 h-80 rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, #D7B56D 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, #9B59B6 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div
              className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest"
              style={{
                backgroundColor: "rgba(215,181,109,0.15)",
                color: "#D7B56D",
                border: "1px solid rgba(215,181,109,0.3)",
              }}
            >
              <Star className="w-3 h-3 fill-current" />
              Trusted by Thousands
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              style={{ fontFamily: "Poppins" }}
            >
              <span style={{ color: "#F2EEF6" }}>FIND YOUR TRUE</span>
              <br />
              <span className="gold-text">PATH TO LOVE</span>
              <br />
              <span style={{ color: "#F2EEF6" }}>& HAPPINESS</span>
            </h1>

            <p
              className="text-lg mb-8 leading-relaxed"
              style={{ color: "#D8CFE2", maxWidth: "480px" }}
            >
              Get expert guidance on love problems, vashikaran, and spiritual
              healing. Trusted by thousands of satisfied clients across India
              and worldwide.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold transition-all hover:opacity-90 hover:scale-105"
                style={{ backgroundColor: "#D7B56D", color: "#2A0D3A" }}
                data-ocid="hero.primary_button"
              >
                <Sparkles className="w-4 h-4" />
                Consult Now
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold transition-all hover:opacity-90"
                style={{
                  border: "2px solid rgba(215,181,109,0.5)",
                  color: "#D7B56D",
                }}
                data-ocid="hero.secondary_button"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Now
              </a>
            </div>

            {/* Phone line */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <a
                href={TEL_URL}
                className="flex items-center gap-2 text-lg font-semibold transition-colors hover:opacity-80"
                style={{ color: "#D7B56D" }}
                data-ocid="hero.link"
              >
                <Phone className="w-5 h-5" />
                {PHONE_DISPLAY}
              </a>
              <span
                style={{ color: "rgba(215,181,109,0.4)" }}
                className="hidden sm:block"
              >
                |
              </span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-base transition-colors hover:opacity-80"
                style={{ color: "#D8CFE2" }}
                data-ocid="hero.link"
              >
                <MessageCircle
                  className="w-4 h-4"
                  style={{ color: "#25D366" }}
                />
                Same on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right: Mystical illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div
                className="w-72 h-72 sm:w-96 sm:h-96 rounded-full flex items-center justify-center"
                style={{
                  background:
                    "radial-gradient(circle, rgba(215,181,109,0.2) 0%, rgba(58,21,80,0.5) 60%, transparent 100%)",
                  border: "1px solid rgba(215,181,109,0.2)",
                }}
              >
                <img
                  src="/assets/generated/astro-hero-banner.dim_1200x600.jpg"
                  alt="Mystical Astrologer"
                  className="w-64 h-64 sm:w-80 sm:h-80 rounded-full object-cover object-center"
                  style={{ border: "3px solid rgba(215,181,109,0.4)" }}
                />
              </div>
              {/* Orbiting stars */}
              {ORBITING_STAR_ANGLES.map((deg, i) => (
                <div
                  key={deg}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: "#D7B56D",
                    top: `${50 + 52 * Math.sin((deg * Math.PI) / 180)}%`,
                    left: `${50 + 52 * Math.cos((deg * Math.PI) / 180)}%`,
                    transform: "translate(-50%, -50%)",
                    opacity: 0.8,
                    animation: `twinkle ${1.5 + i * 0.3}s ease-in-out ${i * 0.4}s infinite`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        style={{ color: "rgba(215,181,109,0.6)" }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}

const services = [
  {
    icon: "❤️",
    iconComponent: Heart,
    title: "Love Problem Solution",
    description:
      "Struggling with love and relationship issues? Our expert astrologer provides powerful and effective solutions to resolve any love problem, bring back lost love, and restore harmony in your relationship.",
    anchor: "#services",
  },
  {
    icon: "✨",
    iconComponent: Sparkles,
    title: "Vashikaran Specialist",
    description:
      "Ancient vashikaran mantras and rituals to attract and keep your desired person. Our specialist uses time-tested Vedic techniques to fulfill your wishes and bring positive energy into your life.",
    anchor: "#vashikaran",
  },
  {
    icon: "🛡️",
    iconComponent: Shield,
    title: "Black Magic Removal",
    description:
      "Suffering from unexplained bad luck, health issues, or relationship problems? Our powerful black magic removal services cleanse negative energies and protect you and your family from all evil forces.",
    anchor: "#blackmagic",
  },
  {
    icon: "⏰",
    iconComponent: Clock,
    title: "Love Back in 24 Hours",
    description:
      "Get your lost love back within 24 hours with our powerful spiritual remedies. Guaranteed results through ancient tantra, mantra, and yantra techniques practiced by our experienced astrologer.",
    anchor: "#loveback",
  },
];

function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      <div
        className="absolute top-0 left-0 w-32 h-32 opacity-10"
        style={{
          background:
            "radial-gradient(circle at 0 0, #D7B56D, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-32 h-32 opacity-10"
        style={{
          background:
            "radial-gradient(circle at 100% 100%, #D7B56D, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 mb-4 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest"
            style={{
              backgroundColor: "#F7F3FA",
              color: "#D7B56D",
              border: "1px solid #E8E0EE",
            }}
          >
            <Star className="w-3 h-3 fill-current" />
            What We Offer
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: "#2A0D3A", fontFamily: "Poppins" }}
          >
            Our Specialized Services
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: "#6B5C7E" }}
          >
            Comprehensive spiritual and astrological services to solve all your
            life problems
          </p>
        </motion.div>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          data-ocid="services.list"
        >
          {services.map((svc, idx) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              data-ocid={`services.item.${idx + 1}`}
            >
              <a href={svc.anchor} className="block h-full">
                <div
                  className="service-card h-full bg-white rounded-2xl p-6 flex flex-col gap-4"
                  style={{
                    border: "1px solid #E8E0EE",
                    borderTopWidth: "3px",
                    borderTopColor: "#D7B56D",
                    boxShadow: "0 4px 20px rgba(42,13,58,0.08)",
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: "#2A0D3A" }}
                  >
                    <span>{svc.icon}</span>
                  </div>
                  <div>
                    <h3
                      className="text-base font-semibold mb-2"
                      style={{ color: "#2A0D3A", fontFamily: "Poppins" }}
                    >
                      {svc.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#6B5C7E" }}
                    >
                      {svc.description}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "#D7B56D" }}
                    >
                      Learn More →
                    </span>
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const whyItems = [
  { icon: Eye, label: "Expert Astrologer", desc: "30+ years of experience" },
  {
    icon: Shield,
    label: "Confidential Readings",
    desc: "100% privacy guaranteed",
  },
  {
    icon: CheckCircle,
    label: "Effective Results",
    desc: "Thousands of happy clients",
  },
  { icon: Headphones, label: "24/7 Support", desc: "Always here for you" },
];

function WhyChooseUs() {
  return (
    <section
      id="about"
      className="py-20"
      style={{ backgroundColor: "#F7F3FA" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: "#2A0D3A", fontFamily: "Poppins" }}
          >
            Why Choose Us?
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: "#6B5C7E" }}
          >
            We bring together ancient wisdom and modern understanding to provide
            you the best spiritual guidance
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {whyItems.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center text-center gap-4"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #2A0D3A 0%, #3A1550 100%)",
                  boxShadow: "0 4px 15px rgba(42,13,58,0.2)",
                }}
              >
                <item.icon className="w-7 h-7" style={{ color: "#D7B56D" }} />
              </div>
              <div>
                <h3
                  className="font-semibold text-base mb-1"
                  style={{ color: "#2A0D3A", fontFamily: "Poppins" }}
                >
                  {item.label}
                </h3>
                <p className="text-sm" style={{ color: "#6B5C7E" }}>
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STAR_INDICES = [0, 1, 2, 3, 4] as const;

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Delhi",
    text: "I had lost all hope of getting my husband back after our separation. But after consulting with AstroSpiritual, within just 3 days he came back and we are happily married now. Thank you so much!",
    stars: 5,
    service: "Love Back",
  },
  {
    name: "Rahul Kumar",
    location: "Mumbai",
    text: "I was under severe black magic which was ruining my business and health. After the removal ritual, everything changed dramatically. My business is flourishing and I am healthy again. Truly life-changing!",
    stars: 5,
    service: "Black Magic Removal",
  },
  {
    name: "Sunita Devi",
    location: "Jaipur",
    text: "The vashikaran solution worked like a miracle for me. My love who had left for another person came back within 24 hours of the ritual. I highly recommend AstroSpiritual to everyone facing love problems.",
    stars: 5,
    service: "Vashikaran",
  },
];

function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 mb-4 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest"
            style={{
              backgroundColor: "#F7F3FA",
              color: "#D7B56D",
              border: "1px solid #E8E0EE",
            }}
          >
            <Star className="w-3 h-3 fill-current" />
            Happy Clients
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: "#2A0D3A", fontFamily: "Poppins" }}
          >
            Client Testimonials
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: "#6B5C7E" }}
          >
            Real stories from real people whose lives have been transformed
          </p>
        </motion.div>

        <div
          className="grid md:grid-cols-3 gap-6"
          data-ocid="testimonials.list"
        >
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="rounded-2xl p-6 flex flex-col gap-4"
              style={{
                border: "1px solid #E8E0EE",
                boxShadow: "0 4px 20px rgba(42,13,58,0.08)",
              }}
              data-ocid={`testimonials.item.${idx + 1}`}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {STAR_INDICES.slice(0, t.stars).map((s) => (
                  <Star
                    key={s}
                    className="w-4 h-4 fill-current"
                    style={{ color: "#D7B56D" }}
                  />
                ))}
              </div>

              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold w-fit"
                style={{
                  backgroundColor: "rgba(42,13,58,0.08)",
                  color: "#2A0D3A",
                }}
              >
                {t.service}
              </span>

              <p
                className="text-sm leading-relaxed italic"
                style={{ color: "#4A3A5E" }}
              >
                "{t.text}"
              </p>

              <div className="mt-auto flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ backgroundColor: "#2A0D3A", color: "#D7B56D" }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#2A0D3A" }}
                  >
                    {t.name}
                  </p>
                  <p className="text-xs" style={{ color: "#6B5C7E" }}>
                    {t.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #2A0D3A 0%, #3A1550 50%, #2A0D3A 100%)",
      }}
    >
      <StarParticles />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest"
            style={{
              backgroundColor: "rgba(215,181,109,0.15)",
              color: "#D7B56D",
              border: "1px solid rgba(215,181,109,0.3)",
            }}
          >
            <Phone className="w-3 h-3" />
            Available 24/7
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: "#F2EEF6", fontFamily: "Poppins" }}
          >
            Get In Touch
          </h2>
          <p
            className="text-base"
            style={{
              color: "#D8CFE2",
              maxWidth: "500px",
              margin: "0 auto 2.5rem",
            }}
          >
            Connect with our expert astrologer for immediate guidance and
            solutions. Available 24/7 for urgent consultations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <a
              href={TEL_URL}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-semibold transition-all hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: "#D7B56D", color: "#2A0D3A" }}
              data-ocid="contact.primary_button"
            >
              <Phone className="w-5 h-5" />
              Call Now: {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-semibold transition-all hover:opacity-90"
              style={{ backgroundColor: "#25D366", color: "#fff" }}
              data-ocid="contact.secondary_button"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp: {PHONE_DISPLAY}
            </a>
          </div>

          <p className="text-sm" style={{ color: "rgba(215,181,109,0.7)" }}>
            ✨ Free first consultation available • Confidential & private
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function VashikaranSection() {
  return (
    <section
      id="vashikaran"
      className="py-20"
      style={{ backgroundColor: "#F7F3FA" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-6"
              style={{ backgroundColor: "#2A0D3A" }}
            >
              ✨
            </div>
            <h2
              className="text-3xl font-bold mb-4"
              style={{ color: "#2A0D3A", fontFamily: "Poppins" }}
            >
              Vashikaran Specialist
            </h2>
            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: "#4A3A5E" }}
            >
              Vashikaran is an ancient Vedic practice that has been used for
              thousands of years to influence the minds and hearts of people.
              Our specialist uses authentic mantras and rituals derived from
              sacred texts to help you attract the person you love, resolve
              relationship conflicts, and bring harmony.
            </p>
            <ul className="flex flex-col gap-2 mb-8">
              {[
                "Attract your desired person",
                "Resolve love & marriage disputes",
                "Remove misunderstandings",
                "Strengthen your relationship",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "#4A3A5E" }}
                >
                  <CheckCircle
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: "#D7B56D" }}
                  />
                  {point}
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all hover:opacity-90"
              style={{ backgroundColor: "#2A0D3A", color: "#D7B56D" }}
              data-ocid="vashikaran.primary_button"
            >
              <MessageCircle className="w-4 h-4" />
              Consult on WhatsApp
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl p-8 text-center"
            style={{
              background: "linear-gradient(135deg, #2A0D3A 0%, #3A1550 100%)",
              border: "1px solid rgba(215,181,109,0.2)",
            }}
          >
            <div className="text-6xl mb-4">🌙</div>
            <h3 className="text-xl font-bold mb-3" style={{ color: "#D7B56D" }}>
              Ancient Vedic Wisdom
            </h3>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "#D8CFE2" }}
            >
              Our vashikaran specialist has over 30 years of experience and has
              helped more than 10,000 people find love, resolve relationship
              issues, and achieve happiness.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "10,000+", l: "Clients Helped" },
                { n: "30+", l: "Years Experience" },
                { n: "99%", l: "Success Rate" },
                { n: "24/7", l: "Available" },
              ].map((stat) => (
                <div key={stat.l} className="text-center">
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "#D7B56D" }}
                  >
                    {stat.n}
                  </div>
                  <div className="text-xs" style={{ color: "#D8CFE2" }}>
                    {stat.l}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function BlackMagicSection() {
  return (
    <section id="blackmagic" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="text-5xl mb-4">🛡️</div>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: "#2A0D3A", fontFamily: "Poppins" }}
          >
            Black Magic Removal
          </h2>
          <p
            className="text-base max-w-2xl mx-auto"
            style={{ color: "#6B5C7E" }}
          >
            Black magic can cause severe harm to you and your family. Our expert
            uses powerful protective rituals and divine mantras to completely
            remove all negative energies and evil spells.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: "😰",
              title: "Symptoms of Black Magic",
              points: [
                "Sudden unexplained illness",
                "Constant bad luck",
                "Financial losses",
                "Relationship problems",
                "Nightmares & sleep issues",
              ],
            },
            {
              icon: "🔮",
              title: "Our Removal Process",
              points: [
                "Spiritual diagnosis",
                "Powerful mantras & rituals",
                "Protection kavach",
                "Complete cleansing",
                "Follow-up guidance",
              ],
            },
            {
              icon: "✅",
              title: "After Removal Benefits",
              points: [
                "Restored good health",
                "Return of prosperity",
                "Peaceful family life",
                "Business growth",
                "Mental peace & happiness",
              ],
            },
          ].map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl p-6"
              style={{
                border: "1px solid #E8E0EE",
                boxShadow: "0 4px 20px rgba(42,13,58,0.06)",
              }}
            >
              <div className="text-3xl mb-4">{card.icon}</div>
              <h3
                className="font-semibold text-base mb-3"
                style={{ color: "#2A0D3A" }}
              >
                {card.title}
              </h3>
              <ul className="flex flex-col gap-1.5">
                {card.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2 text-sm"
                    style={{ color: "#4A3A5E" }}
                  >
                    <CheckCircle
                      className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                      style={{ color: "#D7B56D" }}
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={TEL_URL}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold transition-all hover:opacity-90"
            style={{ backgroundColor: "#2A0D3A", color: "#D7B56D" }}
            data-ocid="blackmagic.primary_button"
          >
            <Phone className="w-4 h-4" />
            Call for Immediate Help: {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}

function LoveBackSection() {
  return (
    <section
      id="loveback"
      className="py-20 relative overflow-hidden"
      style={{ backgroundColor: "#F7F3FA" }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-6xl mb-4 float-anim inline-block">💝</div>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: "#2A0D3A", fontFamily: "Poppins" }}
          >
            Love Back in 24 Hours
          </h2>
          <p
            className="text-base mb-10 max-w-2xl mx-auto"
            style={{ color: "#4A3A5E" }}
          >
            Has your partner left you? Are you suffering from heartbreak and
            loneliness? Our powerful love back solution can reunite you with
            your lost love within 24 hours using ancient tantric rituals and
            divine spiritual energy.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            {[
              {
                icon: "⚡",
                title: "Fast Results",
                desc: "Results visible within 24-48 hours of the ritual",
              },
              {
                icon: "🔐",
                title: "100% Guaranteed",
                desc: "Proven methods with thousands of success stories",
              },
              {
                icon: "🤫",
                title: "Confidential",
                desc: "Your privacy is our top priority, always",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="rounded-2xl p-6"
                style={{
                  background:
                    "linear-gradient(135deg, #2A0D3A 0%, #3A1550 100%)",
                  border: "1px solid rgba(215,181,109,0.2)",
                }}
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold mb-2" style={{ color: "#D7B56D" }}>
                  {item.title}
                </h3>
                <p className="text-sm" style={{ color: "#D8CFE2" }}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={TEL_URL}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:opacity-90"
              style={{ backgroundColor: "#D7B56D", color: "#2A0D3A" }}
              data-ocid="loveback.primary_button"
            >
              <Phone className="w-5 h-5" />
              Call Now for Immediate Help
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:opacity-90"
              style={{ backgroundColor: "#25D366", color: "#fff" }}
              data-ocid="loveback.secondary_button"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Consultation
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="relative overflow-hidden pt-16 pb-8"
      style={{
        background: "linear-gradient(180deg, #2A0D3A 0%, #1A0825 100%)",
      }}
    >
      <StarParticles />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Moon className="w-6 h-6" style={{ color: "#D7B56D" }} />
              <span className="text-lg font-bold" style={{ color: "#D7B56D" }}>
                AstroSpiritual
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "#D8CFE2" }}
            >
              Expert astrological guidance and spiritual healing services.
              Trusted by thousands across India and worldwide.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={TEL_URL}
                className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
                style={{ color: "#D7B56D" }}
                data-ocid="footer.link"
              >
                <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
                style={{ color: "#D8CFE2" }}
                data-ocid="footer.link"
              >
                <MessageCircle
                  className="w-4 h-4"
                  style={{ color: "#25D366" }}
                />{" "}
                WhatsApp: {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="font-semibold text-sm uppercase tracking-wider mb-5"
              style={{ color: "#D7B56D" }}
            >
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Our Services", href: "#services" },
                { label: "Vashikaran Specialist", href: "#vashikaran" },
                { label: "Black Magic Removal", href: "#blackmagic" },
                { label: "Love Back in 24 Hours", href: "#loveback" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact Us", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm hover:opacity-80 transition-opacity"
                    style={{ color: "#D8CFE2" }}
                    data-ocid="footer.link"
                  >
                    › {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Disclaimer */}
          <div>
            <h3
              className="font-semibold text-sm uppercase tracking-wider mb-5"
              style={{ color: "#D7B56D" }}
            >
              Contact Info
            </h3>
            <div className="flex flex-col gap-3 mb-8">
              <div className="flex items-start gap-2">
                <Phone
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                  style={{ color: "#D7B56D" }}
                />
                <div>
                  <p
                    className="text-xs"
                    style={{ color: "rgba(215,181,109,0.7)" }}
                  >
                    Call / WhatsApp
                  </p>
                  <a
                    href={TEL_URL}
                    className="text-sm font-semibold hover:opacity-80"
                    style={{ color: "#F2EEF6" }}
                    data-ocid="footer.link"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                  style={{ color: "#D7B56D" }}
                />
                <div>
                  <p
                    className="text-xs"
                    style={{ color: "rgba(215,181,109,0.7)" }}
                  >
                    Availability
                  </p>
                  <p className="text-sm" style={{ color: "#F2EEF6" }}>
                    24/7 — Always Available
                  </p>
                </div>
              </div>
            </div>
            <div
              className="rounded-lg p-3"
              style={{
                backgroundColor: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(215,181,109,0.1)",
              }}
            >
              <h4
                className="text-xs font-semibold mb-2 uppercase tracking-wide"
                style={{ color: "rgba(215,181,109,0.7)" }}
              >
                Disclaimer
              </h4>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "rgba(216,207,226,0.7)" }}
              >
                Services are provided for entertainment and spiritual guidance
                purposes. Results may vary. We do not guarantee specific
                outcomes. Consult qualified professionals for medical, legal, or
                financial advice.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(215,181,109,0.15)" }}
        >
          <p className="text-xs" style={{ color: "rgba(216,207,226,0.6)" }}>
            © {year} AstroSpiritual. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "rgba(216,207,226,0.5)" }}>
            Built with <span style={{ color: "#D7B56D" }}>♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 underline"
              style={{ color: "rgba(216,207,226,0.5)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full text-sm font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-xl"
      style={{ backgroundColor: "#25D366", color: "#fff" }}
      data-ocid="floating.primary_button"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen font-poppins">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUs />
        <VashikaranSection />
        <BlackMagicSection />
        <LoveBackSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
