export const GET_PAGE_BY_ID = `
  query GetPageById($id: ID!) {
    page(id: $id, idType: DATABASE_ID) {
      id
      title
      slug
      content
    }
  }
`;

export const GET_FRONT_PAGE = `
  query GetFrontPage {
    allSettings {
      readingSettingsPageOnFront
    }
  }
`;

export const GET_ALL_PAGES = `
  query GetAllPages {
    pages {
      nodes {
        id
        title
        slug
        content
      }
    }
  }
`;

export const GET_PAGE_BY_SLUG = `
  query GetPageBySlug($slug: ID!) {
    page(id: $slug, idType: URI) {
      id
      title
      slug
      content
    }
  }
`;