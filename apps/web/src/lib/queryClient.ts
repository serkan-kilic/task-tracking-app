import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // veri 5 dakika boyunca güncel sayılır
            retry: 1, // hata olduğunda 1 kere daha dene
        }
    }
});