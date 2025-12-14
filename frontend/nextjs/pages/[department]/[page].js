import { Layout } from '../../components/Layout';
import Link from 'next/link';
import { getDepartment, getDepartmentIds } from '../../config/departments';

export default function DepartmentPage({ department, page }) {
  if (!department) {
    return (
      <Layout pageTitle="Not Found">
        <div style={styles.notFound}>
          <h1>Page Not Found</h1>
          <Link href="/">Go to NRS Group Home</Link>
        </div>
      </Layout>
    );
  }

  const accentColor = department.accentColor;
  const pageTitle = page.charAt(0).toUpperCase() + page.slice(1);

  // Get page-specific content
  const pageContent = getPageContent(department, page);

  return (
    <Layout department={department} pageTitle={pageTitle}>
      {/* Page Header */}
      <section style={styles.pageHeader}>
        <div style={styles.headerContent}>
          <Link href={department.routes.home} style={styles.backLink}>
            ← Back to {department.shortName}
          </Link>
          <h1 style={{ ...styles.pageTitle, color: accentColor }}>{pageTitle}</h1>
          <p style={styles.pageDescription}>{pageContent.description}</p>
        </div>
      </section>

      {/* Dynamic Content Based on Page Type */}
      {page === 'pricing' && <PricingSection department={department} />}
      {page === 'services' && <ServicesSection department={department} />}
      {page === 'booking' && <BookingSection department={department} />}
      {page === 'account' && <AccountSection department={department} />}
      {page === 'gallery' && <GallerySection department={department} />}
      {page === 'contact' && <ContactSection department={department} />}
      {page === 'djs' && <DJsSection department={department} />}
      {page === 'performers' && <PerformersSection department={department} />}
      {page === 'upcoming' && <UpcomingSection department={department} />}
      {page === 'venues' && <VenuesSection department={department} />}
      {page === 'artists' && <ArtistsSection department={department} />}
      {page === 'shop' && <ShopSection department={department} />}
      {page === 'drops' && <DropsSection department={department} />}
      {page === 'programs' && <ProgramsSection department={department} />}
      {page === 'donate' && <DonateSection department={department} />}
      {page === 'volunteer' && <VolunteerSection department={department} />}
      {page === 'portfolio' && <PortfolioSection department={department} />}

      {/* Fallback for undefined pages */}
      {!['pricing', 'services', 'booking', 'account', 'gallery', 'contact', 'djs', 'performers', 'upcoming', 'venues', 'artists', 'shop', 'drops', 'programs', 'donate', 'volunteer', 'portfolio'].includes(page) && (
        <ComingSoonSection department={department} page={page} />
      )}
    </Layout>
  );
}

// Page Content Helper
function getPageContent(department, page) {
  const contents = {
    pricing: { description: `Choose the perfect plan for your ${department.name} experience.` },
    services: { description: `Explore our comprehensive range of ${department.name} services.` },
    booking: { description: `Book your session or service with ${department.name}.` },
    account: { description: `Manage your ${department.name} account and subscriptions.` },
    gallery: { description: `Browse our portfolio and past work.` },
    contact: { description: `Get in touch with the ${department.name} team.` },
    djs: { description: `Discover our talented DJ roster.` },
    performers: { description: `Meet our amazing performers.` },
    upcoming: { description: `Check out upcoming events and shows.` },
    venues: { description: `Explore our partner venues.` },
    artists: { description: `Meet the artists we work with.` },
    shop: { description: `Shop official ${department.name} merchandise.` },
    drops: { description: `Don't miss our latest exclusive drops.` },
    programs: { description: `Learn about our community programs.` },
    donate: { description: `Support our mission and make a difference.` },
    volunteer: { description: `Join our team of volunteers.` },
    portfolio: { description: `View our work and projects.` },
  };
  return contents[page] || { description: `${page} page for ${department.name}.` };
}

