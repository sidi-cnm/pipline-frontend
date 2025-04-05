"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, Database, List, BarChart } from "lucide-react";
import "./globals.css";

export default function RootLayout({ children }) {
  const pathname = usePathname();

  return (
    <html lang="en">
      <body className="min-h-screen flex bg-gray-100">
        {/* Sidebar fixée à gauche */}
        <aside className="fixed w-64 bg-blue-600 text-white h-screen p-4 flex flex-col space-y-6">
          <h1 className="text-xl font-bold">Domain Dashboard</h1>
          <nav className="flex flex-col space-y-4">
            <Link
              href="/"
              className={`flex items-center space-x-2 px-2 py-1 rounded transition ${
                pathname === "/" ? "bg-blue-700" : "hover:bg-blue-500"
              }`}
            >
              <Home size={18} />
              <span>Home</span>
            </Link>
            <Link
              href="/extract"
              className={`flex items-center space-x-2 px-2 py-1 rounded transition ${
                pathname === "/extract" ? "bg-blue-700" : "hover:bg-blue-500"
              }`}
            >
              <Database size={18} />
              <span>Extract Domains</span>
            </Link>
            <Link
              href="/domains"
              className={`flex items-center space-x-2 px-2 py-1 rounded transition ${
                pathname === "/domains" ? "bg-blue-700" : "hover:bg-blue-500"
              }`}
            >
              <List size={18} />
              <span>Domains List</span>
            </Link>
            <Link
              href="/Analyse"
              className={`flex items-center space-x-2 px-2 py-1 rounded transition ${
                pathname === "/Analyse" ? "bg-blue-700" : "hover:bg-blue-500"
              }`}
            >
              <BarChart size={18} />
              <span>Analyse</span>
            </Link>
          </nav>
        </aside>

        {/* Contenu principal avec un padding à gauche pour ne pas être caché par la sidebar */}
        <main className="flex-1 p-6 ml-64 overflow-auto">{children}</main>
      </body>
    </html>
  );
}