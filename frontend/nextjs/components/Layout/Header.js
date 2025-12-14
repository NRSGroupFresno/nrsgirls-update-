import Link from 'next/link';
import { useState } from 'react';
import { parentOrganization, getAllDepartments } from '../../config/departments';

export default function Header({ department = null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [deptMenuOpen, setDeptMenuOpen] = useState(false);
  const allDepartments = getAllDepartments();

  const bgColor = department?.primaryColor || parentOrganization.primaryColor;
  const accentColor = department?.accentColor || parentOrganization.accentColor;

  return (
    <header style={{ ...styles.header, backgroundColor: bgColor }}>
      <div style={styles.headerContent}>
        {/* Logo / Brand */}
        <div style={styles.brandSection}>
          <Link href="/" style={styles.parentBrand}>
            <span style={styles.parentLogo}>NRS</span>
          </Link>
          {department && (
            <>
              <span style={styles.divider}>/</span>
              <Link href={department.routes.home} style={{ ...styles.deptBrand, color: accentColor }}>
                <span style={styles.deptIcon}>{department.icon}</span>
                <span style={styles.deptName}>{department.shortName}</span>
              </Link>
            </>
          )}
        </div>

        {/* Desktop Navigation */}
        <nav style={styles.desktopNav}>
          {department ? (
            // Department-specific nav
            <>
              {Object.entries(department.routes).map(([key, path]) => (
                <Link key={key} href={path} style={styles.navLink}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Link>
              ))}
            </>
          ) : (
            // Parent org nav
            <>
              <Link href="/" style={styles.navLink}>Home</Link>
              <Link href="/about" style={styles.navLink}>About</Link>
              <Link href="/contact" style={styles.navLink}>Contact</Link>
            </>
          )}

          {/* Department Switcher */}
          <div style={styles.deptSwitcher}>
            <button
              onClick={() => setDeptMenuOpen(!deptMenuOpen)}
              style={{ ...styles.deptSwitcherBtn, borderColor: accentColor }}
            >
              Divisions ▼
            </button>
            {deptMenuOpen && (
              <div style={styles.deptDropdown}>
                <Link href="/" style={styles.deptDropdownItem}>
                  <span>🏢</span>
                  <span>NRS Group (Parent)</span>
                </Link>
                <div style={styles.deptDropdownDivider} />
                {allDepartments.map((dept) => (
                  <Link
                    key={dept.id}
                    href={dept.routes.home}
                    style={{
                      ...styles.deptDropdownItem,
                      backgroundColor: department?.id === dept.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                    }}
                  >
                    <span>{dept.icon}</span>
                    <span>{dept.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          style={styles.mobileMenuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          {department ? (
            Object.entries(department.routes).map(([key, path]) => (
              <Link key={key} href={path} style={styles.mobileNavLink}>
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Link>
            ))
          ) : (
            <>
              <Link href="/" style={styles.mobileNavLink}>Home</Link>
              <Link href="/about" style={styles.mobileNavLink}>About</Link>
              <Link href="/contact" style={styles.mobileNavLink}>Contact</Link>
            </>
          )}
          <div style={styles.mobileDivider} />
          <span style={styles.mobileMenuLabel}>Other Divisions:</span>
          {allDepartments
            .filter((dept) => dept.id !== department?.id)
            .map((dept) => (
              <Link key={dept.id} href={dept.routes.home} style={styles.mobileNavLink}>
                {dept.icon} {dept.name}
              </Link>
            ))}
        </div>
      )}
    </header>
  );
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    borderBottom: '1px solid rgba(255,255,255,0.1)',
  },
  headerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '1rem 2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  parentBrand: {
    textDecoration: 'none',
    color: '#ffffff',
  },
  parentLogo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    letterSpacing: '-1px',
  },
  divider: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: '1.25rem',
  },
  deptBrand: {
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  deptIcon: {
    fontSize: '1.25rem',
  },
  deptName: {
    fontSize: '1.25rem',
    fontWeight: '600',
  },
  desktopNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  navLink: {
    color: 'rgba(255,255,255,0.8)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'color 0.2s',
  },
  deptSwitcher: {
    position: 'relative',
    marginLeft: '1rem',
  },
  deptSwitcherBtn: {
    background: 'transparent',
    border: '1px solid',
    borderRadius: '0.5rem',
    padding: '0.5rem 1rem',
    color: '#ffffff',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: '500',
  },
  deptDropdown: {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: '0.5rem',
    backgroundColor: '#1a1a2e',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '0.75rem',
    padding: '0.5rem',
    minWidth: '220px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
  },
  deptDropdownItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    color: '#ffffff',
    textDecoration: 'none',
    borderRadius: '0.5rem',
    fontSize: '0.9rem',
    transition: 'background-color 0.2s',
  },
  deptDropdownDivider: {
    height: '1px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    margin: '0.5rem 0',
  },
  mobileMenuBtn: {
    display: 'none',
    background: 'transparent',
    border: 'none',
    color: '#ffffff',
    fontSize: '1.5rem',
    cursor: 'pointer',
    padding: '0.5rem',
  },
  mobileMenu: {
    padding: '1rem 2rem 2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    borderTop: '1px solid rgba(255,255,255,0.1)',
  },
  mobileNavLink: {
    color: '#ffffff',
    textDecoration: 'none',
    padding: '0.75rem 0',
    fontSize: '1rem',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
  mobileDivider: {
    height: '1px',
    backgroundColor: 'rgba(255,255,255,0.2)',
    margin: '1rem 0',
  },
  mobileMenuLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: '0.85rem',
    marginBottom: '0.5rem',
  },
};

// Add media query styles via CSS
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @media (max-width: 768px) {
      .desktopNav { display: none !important; }
      .mobileMenuBtn { display: block !important; }
    }
  `;
  document.head.appendChild(styleSheet);
}
