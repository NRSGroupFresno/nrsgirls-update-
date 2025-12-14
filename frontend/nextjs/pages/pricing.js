import { useEffect } from 'react';
import { useRouter } from 'next/router';

// Legacy route - redirects to NRS Girls pricing
export default function Pricing() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/nrsgirls/pricing');
  }, [router]);

  return (
    <div style={styles.loading}>
      <p>Redirecting to NRS Girls Pricing...</p>
    </div>
  );
}

const styles = {
  loading: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f0f0f',
    color: '#ffffff',
  },
};
