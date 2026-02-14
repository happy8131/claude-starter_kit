/**
 * 애플리케이션 전체에서 사용되는 상수들
 */

export const APP_NAME = "Next.js Starter Kit"
export const APP_DESCRIPTION = "Next.js 15 + TypeScript + Tailwind CSS v4 + shadcn/ui"

/**
 * 라우트 정의
 */
export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  DASHBOARD: "/dashboard",
} as const

/**
 * 네비게이션 메뉴 구조
 */
export const NAVIGATION_ITEMS = {
  MAIN: {
    HOME: {
      label: "홈",
      href: "/",
    },
    COMPONENTS: {
      label: "컴포넌트",
      submenu: [
        { label: "UI 컴포넌트", href: "/components/ui" },
        { label: "폼", href: "/components/forms" },
        { label: "레이아웃", href: "/components/layout" },
      ],
    },
    EXAMPLES: {
      label: "예제",
      submenu: [
        { label: "대시보드", href: "/examples/dashboard" },
        { label: "블로그", href: "/examples/blog" },
        { label: "랜딩 페이지", href: "/examples/landing" },
      ],
    },
    DOCS: {
      label: "문서",
      href: "/docs",
    },
  },
} as const

/**
 * API 엔드포인트
 */
export const API_ENDPOINTS = {
  // API 엔드포인트 정의
} as const
