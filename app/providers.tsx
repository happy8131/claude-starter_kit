"use client"

import { ThemeProvider } from "next-themes"
import { ReactNode } from "react"

/**
 * 테마 프로바이더 래퍼 컴포넌트
 * next-themes를 사용하여 다크/라이트 모드 관리
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  )
}
