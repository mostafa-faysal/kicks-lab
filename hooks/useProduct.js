import { useQuery } from "@tanstack/react-query";
import { fetchProduct } from "@/services/storeService";

export const useProduct = (id) => useQuery({ queryKey: ["product", id], queryFn: () => fetchProduct(id), retry: false });
