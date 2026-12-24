import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 0, // veri güncel sayılmaz
            retry: 1, // hata olduğunda 1 kere daha dene
        }
    }
});