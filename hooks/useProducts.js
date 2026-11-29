import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/services/storeService";

export const useProducts = (category) => useQuery({ queryKey: ["products", category ?? "All"], queryFn: () => fetchProducts(category) });
