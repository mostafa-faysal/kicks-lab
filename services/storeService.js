import { http } from "./http";

export const fetchProducts = (category) => http.get("/products", { params: category && category !== "All" ? { category } : {} }).then((r) => r.data);
export const fetchProduct = (id) => http.get(`/products/${id}`).then((r) => r.data);
export const placeOrder = (payload) => http.post("/orders", payload).then((r) => r.data);
