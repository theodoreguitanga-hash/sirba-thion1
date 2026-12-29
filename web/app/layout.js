import "./globals.css";
import Header from "../components/Header";

export const metadata = { title: "Plateforme du Sirba | Commune de Thion" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}