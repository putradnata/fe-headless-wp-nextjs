import { wpClient } from '@/lib/wpClient';
import { GET_PAGE_BY_SLUG } from '@/lib/queries';
import { notFound } from 'next/navigation';

interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let page: Page | null = null;

  try {
    const data = await wpClient.request<{ page: Page | null }>(
      GET_PAGE_BY_SLUG,
      { slug }
    );
    page = data.page;
  } catch (error) {
    console.error('Failed to fetch page:', error);
  }

  if (!page) notFound();

  return (
    <main>
      <h1>{page.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: page.content }} />
    </main>
  );
}