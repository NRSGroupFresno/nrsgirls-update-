import Link from 'next/link';
import { parentOrganization, getAllDepartments } from '../../config/departments';

export default function Footer({ department = null }) {
  const allDepartments = getAllDepartments();
  const accentColor = department?.accentColor || parentOrganization.accentColor;

  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        {/* Brand & About */}
        <div style={styles.footerSection}>
          <div style={styles.footerBrand}>
            <span style={styles.footerLogo}>NRS</span>
            {department && (
              <>
                <span style={styles.footerDivider}>/</span>
                <span style={{ color: accentColor }}>{department.shortName}</span>
              </>
            )}
          </div>
          <p style={styles.footerAbout}>
            {department?.description || parentOrganization.description}
          </p>
        </div>

        {/* All Divisions */}
        <div style={styles.footerSection}>
          <h4 style={styles.footerHeading}>Our Divisions</h4>
          <div style={styles.footerLinks}>
            {allDepartments.slice(0, 4).map((dept) => (
              <Link key={dept.id} href={dept.routes.home} style={styles.footerLink}>
                {dept.icon} {dept.name}
              </Link>
            ))}
          </div>
        </div>

        {/* More Divisions */}
        <div style={styles.footerSection}>
          <h4 style={styles.footerHeading}>More</h4>
          <div style={styles.footerLinks}>
            {allDepartments.slice(4).map((dept) => (
              <Link key={dept.id} href={dept.routes.home} style={styles.footerLink}>
                {dept.icon} {dept.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div style={styles.footerSection}>
          <h4 style={styles.footerHeading}>Company</h4>
          <div style={styles.footerLinks}>
            <Link href="/about" style={styles.footerLink}>About NRS Group</Link>
            <Link href="/careers" style={styles.footerLink}>Careers</Link>
            <Link href="/contact" style={styles.footerLink}>Contact Us</Link>
            <Link href="/press" style={styles.footerLink}>Press</Link>
          </div>
        </div>

        {/* Legal */}
        <div style={styles.footerSection}>
          <h4 style={styles.footerHeading}>Legal</h4>
          <div style={styles.footerLinks}>
            <Link href="/privacy" style={styles.footerLink}>Privacy Policy</Link>
            <Link href="/terms" style={styles.footerLink}>Terms of Service</Link>
            <Link href="/cookies" style={styles.footerLink}>Cookie Policy</Link>
            <Link href="/dmca" style={styles.footerLink}>DMCA</Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={styles.bottomBar}>
        <p style={styles.copyright}>
          © {new Date().getFullYear()} NRS Group. All rights reserved.
        </p>
        <div style={styles.socialLinks}>
          <a href="https://twitter.com/nrsgroup" style={styles.socialLink} target="_blank" rel="noopener noreferrer">Twitter</a>
          <a href="https://instagram.com/nrsgroup" style={styles.socialLink} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://facebook.com/nrsgroup" style={styles.socialLink} target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://youtube.com/nrsgroup" style={styles.socialLink} target="_blank" rel="noopener noreferrer">YouTube</a>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#0a0a0a',
    color: '#ffffff',
    borderTop: '1px solid rgba(255,255,255,0.1)',
  },
  footerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '4rem 2rem 3rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
  },
  footerSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  footerBrand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.5rem',
  },
  footerLogo: {
    fontSize: '1.75rem',
    fontWeight: 'bold',
    letterSpacing: '-1px',
  },
  footerDivider: {
    color: 'rgba(255,255,255,0.3)',
  },
  footerAbout: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: '0.9rem',
    lineHeight: '1.6',
  },
  footerHeading: {
    fontSize: '0.85rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    color: 'rgba(255,255,255,0.5)',
    marginBottom: '0.5rem',
  },
  footerLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  footerLink: {
    color: 'rgba(255,255,255,0.8)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.2s',
  },
  bottomBar: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '1.5rem 2rem',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  copyright: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: '0.85rem',
    margin: 0,
  },
  socialLinks: {
    display: 'flex',
    gap: '1.5rem',
  },
  socialLink: {
    color: 'rgba(255,255,255,0.5)',
    textDecoration: 'none',
    fontSize: '0.85rem',
    transition: 'color 0.2s',
  },
};
