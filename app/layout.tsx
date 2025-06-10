import type React from "react"
import type { Metadata } from "next"
import ClientLayout from "./client-layout"
import { Suspense } from "react"
import { PAGE_TAGS } from "@/services/tags"

export const metadata: Metadata = {
  title: PAGE_TAGS.HOME.title,
  description: PAGE_TAGS.HOME.description,
  keywords: PAGE_TAGS.HOME.keywords,
  generator: "v0.dev",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <ClientLayout children={children} />
    </Suspense>
  )
}


import './globals.css'
