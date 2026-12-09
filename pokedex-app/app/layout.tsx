import "./globals.css";

export const metadata = {
  title: "Pokédex",
  description: "Liste des 100 premiers Pokémon",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}