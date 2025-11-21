import "./globals.css";

export const metadata = { 
  title: "codeothon",
  description: "code for best"
};

export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>;
}