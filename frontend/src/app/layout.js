import "../../styles/globals.css";

export const metadata = {
  title: {
    default: "CartLoom | Online Shopping",
    template: "%s | CartLoom",
  },
  description: "Discover and shop your favorite products at CartLoom.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}