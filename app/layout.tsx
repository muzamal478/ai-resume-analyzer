import "./globals.css";

export const metadata = {
  title: "AI Resume Analyzer",
  description: "AI powered resume analysis & job matching",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
