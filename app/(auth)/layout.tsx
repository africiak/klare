import React from "react";
import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Klare — Auth",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
