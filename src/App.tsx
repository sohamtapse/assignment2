import { ApolloProvider } from "@apollo/client/react";
import { client } from "./apollo/client";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <ApolloProvider client={client}>
      <Dashboard />
    </ApolloProvider>
  );
}
