import TextPage from "@/components/common/TextPage";
import TextHeading from "@/components/common/TextHeading";
import FaqList from "@/components/info/FaqList";

export const metadata = { title: "Shipping and returns | Kicks Lab" };

export default function HelpPage() {
  return (
    <TextPage title="Shipping and returns." eyebrow="Support">
      <TextHeading>Delivery</TextHeading>
      <p>Cairo and Giza in 2 working days, rest of Egypt in 3 to 5. Free over EGP 1,500, otherwise EGP 60.</p>
      <TextHeading>Returns</TextHeading>
      <p>Unworn pairs can be returned within 14 days. We collect from your door and refund within 3 working days.</p>
      <TextHeading>Questions</TextHeading>
      <FaqList />
    </TextPage>
  );
}
