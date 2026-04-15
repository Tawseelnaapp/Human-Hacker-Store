import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CategorySections } from "@/components/category-section";
import { TrustSection } from "@/components/trust-section";
import { TestimonialSection } from "@/components/testimonial-section";
import { EmailCapture } from "@/components/email-capture";

export function Home() {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <CategorySections />
        <TrustSection />
        <TestimonialSection />
        <EmailCapture />
      </main>
      <Footer />
    </div>
  );
}