// Section Components
function PricingSection({ department }) {
  const plans = [
    { name: 'Basic', price: 'Free', features: ['Basic access', 'Community support', 'Limited features'] },
    { name: 'Pro', price: '$29.99/mo', features: ['Full access', 'Priority support', 'All features', 'Analytics'] },
    { name: 'Enterprise', price: 'Custom', features: ['Custom solutions', 'Dedicated support', 'API access', 'White-label'] },
  ];

  return (
    <section style={styles.section}>
      <div style={styles.pricingGrid}>
        {plans.map((plan, index) => (
          <div key={plan.name} style={{ ...styles.pricingCard, borderColor: index === 1 ? department.accentColor : 'rgba(255,255,255,0.1)' }}>
            {index === 1 && <span style={{ ...styles.popularBadge, backgroundColor: department.accentColor }}>Popular</span>}
            <h3 style={styles.planName}>{plan.name}</h3>
            <p style={{ ...styles.planPrice, color: department.accentColor }}>{plan.price}</p>
            <ul style={styles.planFeatures}>
              {plan.features.map((feature) => (
                <li key={feature} style={styles.planFeature}>✓ {feature}</li>
              ))}
            </ul>
            <button style={{ ...styles.planBtn, backgroundColor: index === 1 ? department.accentColor : 'rgba(255,255,255,0.1)' }}>
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.servicesGrid}>
        {department.features.map((feature, index) => (
          <div key={feature} style={styles.serviceCard}>
            <div style={{ ...styles.serviceIcon, color: department.accentColor }}>{['🎯', '⚡', '🔒', '🚀'][index % 4]}</div>
            <h3 style={styles.serviceTitle}>{feature}</h3>
            <p style={styles.serviceDesc}>Professional {feature.toLowerCase()} services tailored to your needs.</p>
            <Link href="#" style={{ ...styles.serviceLink, color: department.accentColor }}>Learn more →</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function BookingSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.bookingForm}>
        <h2 style={styles.formTitle}>Book a Session</h2>
        <form style={styles.form}>
          <input type="text" placeholder="Your Name" style={styles.input} />
          <input type="email" placeholder="Email Address" style={styles.input} />
          <input type="tel" placeholder="Phone Number" style={styles.input} />
          <select style={styles.input}>
            <option>Select Service</option>
            {department.features.map((f) => <option key={f}>{f}</option>)}
          </select>
          <textarea placeholder="Additional Details" rows={4} style={styles.textarea} />
          <button type="submit" style={{ ...styles.submitBtn, backgroundColor: department.accentColor }}>
            Submit Booking Request
          </button>
        </form>
      </div>
    </section>
  );
}

function AccountSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.accountCard}>
        <h2 style={styles.accountTitle}>My Account</h2>
        <p style={styles.accountDesc}>Sign in to manage your {department.name} account.</p>
        <div style={styles.authButtons}>
          <button style={{ ...styles.authBtn, backgroundColor: department.accentColor }}>Sign In</button>
          <button style={styles.authBtnSecondary}>Create Account</button>
        </div>
      </div>
    </section>
  );
}

function GallerySection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.galleryGrid}>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} style={{ ...styles.galleryItem, backgroundColor: `${department.accentColor}20` }}>
            <span style={styles.galleryPlaceholder}>{department.icon}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.contactGrid}>
        <div style={styles.contactInfo}>
          <h3 style={styles.contactTitle}>Get in Touch</h3>
          <p style={styles.contactItem}>📧 contact@{department.id}.com</p>
          <p style={styles.contactItem}>📞 (555) 123-4567</p>
          <p style={styles.contactItem}>📍 123 Music Street, LA 90001</p>
        </div>
        <form style={styles.contactForm}>
          <input type="text" placeholder="Name" style={styles.input} />
          <input type="email" placeholder="Email" style={styles.input} />
          <textarea placeholder="Message" rows={4} style={styles.textarea} />
          <button style={{ ...styles.submitBtn, backgroundColor: department.accentColor }}>Send Message</button>
        </form>
      </div>
    </section>
  );
}

function DJsSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.teamGrid}>
        {['DJ Alpha', 'DJ Beta', 'DJ Gamma', 'DJ Delta'].map((name) => (
          <div key={name} style={styles.teamCard}>
            <div style={{ ...styles.teamAvatar, backgroundColor: `${department.accentColor}30` }}>🎧</div>
            <h3 style={styles.teamName}>{name}</h3>
            <p style={styles.teamRole}>Professional DJ</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PerformersSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.teamGrid}>
        {['Star One', 'Nova', 'Eclipse', 'Aurora'].map((name) => (
          <div key={name} style={styles.teamCard}>
            <div style={{ ...styles.teamAvatar, backgroundColor: `${department.accentColor}30` }}>⭐</div>
            <h3 style={styles.teamName}>{name}</h3>
            <p style={styles.teamRole}>Featured Performer</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function UpcomingSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.eventsList}>
        {['Summer Bash 2025', 'Neon Nights', 'Bass Drop Festival', 'Sunset Sessions'].map((event, i) => (
          <div key={event} style={styles.eventCard}>
            <div style={{ ...styles.eventDate, backgroundColor: `${department.accentColor}20`, color: department.accentColor }}>
              <span style={styles.eventDay}>{15 + i}</span>
              <span style={styles.eventMonth}>JAN</span>
            </div>
            <div style={styles.eventInfo}>
              <h3 style={styles.eventTitle}>{event}</h3>
              <p style={styles.eventLocation}>Los Angeles, CA</p>
            </div>
            <button style={{ ...styles.eventBtn, borderColor: department.accentColor, color: department.accentColor }}>
              Get Tickets
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function VenuesSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.venueGrid}>
        {['The Grand Hall', 'Skyline Lounge', 'Underground', 'Rooftop Gardens'].map((venue) => (
          <div key={venue} style={styles.venueCard}>
            <div style={{ ...styles.venueBg, backgroundColor: `${department.accentColor}15` }} />
            <h3 style={styles.venueName}>{venue}</h3>
            <p style={styles.venueCapacity}>Capacity: 500+</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ArtistsSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.teamGrid}>
        {['Artist One', 'Artist Two', 'Artist Three', 'Artist Four'].map((name) => (
          <div key={name} style={styles.teamCard}>
            <div style={{ ...styles.teamAvatar, backgroundColor: `${department.accentColor}30` }}>🎤</div>
            <h3 style={styles.teamName}>{name}</h3>
            <p style={styles.teamRole}>Recording Artist</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ShopSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.shopGrid}>
        {['Classic Tee', 'Hoodie', 'Cap', 'Poster'].map((item, i) => (
          <div key={item} style={styles.shopCard}>
            <div style={{ ...styles.shopImage, backgroundColor: `${department.accentColor}15` }}>
              {['👕', '🧥', '🧢', '🖼️'][i]}
            </div>
            <h3 style={styles.shopName}>{item}</h3>
            <p style={{ ...styles.shopPrice, color: department.accentColor }}>${(i + 1) * 15}.00</p>
            <button style={{ ...styles.shopBtn, backgroundColor: department.accentColor }}>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function DropsSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.dropsContainer}>
        <div style={{ ...styles.dropCard, borderColor: department.accentColor }}>
          <span style={{ ...styles.dropBadge, backgroundColor: department.accentColor }}>COMING SOON</span>
          <h3 style={styles.dropTitle}>Limited Edition Collection</h3>
          <p style={styles.dropDesc}>Exclusive merchandise dropping January 2025</p>
          <div style={styles.dropTimer}>
            <div style={styles.timerBlock}><span>15</span><small>Days</small></div>
            <div style={styles.timerBlock}><span>08</span><small>Hours</small></div>
            <div style={styles.timerBlock}><span>42</span><small>Mins</small></div>
          </div>
          <button style={{ ...styles.notifyBtn, borderColor: department.accentColor, color: department.accentColor }}>
            Notify Me
          </button>
        </div>
      </div>
    </section>
  );
}

function ProgramsSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.programGrid}>
        {['Music Education', 'Youth Mentorship', 'Equipment Grants', 'Community Events'].map((program, i) => (
          <div key={program} style={styles.programCard}>
            <div style={{ ...styles.programIcon, color: department.accentColor }}>{['🎵', '👥', '🎹', '🎉'][i]}</div>
            <h3 style={styles.programTitle}>{program}</h3>
            <p style={styles.programDesc}>Supporting communities through {program.toLowerCase()}.</p>
            <Link href="#" style={{ ...styles.programLink, color: department.accentColor }}>Learn More →</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function DonateSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.donateContainer}>
        <h2 style={styles.donateTitle}>Make a Difference</h2>
        <p style={styles.donateDesc}>Your contribution helps us continue our mission.</p>
        <div style={styles.donateAmounts}>
          {['$25', '$50', '$100', '$250'].map((amount) => (
            <button key={amount} style={{ ...styles.donateBtn, borderColor: department.accentColor }}>
              {amount}
            </button>
          ))}
        </div>
        <button style={{ ...styles.customDonateBtn, backgroundColor: department.accentColor }}>
          Custom Amount
        </button>
      </div>
    </section>
  );
}

function VolunteerSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.volunteerContainer}>
        <h2 style={styles.volunteerTitle}>Join Our Team</h2>
        <p style={styles.volunteerDesc}>Become a volunteer and help make a difference in your community.</p>
        <form style={styles.volunteerForm}>
          <input type="text" placeholder="Full Name" style={styles.input} />
          <input type="email" placeholder="Email Address" style={styles.input} />
          <select style={styles.input}>
            <option>Area of Interest</option>
            <option>Events</option>
            <option>Education</option>
            <option>Outreach</option>
          </select>
          <button style={{ ...styles.submitBtn, backgroundColor: department.accentColor }}>Apply Now</button>
        </form>
      </div>
    </section>
  );
}

function PortfolioSection({ department }) {
  return (
    <section style={styles.section}>
      <div style={styles.portfolioGrid}>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} style={{ ...styles.portfolioItem, backgroundColor: `${department.accentColor}15` }}>
            <span style={styles.portfolioPlaceholder}>{department.icon}</span>
            <div style={styles.portfolioOverlay}>
              <span>View Project</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ComingSoonSection({ department, page }) {
  return (
    <section style={styles.section}>
      <div style={styles.comingSoon}>
        <span style={styles.comingSoonIcon}>{department.icon}</span>
        <h2 style={styles.comingSoonTitle}>{page.charAt(0).toUpperCase() + page.slice(1)}</h2>
        <p style={styles.comingSoonDesc}>This page is coming soon. Check back later!</p>
        <Link href={department.routes.home} style={{ ...styles.backBtn, backgroundColor: department.accentColor }}>
          Back to {department.shortName}
        </Link>
      </div>
    </section>
  );
}

export async function getStaticPaths() {
  const departmentIds = getDepartmentIds();
  const paths = [];

  departmentIds.forEach((deptId) => {
    const dept = getDepartment(deptId);
    Object.keys(dept.routes)
      .filter((key) => key !== 'home')
      .forEach((page) => {
        paths.push({
          params: { department: deptId, page },
        });
      });
  });

  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const department = getDepartment(params.department);
  if (!department) {
    return { notFound: true };
  }
  return { props: { department, page: params.page } };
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
  pageHeader: {
    padding: '4rem 2rem',
    textAlign: 'center',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
  },
  headerContent: {
    maxWidth: '600px',
    margin: '0 auto',
  },
  backLink: {
    color: 'rgba(255,255,255,0.5)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    display: 'inline-block',
    marginBottom: '1rem',
  },
  pageTitle: {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
  },
  pageDescription: {
    fontSize: '1.2rem',
    color: 'rgba(255,255,255,0.6)',
  },
  section: {
    padding: '4rem 2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  // Pricing styles
  pricingGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    alignItems: 'start',
  },
  pricingCard: {
    position: 'relative',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '2rem',
    border: '2px solid',
    textAlign: 'center',
  },
  popularBadge: {
    position: 'absolute',
    top: '-12px',
    left: '50%',
    transform: 'translateX(-50%)',
    padding: '0.25rem 1rem',
    borderRadius: '1rem',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    color: '#fff',
  },
  planName: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  planPrice: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
  },
  planFeatures: {
    listStyle: 'none',
    padding: 0,
    margin: '0 0 2rem 0',
    textAlign: 'left',
  },
  planFeature: {
    padding: '0.5rem 0',
    color: 'rgba(255,255,255,0.7)',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
  planBtn: {
    width: '100%',
    padding: '1rem',
    border: 'none',
    borderRadius: '0.5rem',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  // Services styles
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
  },
  serviceCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '2rem',
  },
  serviceIcon: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
  },
  serviceTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  serviceDesc: {
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '1rem',
    lineHeight: '1.6',
  },
  serviceLink: {
    textDecoration: 'none',
    fontWeight: '500',
  },
  // Form styles
  bookingForm: {
    maxWidth: '500px',
    margin: '0 auto',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '2rem',
  },
  formTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '1.5rem',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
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
    padding: '1rem',
    border: 'none',
    borderRadius: '0.5rem',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  // Account styles
  accountCard: {
    maxWidth: '400px',
    margin: '0 auto',
    textAlign: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '3rem 2rem',
  },
  accountTitle: {
    fontSize: '2rem',
    fontWeight: '600',
    marginBottom: '1rem',
  },
  accountDesc: {
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '2rem',
  },
  authButtons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  authBtn: {
    padding: '1rem',
    border: 'none',
    borderRadius: '0.5rem',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  authBtnSecondary: {
    padding: '1rem',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '0.5rem',
    backgroundColor: 'transparent',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  // Gallery styles
  galleryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
  },
  galleryItem: {
    aspectRatio: '1',
    borderRadius: '0.75rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  galleryPlaceholder: {
    fontSize: '3rem',
    opacity: 0.5,
  },
  // Contact styles
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '3rem',
  },
  contactInfo: {
    padding: '2rem',
  },
  contactTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '1.5rem',
  },
  contactItem: {
    color: 'rgba(255,255,255,0.7)',
    marginBottom: '1rem',
    fontSize: '1.1rem',
  },
  contactForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '2rem',
  },
  // Team styles
  teamGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
  },
  teamCard: {
    textAlign: 'center',
    padding: '2rem',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
  },
  teamAvatar: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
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
  },
  // Events styles
  eventsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  eventCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    padding: '1.5rem',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '0.75rem',
    flexWrap: 'wrap',
  },
  eventDate: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '1rem',
    borderRadius: '0.5rem',
    minWidth: '70px',
  },
  eventDay: {
    fontSize: '1.75rem',
    fontWeight: 'bold',
  },
  eventMonth: {
    fontSize: '0.85rem',
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.25rem',
  },
  eventLocation: {
    color: 'rgba(255,255,255,0.5)',
  },
  eventBtn: {
    padding: '0.75rem 1.5rem',
    border: '1px solid',
    borderRadius: '0.5rem',
    backgroundColor: 'transparent',
    fontWeight: '600',
    cursor: 'pointer',
  },
  // Venue styles
  venueGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
  },
  venueCard: {
    position: 'relative',
    borderRadius: '1rem',
    overflow: 'hidden',
    padding: '2rem',
  },
  venueBg: {
    position: 'absolute',
    inset: 0,
  },
  venueName: {
    position: 'relative',
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.25rem',
  },
  venueCapacity: {
    position: 'relative',
    color: 'rgba(255,255,255,0.5)',
  },
  // Shop styles
  shopGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
  },
  shopCard: {
    textAlign: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '1.5rem',
  },
  shopImage: {
    aspectRatio: '1',
    borderRadius: '0.75rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  shopName: {
    fontSize: '1.1rem',
    fontWeight: '600',
    marginBottom: '0.25rem',
  },
  shopPrice: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  shopBtn: {
    width: '100%',
    padding: '0.75rem',
    border: 'none',
    borderRadius: '0.5rem',
    color: '#fff',
    fontWeight: '600',
    cursor: 'pointer',
  },
  // Drops styles
  dropsContainer: {
    maxWidth: '500px',
    margin: '0 auto',
  },
  dropCard: {
    textAlign: 'center',
    padding: '3rem 2rem',
    border: '2px solid',
    borderRadius: '1rem',
    position: 'relative',
  },
  dropBadge: {
    position: 'absolute',
    top: '-12px',
    left: '50%',
    transform: 'translateX(-50%)',
    padding: '0.5rem 1rem',
    borderRadius: '1rem',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    color: '#fff',
  },
  dropTitle: {
    fontSize: '1.75rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
  },
  dropDesc: {
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '2rem',
  },
  dropTimer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '2rem',
  },
  timerBlock: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: '1rem',
    borderRadius: '0.5rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  notifyBtn: {
    padding: '1rem 2rem',
    border: '1px solid',
    borderRadius: '0.5rem',
    backgroundColor: 'transparent',
    fontWeight: '600',
    cursor: 'pointer',
  },
  // Programs styles
  programGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
  },
  programCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '2rem',
  },
  programIcon: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
  },
  programTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  programDesc: {
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '1rem',
    lineHeight: '1.6',
  },
  programLink: {
    textDecoration: 'none',
    fontWeight: '500',
  },
  // Donate styles
  donateContainer: {
    maxWidth: '500px',
    margin: '0 auto',
    textAlign: 'center',
  },
  donateTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
  },
  donateDesc: {
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '2rem',
  },
  donateAmounts: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginBottom: '1.5rem',
    flexWrap: 'wrap',
  },
  donateBtn: {
    padding: '1rem 1.5rem',
    border: '1px solid',
    borderRadius: '0.5rem',
    backgroundColor: 'transparent',
    color: '#fff',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  customDonateBtn: {
    padding: '1rem 2rem',
    border: 'none',
    borderRadius: '0.5rem',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  // Volunteer styles
  volunteerContainer: {
    maxWidth: '500px',
    margin: '0 auto',
    textAlign: 'center',
  },
  volunteerTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
  },
  volunteerDesc: {
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '2rem',
  },
  volunteerForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: '1rem',
    padding: '2rem',
    textAlign: 'left',
  },
  // Portfolio styles
  portfolioGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
  },
  portfolioItem: {
    position: 'relative',
    aspectRatio: '1',
    borderRadius: '0.75rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    cursor: 'pointer',
  },
  portfolioPlaceholder: {
    fontSize: '3rem',
    opacity: 0.5,
  },
  portfolioOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.2s',
  },
  // Coming soon styles
  comingSoon: {
    textAlign: 'center',
    padding: '4rem 2rem',
  },
  comingSoonIcon: {
    fontSize: '4rem',
    display: 'block',
    marginBottom: '1rem',
    opacity: 0.5,
  },
  comingSoonTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
  },
  comingSoonDesc: {
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '2rem',
  },
  backBtn: {
    display: 'inline-block',
    padding: '1rem 2rem',
    borderRadius: '0.5rem',
    color: '#fff',
    textDecoration: 'none',
    fontWeight: '600',
  },
};
