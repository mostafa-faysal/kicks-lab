import TextPage from "@/components/common/TextPage";
import TextHeading from "@/components/common/TextHeading";

export const metadata = { title: "Help | Kicks Lab (concept demo)" };

export default function HelpPage() {
  return (
    <TextPage title="Help." eyebrow="Support">
      <TextHeading>Delivery</TextHeading>
      <p>Cairo and Giza in 2 working days, rest of Egypt in 3 to 5. Free over EGP 1,500, otherwise EGP 60.</p>
      <TextHeading>Returns</TextHeading>
      <p>Unworn pairs can be returned within 14 days. We collect from your door.</p>
      <TextHeading>Size help</TextHeading>
      <p>Our pairs run true to size. Between sizes? Go up one.</p>
    </TextPage>
  );
}
