import ContactPage from "@/app/_components/contact/ContactPage";
import Header from "../_components/shared/Header";

export const metadata = {
  title: "Contact",
  description:
    "Have a project in mind or an idea worth exploring? Get in touch with Opia prosper.",
  openGraph: {
    title: "Contact | Opia Prosper",
    description:
      "Have a project in mind or an idea worth exploring? Get in touch with Opia prosper.",
  },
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
