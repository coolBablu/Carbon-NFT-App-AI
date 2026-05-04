import { Inter } from "next/font/google";
import { Certificate } from "../../components/Certificate";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function CertificatePage() {
  return (
    <main className={inter.className}>
      <Certificate />
    </main>
  );
}
