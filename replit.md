# 강남 달토 (gangnamdaltos.com)

## Overview
강남 달토 달리는토끼 런닝레빗 - 강남 가라오케 웹사이트. GitHub 저장소(tlsvmfh11-cyber/gangnamdaltos.com)에서 정적 HTML을 React 프로젝트로 변환.

## Architecture
- **Frontend**: React + Vite + TailwindCSS
- **Backend**: Express.js (minimal, serving static content)
- **Styling**: TailwindCSS with custom gold color palette, Black Han Sans + Noto Sans KR fonts
- **Deployment**: Vercel (via GitHub) with vercel.json SPA rewrites

## Key Files
- `client/src/pages/Home.tsx` - 메인 페이지 (모든 섹션 포함)
- `client/src/App.tsx` - 라우터 설정
- `client/index.html` - SEO 메타태그, JSON-LD 구조화 데이터, noscript 폴백
- `client/public/img/` - 이미지 및 비디오 파일
- `client/public/robots.txt` - SEO robots.txt
- `client/public/sitemap.xml` - SEO 이미지 사이트맵
- `vercel.json` - Vercel 배포 설정 (SPA 리라이트, 캐싱, 보안 헤더)

## Sections
1. Hero - 비디오 배경 히어로
2. sec1 - 소개
3. sec2 - 시스템 (패턴 배경 이미지)
4. sec3 - 가격표
5. sec4 - 서비스 카드
6. sec5 - 후기
7. sec-faq - FAQ (자주 묻는 질문 8개, 아코디언 UI)
8. sec6 - 예약 및 연락처

## SEO 구현 (2026-02-18)
- **메타태그**: title, description, keywords, canonical, robots, OG, Twitter Card, geo
- **JSON-LD 구조화 데이터**: LocalBusiness, FAQPage, WebSite, BreadcrumbList
- **시맨틱 HTML**: aria-labelledby, role, proper heading hierarchy (h1>h2>h3)
- **이미지 최적화**: keyword alt texts, lazy loading, width/height 속성
- **키워드 전략**: 강남 달토, 달토, 달리는토끼 (strong 태그로 강조)
- **noscript 폴백**: JS 비활성화 시에도 핵심 콘텐츠 제공

## Contact Info
- 전화: 010-2303-3778
- 텔레그램: @hscompanyshs
- 카카오톡: tlsgustlra

## Recent Changes
- 2026-02-18: GitHub 저장소에서 코드 가져와 React 프로젝트로 변환
- 2026-02-18: 2026 구글 SEO 최적화 적용 (메타태그, JSON-LD, FAQ 섹션, 시맨틱 HTML, sitemap/robots 개선, Vercel 배포 설정)
