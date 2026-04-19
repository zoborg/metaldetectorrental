import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SchemaLocalBusiness from "@/components/shared/SchemaLocalBusiness";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SchemaLocalBusiness />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
