import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PulseFlow AI — Work that moves itself",
  description:
    "The autonomous workflow layer that turns busywork into momentum. Meet PulseFlow AI.",
};

export default function PulseFlowLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
