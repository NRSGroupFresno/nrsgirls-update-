import Link from 'next/link';
import { Layout } from '../components/Layout';
import { parentOrganization, getAllDepartments } from '../config/departments';

export default function About() {
  const departments = getAllDepartments();

  return (
    <Layout pageTitle="About Us">
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>About NRS Group</h1>
          <p style={styles.heroDescription}>
            Building the future of entertainment, technology, and community empowerment
            through a family of innovative brands.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section style={styles.section}>
        <div style={styles.sectionContent}>
          <div style={styles.missionGrid}>
            <div style={styles.missionCard}>
              <span style={styles.missionIcon}>🎯</span>
              <h3 style={styles.missionTitle}>Our Mission</h3>
              <p style={styles.missionText}>
                To empower communities through innovative entertainment solutions,
                cutting-edge technology, and meaningful educational programs.
              </p>
            </div>
            <div style={styles.missionCard}>
              <span style={styles.missionIcon}>👁️</span>
              <h3 style={styles.missionTitle}>Our Vision</h3>
              <p style={styles.missionText}>
                To become the leading family of entertainment and technology brands,
                recognized for excellence, innovation, and positive community impact.
              </p>
            </div>
            <div style={styles.missionCard}>
              <span style={styles.missionIcon}>💎</span>
              <h3 style={styles.missionTitle}>Our Values</h3>
              <p style={styles.missionText}>
                Innovation, integrity, inclusivity, and community-first thinking
                guide everything we do across all our divisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section style={styles.storySection}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Our Story</h2>
          <div style={styles.storyContent}>
            <p style={styles.storyText}>
              NRS Group began with a simple idea: create platforms and services that
              truly serve the entertainment community. What started as a single
              platform has grown into a family of {departments.length} distinct
              divisions, each focused on a specific aspect of the entertainment
              and technology ecosystem.
            </p>
            <p style={styles.storyText}>
              Today, we are proud to offer everything from DJ platforms and event
              production to recording studios, merchandise, and community programs.
              Each division operates with its own identity and focus, while
              benefiting from shared resources, expertise, and a unified commitment
              to excellence.
            </p>
            <p style={styles.storyText}>
              Our 19-year vision guides our long-term strategy, ensuring we build
              sustainable businesses that create lasting value for our communities,
              partners, and team members.
            </p>
          </div>
        </div>
      </section>

      {/* Divisions Overview */}
      <section style={styles.section}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Our Family of Brands</h2>
          <p style={styles.sectionSubtitle}>
            Each division brings unique expertise while sharing our core values
          </p>
          <div style={styles.divisionsGrid}>
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={dept.routes.home}
                style={{
                  ...styles.divisionCard,
                  borderColor: `${dept.accentColor}50`,
                }}
              >
                <span style={styles.divisionIcon}>{dept.icon}</span>
                <h3 style={{ ...styles.divisionName, color: dept.accentColor }}>
                  {dept.name}
                </h3>
                <p style={styles.divisionTagline}>{dept.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section style={styles.teamSection}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Leadership Team</h2>
          <div style={styles.teamGrid}>
            {[
              { name: 'Founder & CEO', role: 'Chief Executive Officer', icon: '👤' },
              { name: 'CTO', role: 'Chief Technology Officer', icon: '💻' },
              { name: 'COO', role: 'Chief Operations Officer', icon: '⚙️' },
              { name: 'CMO', role: 'Chief Marketing Officer', icon: '📢' },
            ].map((member) => (
              <div key={member.role} style={styles.teamCard}>
                <div style={styles.teamAvatar}>{member.icon}</div>
                <h3 style={styles.teamName}>{member.name}</h3>
                <p style={styles.teamRole}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <div style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>Join Our Journey</h2>
          <p style={styles.ctaDescription}>
            Whether you are looking to partner with us, join our team, or explore
            our services, we would love to hear from you.
          </p>
          <div style={styles.ctaButtons}>
            <Link href="/contact" style={styles.ctaPrimaryBtn}>
              Contact Us
            </Link>
            <Link href="/careers" style={styles.ctaSecondaryBtn}>
              View Careers
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

const styles = {
  hero: {
    padding: '6rem 2rem',
    textAlign: 'center',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    letterSpacing: '-2px',
  },
  heroDescription: {
    fontSize: '1.25rem',
    color: 'rgba(255,255,255,0.7)',
    lineHeight: '1.6',
  },
  section: {
    padding: '6rem 2rem',
  },
  sectionContent: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '1rem',
    letterSpacing: '-1px',
  },
  sectionSubtitle: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.6)',
    fontSize: '1.1rem',
    marginBottom: '3rem',
  },
  missionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
  },
  missionCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '2rem',
    textAlign: 'center',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  missionIcon: {
    fontSize: '3rem',
    display: 'block',
    marginBottom: '1rem',
  },
  missionTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '1rem',
  },
  missionText: {
    color: 'rgba(255,255,255,0.7)',
    lineHeight: '1.6',
  },
  storySection: {
    padding: '6rem 2rem',
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  storyContent: {
    maxWidth: '800px',
    margin: '3rem auto 0',
  },
  storyText: {
    fontSize: '1.1rem',
    color: 'rgba(255,255,255,0.8)',
    lineHeight: '1.8',
    marginBottom: '1.5rem',
  },
  divisionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
  },
  divisionCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '1.5rem',
    textAlign: 'center',
    border: '1px solid',
    textDecoration: 'none',
    color: '#ffffff',
    transition: 'transform 0.2s',
  },
  divisionIcon: {
    fontSize: '2.5rem',
    display: 'block',
    marginBottom: '0.75rem',
  },
  divisionName: {
    fontSize: '1.1rem',
    fontWeight: '600',
    marginBottom: '0.25rem',
  },
  divisionTagline: {
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.5)',
  },
  teamSection: {
    padding: '6rem 2rem',
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  teamGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
    marginTop: '3rem',
  },
  teamCard: {
    textAlign: 'center',
  },
  teamAvatar: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    backgroundColor: 'rgba(0,112,243,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2.5rem',
    margin: '0 auto 1rem',
  },
  teamName: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.25rem',
  },
  teamRole: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: '0.9rem',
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
  },
  ctaDescription: {
    color: 'rgba(255,255,255,0.7)',
    marginBottom: '2rem',
    fontSize: '1.1rem',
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
  },
  ctaSecondaryBtn: {
    padding: '1rem 2.5rem',
    borderRadius: '0.5rem',
    backgroundColor: 'transparent',
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '600',
    border: '1px solid rgba(255,255,255,0.3)',
  },
};
