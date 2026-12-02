import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ReduxProvider } from "@/redux/provider";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AuthChecker from "@/components/auth/AuthChecker";
import DataLoader from "@/components/DataLoader";
import NavigationProgress from "@/components/NavigationProgress";
import ReferralCapture from "@/components/ReferralCapture";
import OpenInAppBanner from "@/components/OpenInAppBanner";

const SITE_TITLE = "Ihambaobab : achat en ligne au Niger, paiement à la livraison";
const SITE_DESCRIPTION =
  "Électroménager, électronique, mode, beauté et maison chez des boutiques vérifiées. Payez par mobile money, carte ou à la livraison, et suivez votre colis jusqu'à votre porte.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
  // Titre et description de l'accueil sur Google (écrits ici : la variable d'environnement contenait une faute)
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: ["marketplace", "e-commerce", "Niger", "Bénin", "Mobile Money", "achats en ligne"],
  authors: [{ name: `${process.env.NEXT_PUBLIC_SITE_NAME} Team` }],
  
  // Open Graph pour les réseaux sociaux
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/", // URL relative, sera combinée avec metadataBase
    siteName: process.env.NEXT_PUBLIC_SITE_NAME,
    images: [
      {
        url: "/LogoText.png", // URL relative
        width: 1200,
        height: 630,
        alt: process.env.NEXT_PUBLIC_SITE_NAME,
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  
  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/LogoText.png"],
  },
  
  // Favicon et autres icônes
  icons: {
    icon: "/LogoText.png",
    shortcut: "/LogoText.png",
    apple: "/apple-touch-icon.png",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/apple-touch-icon.png",
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="font-sans antialiased">
        <ReduxProvider>
          <NavigationProgress />
          <ReferralCapture />
          <OpenInAppBanner />
          <AuthChecker>
            <DataLoader>
              {children}
            </DataLoader>
          </AuthChecker>
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </ReduxProvider>
      </body>
    </html>
  );
}
