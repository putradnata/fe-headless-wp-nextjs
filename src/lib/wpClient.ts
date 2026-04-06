import { GraphQLClient } from 'graphql-request';

export const wpClient = new GraphQLClient(
  process.env.WP_GRAPHQL_URL ?? 'http://localhost:8000/graphql'
);

export const wpClientPublic = new GraphQLClient(
  process.env.NEXT_PUBLIC_WP_GRAPHQL_URL ?? 'http://localhost:8000/graphql'
);