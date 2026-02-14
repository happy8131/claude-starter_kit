"use client"

import Link from "next/link"
import { Github, Mail, ExternalLink } from "lucide-react"
import { Separator } from "@/components/ui/separator"

/**
 * 푸터 컴포넌트
 * 페이지 하단에 위치하며 링크와 저작권 정보를 표시합니다
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 푸터 컨텐츠 */}
        <div className="grid gap-8 py-12 md:grid-cols-4">
          {/* 브랜드 섹션 */}
          <div className="space-y-3">
            <h3 className="font-semibold">NextKit</h3>
            <p className="text-sm text-muted-foreground">
              Next.js 15 기반의 빠른 웹 개발 스타터 킷
            </p>
          </div>

          {/* 컴포넌트 */}
          <div className="space-y-3">
            <h4 className="font-semibold">컴포넌트</h4>
            <nav className="space-y-2">
              <Link
                href="/components/ui"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                UI 컴포넌트
              </Link>
              <Link
                href="/components/forms"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                폼
              </Link>
              <Link
                href="/components/layout"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                레이아웃
              </Link>
            </nav>
          </div>

          {/* 예제 */}
          <div className="space-y-3">
            <h4 className="font-semibold">예제</h4>
            <nav className="space-y-2">
              <Link
                href="/examples/dashboard"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                대시보드
              </Link>
              <Link
                href="/examples/blog"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                블로그
              </Link>
              <Link
                href="/examples/landing"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                랜딩 페이지
              </Link>
            </nav>
          </div>

          {/* 리소스 */}
          <div className="space-y-3">
            <h4 className="font-semibold">리소스</h4>
            <nav className="space-y-2">
              <Link
                href="/docs"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                문서
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="mailto:info@example.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                문의
                <Mail className="h-3 w-3" />
              </a>
            </nav>
          </div>
        </div>

        {/* 구분선 */}
        <Separator className="my-8" />

        {/* 하단 섹션 */}
        <div className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {currentYear} NextKit. 모든 권리 보유.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              개인정보보호
            </Link>
            <Link
              href="/terms"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
