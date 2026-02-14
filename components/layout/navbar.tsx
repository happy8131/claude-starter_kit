"use client"

import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

/**
 * 메인 네비게이션 바 컴포넌트
 * 데스크톱: Navigation Menu
 * 모바일: Sheet (햄버거 메뉴)
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* 로고 */}
          <div className="flex items-center gap-2">
            <Link href="/" className="font-semibold">
              NextKit
            </Link>
          </div>

          {/* 데스크톱 네비게이션 메뉴 */}
          <nav className="hidden md:flex">
            <NavigationMenu>
              <NavigationMenuList>
                {/* 홈 */}
                <NavigationMenuItem>
                  <Link href="/" className={navigationMenuTriggerStyle()}>
                    홈
                  </Link>
                </NavigationMenuItem>

                {/* 컴포넌트 드롭다운 */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>컴포넌트</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-6 md:w-[500px] lg:w-[600px]">
                      <li className="row-span-3">
                        <Link
                          href="/components/ui"
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus-visible:shadow-md"
                        >
                          <div className="mb-2 mt-4 text-lg font-medium">
                            UI 컴포넌트
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            shadcn/ui 컴포넌트 라이브러리
                          </p>
                        </Link>
                      </li>
                      <ListItem href="/components/forms" title="폼">
                        입력 폼 및 검증 예제
                      </ListItem>
                      <ListItem href="/components/layout" title="레이아웃">
                        페이지 레이아웃 패턴
                      </ListItem>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* 예제 드롭다운 */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>예제</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-6 md:w-[500px] lg:w-[600px]">
                      <ListItem href="/examples/dashboard" title="대시보드">
                        데이터 시각화 예제
                      </ListItem>
                      <ListItem href="/examples/blog" title="블로그">
                        블로그 페이지 레이아웃
                      </ListItem>
                      <ListItem href="/examples/landing" title="랜딩 페이지">
                        마케팅 랜딩 페이지
                      </ListItem>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* 문서 */}
                <NavigationMenuItem>
                  <Link href="/docs" className={navigationMenuTriggerStyle()}>
                    문서
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          {/* 우측 섹션: ThemeToggle + 모바일 메뉴 */}
          <div className="flex items-center gap-4">
            <ThemeToggle />

            {/* 모바일 메뉴 버튼 */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">메뉴 열기</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px]">
                  <div className="space-y-4 py-4">
                    {/* 홈 */}
                    <SheetClose asChild>
                      <Link href="/" className="block px-2 py-1 text-lg font-semibold hover:text-primary">
                        홈
                      </Link>
                    </SheetClose>

                    {/* 컴포넌트 섹션 */}
                    <div className="space-y-2">
                      <h3 className="px-2 py-1 text-sm font-semibold">컴포넌트</h3>
                      <SheetClose asChild>
                        <Link href="/components/ui" className="block px-4 py-1 text-sm hover:text-primary">
                          UI 컴포넌트
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <Link href="/components/forms" className="block px-4 py-1 text-sm hover:text-primary">
                          폼
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <Link href="/components/layout" className="block px-4 py-1 text-sm hover:text-primary">
                          레이아웃
                        </Link>
                      </SheetClose>
                    </div>

                    {/* 예제 섹션 */}
                    <div className="space-y-2">
                      <h3 className="px-2 py-1 text-sm font-semibold">예제</h3>
                      <SheetClose asChild>
                        <Link href="/examples/dashboard" className="block px-4 py-1 text-sm hover:text-primary">
                          대시보드
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <Link href="/examples/blog" className="block px-4 py-1 text-sm hover:text-primary">
                          블로그
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <Link href="/examples/landing" className="block px-4 py-1 text-sm hover:text-primary">
                          랜딩 페이지
                        </Link>
                      </SheetClose>
                    </div>

                    {/* 문서 */}
                    <SheetClose asChild>
                      <Link href="/docs" className="block px-2 py-1 text-sm font-semibold hover:text-primary">
                        문서
                      </Link>
                    </SheetClose>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

/**
 * 드롭다운 메뉴 항목 컴포넌트
 */
function ListItem({
  className,
  title,
  children,
  href,
  ...props
}: React.ComponentProps<"a"> & {
  title: string
  href: string
}) {
  return (
    <li>
      <Link
        href={href}
        className={cn(
          "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground",
          className
        )}
      >
        <div className="text-sm font-medium leading-none">{title}</div>
        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
          {children}
        </p>
      </Link>
    </li>
  )
}
