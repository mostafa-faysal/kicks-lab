import Container from "@/components/common/Container";
import Heading from "@/components/common/Heading";
import CheckoutForm from "@/components/checkout/CheckoutForm";

export const metadata = { title: "Checkout | Kicks Lab (concept demo)" };

export default function CheckoutPage() {
  return (
    <Container className="py-14">
      <Heading as="h1" className="mb-8 text-[clamp(2.4rem,5vw,4rem)]">Checkout</Heading>
      <CheckoutForm />
    </Container>
  );
}
