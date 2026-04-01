import { Stack } from "expo-router";
import { ApolloProvider } from "@apollo/client/react";
import { Provider } from "react-redux";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { createAppStore } from "@/app/store/configureStore";

const store = createAppStore();

const httpLink = new HttpLink({
    uri: "https://graphql-pokeapi.vercel.app/api/graphql",
});

const client = new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
});

export default function RootLayout() {
    return (
        <ApolloProvider client={client}>
            <Provider store={store}>
                <Stack
                    screenOptions={{
                        headerStyle: {
                            backgroundColor: '#f5f5f5',
                        },
                        headerTintColor: '#000',
                        headerTitleStyle: {
                            fontWeight: 'bold',
                        },
                    }}
                >
                    <Stack.Screen
                        name="index"
                        options={{ title: 'Home' }}
                    />
                    <Stack.Screen
                        name="helloWorld"
                        options={{ title: 'Hello World' }}
                    />
                </Stack>
            </Provider>
        </ApolloProvider>
    );
}
