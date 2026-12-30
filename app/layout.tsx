import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="grid min-h-dvh place-items-center bg-teal-50 px-6 py-12 text-teal-950">
        <main className="w-full max-w-xl">
          <svg aria-hidden="true" viewBox="0 0 64 64" className="mb-7 size-16 text-teal-700">
            <rect width="64" height="64" rx="18" fill="currentColor" />
            <path d="M10 33h12l7-17 7 31 6-14h12" fill="none" stroke="white" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          {children}
        </main>
      </body>
    </html>
  );
}
