import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Welcome to Next.js</title>
      </Head>
      <div>
        <h2>
          U are at the root page
        </h2>
      </div>
        <Link href="/page/calculator">
        <h1>Calculate ur expression</h1>
        </Link>
        <Link href="/page/count_letters">
        <h1>Delete letters</h1>
        </Link>
        <Link href="/page/user/">
        <h1>Reveal fog</h1>
        </Link>
    </div>
      )

  }