/**
 * 공통 TypeScript 타입 정의
 */

/**
 * 사용자 타입
 */
export interface User {
  id: string
  name: string
  email: string
}

/**
 * API 응답 제네릭 타입
 */
export interface ApiResponse<T> {
  data: T
  error?: string
  success: boolean
}
