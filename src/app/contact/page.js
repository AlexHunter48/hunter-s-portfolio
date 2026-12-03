import ContactPage from "@/app/_components/contact/ContactPage";
import Header from "../_components/shared/Header";

export const metadata = {
  title: "Contact | Alex Hunter",
  description: "Get in touch with Alex Hunter.",
};

export default function Page() {
  return (
    <div className="min-h-screen bg-[#100C0A]">
      <Header />

      <main>
        <ContactPage />
      </main>
    </div>
  );
}
