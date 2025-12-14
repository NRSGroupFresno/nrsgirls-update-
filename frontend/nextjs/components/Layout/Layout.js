import Head from 'next/head';
import Header from './Header';
import Footer from './Footer';
import { parentOrganization } from '../../config/departments';

export default function Layout({ children, department = null, pageTitle = null }) {
  const siteName = department ? `${department.name} | NRS Group` : 'NRS Group';
  const title = pageTitle ? `${pageTitle} | ${siteName}` : siteName;
  const description = department?.description || parentOrganization.description;
  const bgColor = department?.primaryColor || parentOrganization.primaryColor;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div style={{ ...styles.wrapper, backgroundColor: bgColor }}>
        <Header department={department} />
        <main style={styles.main}>{children}</main>
        <Footer department={department} />
      </div>
    </>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    color: '#ffffff',
  },
  main: {
    flex: 1,
  },
};
