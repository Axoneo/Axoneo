# axoneo.dev

Axoneo 조직 소개 사이트. **Astro**(정적) + **Cloudflare**(axoneo.dev) 배포.

## 구조
- `src/pages/index.astro` — 단일 페이지 (zinu.kim과 같은 디자인 시스템)
- `cv/` — LaTeX 개요(one-pager) 소스. `pdflatex cv.tex` → `public/cv.pdf`로 복사
- `public/cv.pdf` — axoneo.dev/cv.pdf 로 서빙

## 개발
```bash
npm install
npm run dev      # 로컬 개발 서버
npm run build    # dist/ 생성
```

공개된 정보만 싣습니다 (비공개 리포 내용 제외).
