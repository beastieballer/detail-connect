export const metadata = {
  title: "DetailConnect - DMV Auto Detailing",
  description: "Book vetted auto detailers in DC, MD & VA",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#0A0A0F" }}>{children}</body>
    </html>
  );
}
