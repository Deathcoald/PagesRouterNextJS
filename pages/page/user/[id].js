import { useRouter } from 'next/router';
import Head from 'next/head';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(res => res.json());

export default function PythonPing() {
  const { query } = useRouter();
  const {id} = query
   const { data, error } = useSWR(id ?`http://localhost:8000/api/v1/user/${id}` : null, fetcher);

  return (
      <div>
        <Head>
          <title>
            User: {data.username}
          </title>
        </Head>
        {data && data.username}
      </div>)
} 
