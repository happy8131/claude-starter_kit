# CLAUDE.md

이 파일은 Claude Code(claude.ai/code)가 이 저장소의 코드로 작업할 때 참고하는 지침을 제공합니다.

## 개발 명령어

### 개발 서버 실행
```bash
npm run dev
```
Next.js 개발 서버를 HMR과 함께 http://localhost:3000에서 시작합니다.

### 프로덕션 빌드
```bash
npm run build
```
최적화된 프로덕션 빌드를 생성합니다.

### 프로덕션 빌드 로컬 실행
```bash
npm start
```
프로덕션 빌드를 로컬에서 실행합니다.

### 린팅
```bash
npm run lint
```
Next.js 설정으로 ESLint를 실행합니다.

### TypeScript 타입 체크
```bash
npx tsc --noEmit
```
파일을 생성하지 않고 전체 프로젝트의 타입을 검사합니다.

### shadcn/ui 컴포넌트 추가
```bash
npx shadcn@latest add [component-name]
```
예시: `npx shadcn@latest add button dialog input`

## 프로젝트 아키텍처

### 기술 스택
- **Next.js 15**: 기본값으로 Server Components를 사용하는 App Router
- **React 19**: 최신 React와 개선된 패턴
- **TypeScript**: 타입 안전성을 위해 엄격 모드 활성화
- **Tailwind CSS v4**: CSS 기반 설정 (`tailwind.config.js` 불필요)
- **shadcn/ui**: CSS 변수 기반 테마의 "New York" 스타일
- **next-themes**: 다크/라이트 모드 관리
- **lucide-react**: 아이콘 라이브러리
- **clsx + tailwind-merge**: Tailwind 클래스 병합 유틸리티 (`cn()`)

### 디렉토리 구조

```
app/                       # Next.js App Router (기본값: Server Components)
├── layout.tsx            # Navbar, Footer, Providers를 포함하는 루트 레이아웃
├── page.tsx              # 홈페이지
├── globals.css           # Tailwind CSS v4 imports 및 테마 설정
└── providers.tsx         # ThemeProvider용 Client 컴포넌트

components/
├── ui/                   # shadcn/ui 컴포넌트 (자동 생성, 수정 시 주의)
├── layout/               # 헤더, 푸터, 네비게이션 컴포넌트
└── [features]/           # 기능별 컴포넌트

lib/
├── utils.ts              # Tailwind 클래스 병합 유틸리티 cn()
├── constants.ts          # 앱 상수 및 설정
└── types/                # TypeScript 타입 정의

hooks/                     # 커스텀 React 훅

public/                    # 정적 파일 (이미지, 폰트 등)
```

### 핵심 아키텍처 패턴

1. **Server Components 우선**: `"use client"`로 표시되지 않으면 모든 컴포넌트는 기본값으로 Server Component
2. **테마 시스템**: `next-themes`를 CSS 클래스와 함께 사용하여 다크/라이트 모드 구현
3. **Tailwind v4 CSS 변수**: `app/globals.css`에서 OKLCH 색상 공간을 사용하여 테마 색상 정의
4. **shadcn/ui 통합**: New York 스타일과 CSS 변수 테마로 사전 설정
5. **경로 별칭**: `@/`가 프로젝트 루트로 확인되어 깔끔한 임포트 가능

### CSS 및 테마

프로젝트는 **Tailwind CSS v4**를 제로 설정으로 사용합니다:
- `app/globals.css`의 `@import "tailwindcss"`로 모든 기능 활성화
- `@theme inline` 지시문을 통해 CSS 변수 매핑
- 우수한 색상 렌더링을 위해 OKLCH 색상 공간 사용
- 콘텐츠 자동 감지 (content 배열 불필요)

커스텀 색상 추가 예시:
```css
/* app/globals.css에서 */
:root {
  --color-custom: oklab(0.5 0.1 -0.1);
}

@theme inline {
  --color-custom: var(--color-custom);
}
```

그 후 `bg-custom`, `text-custom` 등으로 사용합니다.

### 네이밍 컨벤션
- **컴포넌트**: PascalCase (예: `HomePage`, `UserCard`)
- **파일/폴더**: kebab-case (예: `user-profile.tsx`)
- **변수/함수**: camelCase (예: `getUserData`, `isLoading`)
- **상수**: UPPER_SNAKE_CASE (예: `MAX_FILE_SIZE`)

