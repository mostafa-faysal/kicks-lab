import Container from "@/components/common/Container";
import Heading from "@/components/common/Heading";
import ApiTester from "@/components/common/ApiTester";

export const metadata = { title: "API | Kicks Lab (concept demo)" };

export default function ApiDocsPage() {
  return (
    <Container className="py-14">
      <Heading as="h1" className="mb-3 text-[clamp(2.4rem,5vw,4rem)]">The API.</Heading>
      <p className="mb-8 max-w-[60ch] text-base-content/65">Real Next.js route handlers. Stock is checked and totals are computed on the server.</p>
      <div className="grid gap-4">
        <ApiTester path="/api/products" />
        <ApiTester path="/api/products?category=Running" />
        <ApiTester path="/api/products/sprint-pro" />
        <ApiTester method="POST" path="/api/orders" body={{ customer: { name: "Sample Buyer", phone: "0100000000", address: "1 Example St, Cairo" }, items: [{ id: "cloud-walk", size: 42, qty: 1 }] }} />
        <ApiTester method="POST" path="/api/orders" body={{ customer: { name: "A", phone: "1", address: "" }, items: [{ id: "nope", size: 99, qty: 9 }] }} />
      </div>
    </Container>
  );
}
