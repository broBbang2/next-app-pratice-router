import "./global.css";

export const metadata = {
  title: "Next Pratice",
  description: "App Router 연습",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        {children}
      </body>
    </html>
  );
}