## 일반적인 개발 작업

### 새 페이지 생성
1. `app/` 아래에 폴더 생성 (예: `app/dashboard`)
2. default export가 있는 `page.tsx` 추가
3. 필요 시 세그먼트별 레이아웃을 위해 `layout.tsx` 추가

### 새 컴포넌트 생성
1. Server 또는 Client 컴포넌트 여부 판단 (기본값: Server)
2. 상호작용이 필요한 경우 최상단에 `"use client"` 추가
3. 적절한 하위 폴더 구조와 함께 `components/`에 배치
4. 컴포넌트 파일에서 export, `@/components/...`로 import

### shadcn/ui 컴포넌트 추가
프로젝트에 사전 설치된 컴포넌트: button, card, input, label, navigation-menu, separator, sheet

추가 컴포넌트 설치:
```bash
npx shadcn@latest add dialog tabs select
```

컴포넌트는 `components/ui/`에 설치되며 설치 후 커스터마이징 가능합니다.

### cn() 유틸리티 사용
조건부로 Tailwind 클래스를 병합하려면:
```tsx
import { cn } from "@/lib/utils"

const buttonClass = cn(
  "px-4 py-2 rounded",
  disabled && "opacity-50 cursor-not-allowed"
)
```

## 설정 파일

- **`next.config.ts`**: Next.js 설정
- **`tsconfig.json`**: 경로 별칭 (`@/*`)과 엄격 모드가 있는 TypeScript 설정
- **`components.json`**: shadcn/ui 설정 (스타일, 별칭, Tailwind 경로)
- **`.mcp.json`**: shadcn/ui 자연어 통합용 MCP 서버 설정
- **`.editorconfig`**: 2칸 들여쓰기로 설정
- **`postcss.config.mjs`**: Tailwind용 PostCSS 설정

## 중요 사항

1. **Tailwind 수동 설정 불필요**: Tailwind CSS v4는 `@import "tailwindcss"`로 제로 설정 지원
2. **기본값: Server Components**: `"use client"` 지시문을 최소화하고 상호작용이 필요한 경우에만 사용
3. **타입 안전성**: 항상 TypeScript 엄격 모드 유지, `any` 타입 회피
4. **shadcn/ui 컴포넌트 수정**: 컴포넌트 추가 후 수정은 안전하나, `add` 명령을 다시 실행하면 커스터마이징이 덮어씌워짐
5. **테마 변수**: 모든 색상 테마는 다크/라이트 모드 지원을 위해 `app/globals.css`의 CSS 변수 사용

## 디버깅 팁

- **Tailwind 클래스가 적용되지 않음**: `globals.css`에 `@import "tailwindcss"`가 있는지 확인하고 클래스명 정확성 확인
- **컴포넌트가 렌더링되지 않음**: Server Component 제약 확인 (폼 상태, 이벤트 핸들러는 `"use client"` 필요)
- **Import 오류**: `tsconfig.json`과 `components.json`의 경로 별칭이 일치하는지 확인
- **타입 오류**: `npx tsc --noEmit`을 실행하여 모든 TypeScript 이슈 확인
- **테마가 전환되지 않음**: 레이아웃에 `next-themes` ThemeProvider가 있는지, `<html>`과 `<body>`에 `suppressHydrationWarning`이 설정되어 있는지 확인

## 환경 설정

- **Node.js**: 20.9 이상 필수
- **패키지 매니저**: npm, yarn, 또는 pnpm (예시에서는 npm 사용)
- **에디터 들여쓰기**: 2칸 들여쓰기로 에디터 설정 (`.editorconfig` 제공)

## 성능 고려사항

- **Server Components**: 모든 컴포넌트의 기본값이며 클라이언트 번들에 포함되지 않음
- **이미지 최적화**: 자동 최적화를 위해 Next.js `<Image>` 컴포넌트 사용
- **코드 분할**: Next.js App Router를 통한 자동 분할
- **CSS**: Tailwind CSS v4는 트리 셰이킹 제공하여 프로덕션에서 사용되지 않은 스타일 제거
