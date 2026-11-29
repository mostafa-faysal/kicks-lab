import { useMutation, useQueryClient } from "@tanstack/react-query";
import { placeOrder } from "@/services/storeService";
import { useCartStore } from "@/stores/useCartStore";

export function usePlaceOrder() {
  const qc = useQueryClient();
  const clear = useCartStore((s) => s.clear);
  return useMutation({
    mutationFn: placeOrder,
    onSuccess: () => { clear(); qc.invalidateQueries({ queryKey: ["products"] }); qc.invalidateQueries({ queryKey: ["product"] }); },
  });
}
