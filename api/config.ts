/**
 * API 설정
 * 추후 실제 API 엔드포인트로 교체할 수 있습니다.
 * 클라이언트에서는 상대 경로 사용, SSR 시 절대 URL 필요
 */
export const API_BASE_URL =
  typeof window !== 'undefined'
    ? '/api'
    : process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api';
