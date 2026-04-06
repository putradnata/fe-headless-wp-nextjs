import { wpClient } from '@/lib/wpClient';
import { GET_FRONT_PAGE, GET_PAGE_BY_ID } from '@/lib/queries';
import { notFound } from 'next/navigation';

interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
}

export default async function HomePage() {
  let page: Page | null = null;

  try {
    const settings = await wpClient.request<{
      allSettings: { readingSettingsPageOnFront: number };
    }>(GET_FRONT_PAGE);

    const frontPageId = settings.allSettings.readingSettingsPageOnFront;

    const data = await wpClient.request<{ page: Page | null }>(
      GET_PAGE_BY_ID,
      { id: String(frontPageId) }
    );

    page = data.page;
  } catch (error) {
    console.error('Failed to fetch front page:', error);
  }
  if (!page) notFound();

  return (
    <main>
      <h1>{page.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: page.content }} />
    </main>
  );
}