import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Settings, Zap } from "lucide-react"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 헤더 */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight">
            Next.js Starter Kit
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Next.js 15 + TypeScript + Tailwind CSS v4 + shadcn/ui
          </p>
        </div>

        {/* 기능 카드 */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader>
              <Home className="mb-2 h-8 w-8" />
              <CardTitle>Next.js 15</CardTitle>
              <CardDescription>
                최신 App Router 및 Server Components
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Zap className="mb-2 h-8 w-8" />
              <CardTitle>Tailwind CSS v4</CardTitle>
              <CardDescription>
                CSS 기반 설정 및 OKLCH 색상
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Settings className="mb-2 h-8 w-8" />
              <CardTitle>shadcn/ui</CardTitle>
              <CardDescription>
                재사용 가능한 UI 컴포넌트
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* 액션 버튼 */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button>시작하기</Button>
          <Button variant="outline">문서 보기</Button>
          <Button variant="ghost">GitHub</Button>
        </div>
      </div>
    </main>
  )
}
