import { Layout } from '../../components/Layout';
import Link from 'next/link';
import { getDepartment, getDepartmentIds } from '../../config/departments';

export default function DepartmentHome({ department }) {
  if (!department) {
    return (
      <Layout pageTitle="Not Found">
        <div style={styles.notFound}>
          <h1>Department Not Found</h1>
          <Link href="/">Go to NRS Group Home</Link>
        </div>
      </Layout>
    );
  }

  const accentColor = department.accentColor;
  const secondaryColor = department.secondaryColor;

  return (
    <Layout department={department} pageTitle="Home">
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.heroIcon}>{department.icon}</span>
          <h1 style={styles.heroTitle}>{department.name}</h1>
          <p style={{ ...styles.heroTagline, color: accentColor }}>{department.tagline}</p>
          <p style={styles.heroDescription}>{department.description}</p>
          <div style={styles.heroButtons}>
            <Link
              href={Object.values(department.routes)[1] || '#'}
              style={{ ...styles.primaryBtn, backgroundColor: accentColor }}
            >
              Get Started
            </Link>
            <Link href="#features" style={styles.secondaryBtn}>
              Learn More
            </Link>
          </div>
        </div>
        <div style={{ ...styles.heroGlow, background: `radial-gradient(circle at center, ${accentColor}20 0%, transparent 70%)` }} />
      </section>

      {/* Features Section */}
      <section id="features" style={styles.features}>
        <div style={styles.featuresContent}>
          <h2 style={styles.sectionTitle}>What We Offer</h2>
          <div style={styles.featureGrid}>
            {department.features.map((feature, index) => (
              <div
                key={index}
                style={{
                  ...styles.featureCard,
                  borderColor: `${accentColor}30`,
                }}
              >
                <div style={{ ...styles.featureIcon, color: accentColor }}>
                  {getFeatureIcon(index)}
                </div>
                <h3 style={styles.featureTitle}>{feature}</h3>
                <p style={styles.featureDescription}>
                  {getFeatureDescription(department.id, feature)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ ...styles.cta, background: `linear-gradient(135deg, ${accentColor}20 0%, ${secondaryColor}20 100%)` }}>
        <div style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>Ready to Get Started?</h2>
          <p style={styles.ctaDescription}>
            Join {department.name} today and become part of the NRS Group family.
          </p>
          <Link
            href={department.routes.booking || department.routes.services || Object.values(department.routes)[1]}
            style={{ ...styles.ctaBtn, backgroundColor: accentColor }}
          >
            Join Now
          </Link>
        </div>
      </section>

      {/* Navigation Cards */}
      <section style={styles.navCards}>
        <div style={styles.navCardsContent}>
          <h2 style={styles.sectionTitle}>Explore {department.shortName}</h2>
          <div style={styles.navCardsGrid}>
            {Object.entries(department.routes)
              .filter(([key]) => key !== 'home')
              .map(([key, path]) => (
                <Link key={key} href={path} style={{ ...styles.navCard, borderColor: `${accentColor}50` }}>
                  <h3 style={{ ...styles.navCardTitle, color: accentColor }}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </h3>
                  <span style={styles.navCardArrow}>→</span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

function getFeatureIcon(index) {
  const icons = ['✦', '◆', '●', '▲'];
  return icons[index % icons.length];
}

function getFeatureDescription(deptId, feature) {
  return `Experience premium ${feature.toLowerCase()} services with ${deptId.toUpperCase()}'s dedicated team of professionals.`;
}

export async function getStaticPaths() {
  const departmentIds = getDepartmentIds();
  const paths = departmentIds.map((id) => ({
    params: { department: id },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const department = getDepartment(params.department);
  if (!department) {
    return { notFound: true };
  }
  return { props: { department } };
}

const styles = {
  notFound: {
    minHeight: '60vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
  },
  hero: {
    position: 'relative',
    minHeight: '80vh',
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
    maxWidth: '800px',
  },
  heroIcon: {
    fontSize: '4rem',
    display: 'block',
    marginBottom: '1rem',
  },
  heroTitle: {
    fontSize: '4rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    letterSpacing: '-2px',
  },
  heroTagline: {
    fontSize: '1.5rem',
    fontWeight: '500',
    marginBottom: '1.5rem',
  },
  heroDescription: {
    fontSize: '1.25rem',
    color: 'rgba(255,255,255,0.7)',
    marginBottom: '2rem',
    lineHeight: '1.6',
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
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1rem',
    transition: 'transform 0.2s, box-shadow 0.2s',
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
    pointerEvents: 'none',
  },
  features: {
    padding: '6rem 2rem',
  },
  featuresContent: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '3rem',
    letterSpacing: '-1px',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
  },
  featureCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '2rem',
    border: '1px solid',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  featureIcon: {
    fontSize: '2rem',
    marginBottom: '1rem',
  },
  featureTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.75rem',
  },
  featureDescription: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: '0.95rem',
    lineHeight: '1.6',
  },
  cta: {
    padding: '6rem 2rem',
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
    fontSize: '1.2rem',
    color: 'rgba(255,255,255,0.7)',
    marginBottom: '2rem',
  },
  ctaBtn: {
    display: 'inline-block',
    padding: '1rem 3rem',
    borderRadius: '0.5rem',
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '1.1rem',
  },
  navCards: {
    padding: '6rem 2rem',
  },
  navCardsContent: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  navCardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
  },
  navCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.5rem 2rem',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '0.75rem',
    border: '1px solid',
    textDecoration: 'none',
    color: '#ffffff',
    transition: 'transform 0.2s, background-color 0.2s',
  },
  navCardTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    margin: 0,
  },
  navCardArrow: {
    fontSize: '1.25rem',
    opacity: 0.5,
  },
};
