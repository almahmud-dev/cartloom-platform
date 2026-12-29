import "../../styles/globals.css";

export const metadata = {
  title: "CartLoom Admin Panel",
  description: "Manage your CartLoom e-commerce store.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}