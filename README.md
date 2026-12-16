# 기술 블로그

Astro로 만든 정적 블로그입니다.

## 실행

```powershell
pnpm install
pnpm dev
```

`http://localhost:4321`에서 확인합니다. Node 버전은 `pnpm-workspace.yaml`에 고정되어 있어 pnpm이 자동으로 맞춥니다.

| 명령 | 하는 일 |
| --- | --- |
| `pnpm dev` | 개발 서버. 초안도 보임 |
| `pnpm check` | 타입과 글 양식 검사 |
| `pnpm build` | 배포용 파일을 `dist/`에 생성. 초안 제외 |
| `pnpm preview` | `dist/` 결과 확인 |

## 자주 고치는 파일

| 파일 | 내용 |
| --- | --- |
| `src/consts.ts` | 사이트 주소, 이름, 설명, GitHub 링크, 카테고리 |
| `src/content/posts/` | 글 |
| `src/pages/about.astro` | 소개 |
| `src/styles/global.css` | 색, 글꼴, 본문 모양 |

## 배포 (Cloudflare Workers)

GitHub 저장소를 Cloudflare에 연결하면 push할 때마다 자동으로 배포됩니다.

| 설정 | 값 |
| --- | --- |
| 프로젝트 이름 | `wrangler.jsonc`의 `name`과 같은 값 |
| Build command | `pnpm build` |
| Deploy command | `pnpm wrangler deploy` |

첫 배포 뒤 `src/consts.ts`의 `url`을 실제 주소로 바꿉니다. 사이트맵, RSS, 링크 미리보기가 이 값을 씁니다.
