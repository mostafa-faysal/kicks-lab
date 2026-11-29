import TextPage from "@/components/common/TextPage";
import SizeTable from "@/components/info/SizeTable";

export const metadata = { title: "Size guide | Kicks Lab" };

export default function SizeGuidePage() {
  return (
    <TextPage title="Size guide." eyebrow="Fit">
      <p>Stand on a sheet of paper, mark the longest toe and the heel, and measure the gap in centimetres. Find the closest length below.</p>
      <SizeTable />
      <p>Between two sizes? Go up one. Our pairs run true to size.</p>
    </TextPage>
  );
}
