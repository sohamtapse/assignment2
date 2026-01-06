import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

export const client = new ApolloClient({
  link: new HttpLink({ uri: "http://13.200.172.225:1337/graphql" }),
  cache: new InMemoryCache(),
});
