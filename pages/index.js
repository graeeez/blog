import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello! I am Graciella E. Pastoral, but you can call me Grae for short. One of my hobbies is watching and reading series, playing games, and occasionally playing the ukulele. My favorite musics are all the songs in the epic composed by Jorge Herrans since I love greek mythology. When it comes to food, I like Patatim, Laing, and buchi with cheese inside. 5 years from now, I think I see myself having a stable job as well as being able to provide for my family, maybe by then I would be able to start saving money for buying my own house.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}