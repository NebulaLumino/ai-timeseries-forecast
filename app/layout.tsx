import type { Metadata } from "next"; import { Geist, Geist_Mono } from "next/font/google"; import "./globals.css";
const g=Geist({variable:"--font-geist-sans",subsets:["latin"]});const m=Geist_Mono({variable:"--font-geist-mono",subsets:["latin"]});
export const metadata:Metadata={title:"AI Time Series Forecasting Config",description:"Generate forecasting model configurations for time series prediction"};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return(<html lang="en" className={`${g.variable} ${m.variable} h-full antialiased`}><body className="min-h-full flex flex-col bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">{children}</body></html>);}
