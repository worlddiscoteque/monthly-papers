import "./globals.css";
import Header from "./components/header";

export const metadata = {
  title: "Monthly Papers",
  description: "A Herald of Modernity",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
