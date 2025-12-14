import Link from 'next/link';
import { Layout } from '../components/Layout';
import { getAllDepartments } from '../config/departments';

export default function Contact() {
  const departments = getAllDepartments();

  return (
    <Layout pageTitle="Contact Us">
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Contact Us</h1>
          <p style={styles.heroDescription}>
            Have a question or want to work with us? We would love to hear from you.
            Reach out to any of our divisions or the main NRS Group team.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section style={styles.section}>
        <div style={styles.contactGrid}>
          {/* Contact Form */}
          <div style={styles.formSection}>
            <h2 style={styles.formTitle}>Send us a Message</h2>
            <form style={styles.form}>
              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>First Name</label>
                  <input type="text" placeholder="John" style={styles.input} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Last Name</label>
                  <input type="text" placeholder="Doe" style={styles.input} />
                </div>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email Address</label>
                <input type="email" placeholder="john@example.com" style={styles.input} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Division</label>
                <select style={styles.input}>
                  <option value="">Select a division (optional)</option>
                  <option value="general">NRS Group (General)</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name} - {dept.tagline}
                    </option>
                  ))}
                </select>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Subject</label>
                <input type="text" placeholder="How can we help?" style={styles.input} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Message</label>
                <textarea
                  placeholder="Tell us more about your inquiry..."
                  rows={5}
                  style={styles.textarea}
                />
              </div>
              <button type="submit" style={styles.submitBtn}>
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div style={styles.infoSection}>
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>General Inquiries</h3>
              <p style={styles.infoItem}>
                <span style={styles.infoIcon}>📧</span>
                contact@nrsgroup.com
              </p>
              <p style={styles.infoItem}>
                <span style={styles.infoIcon}>📞</span>
                (555) 123-4567
              </p>
              <p style={styles.infoItem}>
                <span style={styles.infoIcon}>📍</span>
                123 Innovation Drive<br />
                Los Angeles, CA 90001
              </p>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>Business Hours</h3>
              <p style={styles.infoItem}>
                <span style={styles.infoIcon}>🕐</span>
                Monday - Friday: 9AM - 6PM PST
              </p>
              <p style={styles.infoItem}>
                <span style={styles.infoIcon}>🕐</span>
                Saturday: 10AM - 4PM PST
              </p>
              <p style={styles.infoItem}>
                <span style={styles.infoIcon}>🕐</span>
                Sunday: Closed
              </p>
            </div>

            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>Follow Us</h3>
              <div style={styles.socialLinks}>
                <a href="#" style={styles.socialLink}>Twitter</a>
                <a href="#" style={styles.socialLink}>Instagram</a>
                <a href="#" style={styles.socialLink}>LinkedIn</a>
                <a href="#" style={styles.socialLink}>YouTube</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Division Contacts */}
      <section style={styles.divisionsSection}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Contact Our Divisions</h2>
          <p style={styles.sectionSubtitle}>
            Each division has its own dedicated team ready to assist you
          </p>
          <div style={styles.divisionsGrid}>
            {departments.map((dept) => (
              <div
                key={dept.id}
                style={{
                  ...styles.divisionCard,
                  borderColor: `${dept.accentColor}40`,
                }}
              >
                <span style={styles.divisionIcon}>{dept.icon}</span>
                <h3 style={{ ...styles.divisionName, color: dept.accentColor }}>
                  {dept.name}
                </h3>
                <p style={styles.divisionTagline}>{dept.tagline}</p>
                <p style={styles.divisionContact}>
                  contact@{dept.id}.com
                </p>
                <Link
                  href={dept.routes.home}
                  style={{
                    ...styles.divisionLink,
                    color: dept.accentColor,
                  }}
                >
                  Visit {dept.shortName} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={styles.faqSection}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Frequently Asked Questions</h2>
          <div style={styles.faqGrid}>
            {[
              {
                q: 'How do I sign up for a specific division?',
                a: 'Visit the division\'s page and click "Get Started" to begin the signup process.',
              },
              {
                q: 'Can I use multiple NRS divisions?',
                a: 'Yes! Your NRS account works across all divisions. Sign up once and access everything.',
              },
              {
                q: 'How do I report an issue?',
                a: 'Contact us through this form or email support@nrsgroup.com with details about your issue.',
              },
              {
                q: 'Do you offer partnership opportunities?',
                a: 'We\'re always looking for partners! Reach out with your proposal and we\'ll get back to you.',
              },
            ].map((faq, index) => (
              <div key={index} style={styles.faqCard}>
                <h3 style={styles.faqQuestion}>{faq.q}</h3>
                <p style={styles.faqAnswer}>{faq.a}</p>
              </div>
            ))}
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
    maxWidth: '700px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    letterSpacing: '-2px',
  },
  heroDescription: {
    fontSize: '1.2rem',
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
  },
  sectionSubtitle: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '3rem',
  },
  contactGrid: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr',
    gap: '4rem',
  },
  formSection: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '2.5rem',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  formTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: '500',
    color: 'rgba(255,255,255,0.8)',
  },
  input: {
    padding: '1rem',
    borderRadius: '0.5rem',
    border: '1px solid rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: '#fff',
    fontSize: '1rem',
  },
  textarea: {
    padding: '1rem',
    borderRadius: '0.5rem',
    border: '1px solid rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: '#fff',
    fontSize: '1rem',
    resize: 'vertical',
  },
  submitBtn: {
    padding: '1rem 2rem',
    borderRadius: '0.5rem',
    border: 'none',
    backgroundColor: '#0070f3',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '0.5rem',
  },
  infoSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  infoCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '1.5rem',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  infoTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    marginBottom: '1rem',
    color: '#0070f3',
  },
  infoItem: {
    color: 'rgba(255,255,255,0.8)',
    marginBottom: '0.75rem',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    lineHeight: '1.5',
  },
  infoIcon: {
    fontSize: '1rem',
  },
  socialLinks: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  socialLink: {
    padding: '0.5rem 1rem',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: '0.5rem',
    color: 'rgba(255,255,255,0.8)',
    fontSize: '0.9rem',
    textDecoration: 'none',
  },
  divisionsSection: {
    padding: '6rem 2rem',
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  divisionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem',
  },
  divisionCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '1.5rem',
    textAlign: 'center',
    border: '1px solid',
  },
  divisionIcon: {
    fontSize: '2rem',
    display: 'block',
    marginBottom: '0.75rem',
  },
  divisionName: {
    fontSize: '1.1rem',
    fontWeight: '600',
    marginBottom: '0.25rem',
  },
  divisionTagline: {
    fontSize: '0.8rem',
    color: 'rgba(255,255,255,0.5)',
    marginBottom: '1rem',
  },
  divisionContact: {
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '0.75rem',
  },
  divisionLink: {
    fontSize: '0.9rem',
    fontWeight: '500',
    textDecoration: 'none',
  },
  faqSection: {
    padding: '6rem 2rem',
  },
  faqGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    marginTop: '2rem',
  },
  faqCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '1.5rem',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  faqQuestion: {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '0.75rem',
  },
  faqAnswer: {
    color: 'rgba(255,255,255,0.7)',
    lineHeight: '1.6',
    fontSize: '0.95rem',
  },

  // Responsive styles - handled in globals.css
};
