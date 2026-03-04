import { Noto_Sans_Bengali } from 'next/font/google';
import "./globals.css";

const banglaFont = Noto_Sans_Bengali({ 
  subsets: ['bengali'], 
  weight: ['400', '500', '700'] 
});

export const metadata = {
  title: 'বাংলা OCR | ডাটা কালেকশন',
  description: 'হাতে লেখা বাংলা টেক্সট ডিজিটাল করার প্রজেক্ট',
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body className={`${banglaFont.className} bg-slate-950 text-slate-50`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}