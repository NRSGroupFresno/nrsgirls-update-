import Link from 'next/link';
import { Layout } from '../components/Layout';
import { parentOrganization, getAllDepartments } from '../config/departments';

export default function Home() {
  const departments = getAllDepartments();

  return (
    <Layout pageTitle="Home">
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            <span style={styles.heroTitleAccent}>NRS</span> Group
          </h1>
          <p style={styles.heroTagline}>{parentOrganization.tagline}</p>
          <p style={styles.heroDescription}>{parentOrganization.description}</p>
          <div style={styles.heroButtons}>
            <a href="#divisions" style={styles.primaryBtn}>
              Explore Our Divisions
            </a>
            <Link href="/about" style={styles.secondaryBtn}>
              About Us
            </Link>
          </div>
        </div>
        <div style={styles.heroGlow} />
      </section>

      {/* Stats Section */}
      <section style={styles.stats}>
        <div style={styles.statsContent}>
          <div style={styles.statItem}>
            <span style={styles.statNumber}>{departments.length}</span>
            <span style={styles.statLabel}>Divisions</span>
          </div>
          <div style={styles.statItem}>
            <span style={styles.statNumber}>19+</span>
            <span style={styles.statLabel}>Years Vision</span>
          </div>
          <div style={styles.statItem}>
            <span style={styles.statNumber}>1000+</span>
            <span style={styles.statLabel}>Community Members</span>
          </div>
          <div style={styles.statItem}>
            <span style={styles.statNumber}>24/7</span>
            <span style={styles.statLabel}>Support</span>
          </div>
        </div>
      </section>

      {/* Divisions Section */}
      <section id="divisions" style={styles.divisions}>
        <div style={styles.divisionsContent}>
          <h2 style={styles.sectionTitle}>Our Divisions</h2>
          <p style={styles.sectionSubtitle}>
            Each division operates independently while being part of the NRS Group family.
            Explore our brands below.
          </p>
          <div style={styles.divisionsGrid}>
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={dept.routes.home}
                style={styles.divisionCard}
              >
                <div
                  style={{
                    ...styles.divisionCardBg,
                    background: `linear-gradient(135deg, ${dept.accentColor}15 0%, ${dept.secondaryColor}15 100%)`,
                  }}
                />
                <div style={styles.divisionCardContent}>
                  <span style={styles.divisionIcon}>{dept.icon}</span>
                  <h3 style={{ ...styles.divisionName, color: dept.accentColor }}>
                    {dept.name}
                  </h3>
                  <p style={styles.divisionTagline}>{dept.tagline}</p>
                  <p style={styles.divisionDescription}>{dept.description}</p>
                  <div style={styles.divisionFeatures}>
                    {dept.features.slice(0, 2).map((feature) => (
                      <span key={feature} style={styles.divisionFeature}>
                        ✓ {feature}
                      </span>
                    ))}
                  </div>
                  <span style={{ ...styles.divisionCta, color: dept.accentColor }}>
                    Explore {dept.shortName} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={styles.about}>
        <div style={styles.aboutContent}>
          <div style={styles.aboutText}>
            <h2 style={styles.aboutTitle}>One Vision, Multiple Missions</h2>
            <p style={styles.aboutDescription}>
              NRS Group is a family of brands united by a common goal: to empower
              communities through entertainment, technology, and education. Each
              division brings unique expertise while sharing resources, knowledge,
              and values across the organization.
            </p>
            <p style={styles.aboutDescription}>
              Whether you are a DJ looking for a platform, an artist seeking studio
              time, or a community member wanting to make a difference, there is a
              place for you in the NRS family.
            </p>
            <Link href="/about" style={styles.aboutBtn}>
              Learn More About Us
            </Link>
          </div>
          <div style={styles.aboutVisual}>
            <div style={styles.aboutGrid}>
              {departments.slice(0, 4).map((dept) => (
                <div
                  key={dept.id}
                  style={{
                    ...styles.aboutGridItem,
                    backgroundColor: `${dept.accentColor}20`,
                  }}
                >
                  <span style={styles.aboutGridIcon}>{dept.icon}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.cta}>
        <div style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>Ready to Join the Family?</h2>
          <p style={styles.ctaDescription}>
            Explore our divisions and find where you belong in the NRS Group ecosystem.
          </p>
          <div style={styles.ctaButtons}>
            <Link href="/nrsgirls" style={styles.ctaPrimaryBtn}>
              Start with NRS Girls
            </Link>
            <Link href="/contact" style={styles.ctaSecondaryBtn}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section style={styles.quickLinks}>
        <div style={styles.quickLinksContent}>
          <h3 style={styles.quickLinksTitle}>Quick Access to All Divisions</h3>
          <div style={styles.quickLinksGrid}>
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={dept.routes.home}
                style={{
                  ...styles.quickLink,
                  borderColor: dept.accentColor,
                }}
              >
                <span>{dept.icon}</span>
                <span>{dept.shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

const styles = {
  hero: {
    position: 'relative',
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: '2rem',
  },
  heroContent: {
    position: 'relative',
    zIndex: 1,
    textAlign: 'center',
    maxWidth: '900px',
  },
  heroTitle: {
    fontSize: '5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    letterSpacing: '-3px',
  },
  heroTitleAccent: {
    background: 'linear-gradient(135deg, #0070f3, #00d4ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroTagline: {
    fontSize: '1.75rem',
    color: '#0070f3',
    marginBottom: '1.5rem',
    fontWeight: '500',
  },
  heroDescription: {
    fontSize: '1.25rem',
    color: 'rgba(255,255,255,0.7)',
    marginBottom: '2.5rem',
    lineHeight: '1.6',
    maxWidth: '600px',
    margin: '0 auto 2.5rem',
  },
  heroButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    padding: '1rem 2.5rem',
    borderRadius: '0.5rem',
    backgroundColor: '#0070f3',
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
    transition: 'transform 0.2s',
  },
  secondaryBtn: {
    padding: '1rem 2.5rem',
    borderRadius: '0.5rem',
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
    border: '1px solid rgba(255,255,255,0.2)',
  },
  heroGlow: {
    position: 'absolute',
    width: '150%',
    height: '150%',
    top: '-25%',
    left: '-25%',
    background: 'radial-gradient(circle at center, rgba(0,112,243,0.1) 0%, transparent 50%)',
    pointerEvents: 'none',
  },
  stats: {
    borderTop: '1px solid rgba(255,255,255,0.1)',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    padding: '3rem 2rem',
  },
  statsContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '2rem',
    textAlign: 'center',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#0070f3',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: '0.9rem',
  },
  divisions: {
    padding: '6rem 2rem',
  },
  divisionsContent: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '3rem',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '1rem',
    letterSpacing: '-1px',
  },
  sectionSubtitle: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.6)',
    fontSize: '1.2rem',
    maxWidth: '600px',
    margin: '0 auto 4rem',
  },
  divisionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
  },
  divisionCard: {
    position: 'relative',
    borderRadius: '1rem',
    overflow: 'hidden',
    textDecoration: 'none',
    color: '#ffffff',
    border: '1px solid rgba(255,255,255,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  divisionCardBg: {
    position: 'absolute',
    inset: 0,
  },
  divisionCardContent: {
    position: 'relative',
    padding: '2rem',
  },
  divisionIcon: {
    fontSize: '3rem',
    display: 'block',
    marginBottom: '1rem',
  },
  divisionName: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '0.25rem',
  },
  divisionTagline: {
    fontSize: '0.95rem',
    color: 'rgba(255,255,255,0.5)',
    marginBottom: '1rem',
  },
  divisionDescription: {
    color: 'rgba(255,255,255,0.7)',
    marginBottom: '1rem',
    lineHeight: '1.5',
    fontSize: '0.95rem',
  },
  divisionFeatures: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginBottom: '1.5rem',
  },
  divisionFeature: {
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.6)',
  },
  divisionCta: {
    fontWeight: '600',
    fontSize: '0.95rem',
  },
  about: {
    padding: '6rem 2rem',
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  aboutContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '4rem',
    alignItems: 'center',
  },
  aboutText: {},
  aboutTitle: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    letterSpacing: '-1px',
  },
  aboutDescription: {
    color: 'rgba(255,255,255,0.7)',
    marginBottom: '1.5rem',
    lineHeight: '1.7',
    fontSize: '1.1rem',
  },
  aboutBtn: {
    display: 'inline-block',
    padding: '1rem 2rem',
    borderRadius: '0.5rem',
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '600',
    border: '1px solid rgba(255,255,255,0.2)',
  },
  aboutVisual: {
    display: 'flex',
    justifyContent: 'center',
  },
  aboutGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1rem',
    maxWidth: '300px',
  },
  aboutGridItem: {
    aspectRatio: '1',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aboutGridIcon: {
    fontSize: '3rem',
  },
  cta: {
    padding: '6rem 2rem',
    background: 'linear-gradient(135deg, rgba(0,112,243,0.1) 0%, rgba(0,212,255,0.1) 100%)',
  },
  ctaContent: {
    maxWidth: '600px',
    margin: '0 auto',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    letterSpacing: '-1px',
  },
  ctaDescription: {
    color: 'rgba(255,255,255,0.7)',
    marginBottom: '2rem',
    fontSize: '1.2rem',
  },
  ctaButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  ctaPrimaryBtn: {
    padding: '1rem 2.5rem',
    borderRadius: '0.5rem',
    backgroundColor: '#0070f3',
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
  },
  ctaSecondaryBtn: {
    padding: '1rem 2.5rem',
    borderRadius: '0.5rem',
    backgroundColor: 'transparent',
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
    border: '1px solid rgba(255,255,255,0.3)',
  },
  quickLinks: {
    padding: '4rem 2rem',
    borderTop: '1px solid rgba(255,255,255,0.1)',
  },
  quickLinksContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    textAlign: 'center',
  },
  quickLinksTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '2rem',
    color: 'rgba(255,255,255,0.7)',
  },
  quickLinksGrid: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  quickLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.25rem',
    borderRadius: '2rem',
    backgroundColor: 'rgba(255,255,255,0.05)',
    border: '1px solid',
    textDecoration: 'none',
    color: '#ffffff',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'transform 0.2s, background-color 0.2s',
  },
};
