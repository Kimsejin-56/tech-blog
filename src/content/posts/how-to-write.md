---
title: '예시 글: 이 블로그에 글 쓰는 법'
description: '새 글을 추가하는 순서와 제목, 코드, 표가 어떻게 보이는지 정리한 예시입니다. 첫 글을 올릴 때 지우면 됩니다.'
pubDate: 2026-12-16
category: devlog
tags: ['블로그', 'Astro']
---

## 새 글 추가하기

`src/content/posts/` 폴더에 마크다운 파일을 만들면 글이 하나 생깁니다. 파일 이름이 그대로 주소가 되니 영문 소문자와 하이픈으로 짓습니다. 예를 들어 `spring-transaction.md`의 주소는 `/posts/spring-transaction/`입니다.

파일 맨 위에는 글 정보를 적습니다.

```yaml
---
title: '글 제목'
description: '목록과 검색 결과에 보이는 한두 문장 설명'
pubDate: 2026-12-16
category: troubleshooting
tags: ['Spring', 'JPA']
draft: true
---
```

| 항목 | 필수 | 설명 |
| --- | --- | --- |
| `title` | 예 | 글 제목 |
| `description` | 예 | 목록, 검색 결과, 링크 미리보기에 쓰임 |
| `pubDate` | 예 | 작성일. 최신 글이 위로 정렬됨 |
| `category` | 예 | `devlog`, `troubleshooting`, `concept` 중 하나 |
| `tags` | 아니요 | 여러 개 가능 |
| `updatedDate` | 아니요 | 글을 고친 날짜 |
| `draft` | 아니요 | `true`면 배포되지 않음 |

필수 항목이 빠지거나 카테고리 이름이 틀리면 빌드가 실패하고, 기존 사이트는 그대로 유지됩니다.

## 본문 쓰기

### 코드

언어 이름을 붙이면 색이 입혀집니다.

```java
@Transactional(readOnly = true)
public PostResponse find(Long id) {
    return postRepository.findById(id)
            .map(PostResponse::from)
            .orElseThrow(() -> new PostNotFoundException(id));
}
```

### 인용과 목록

> 인용은 줄 앞에 `>`를 붙입니다.

- 순서 없는 목록은 `-`
- 순서 있는 목록은 `1.`

## 공개하기

1. `draft: true`를 지우거나 `false`로 바꿉니다.
2. 커밋하고 push합니다.
3. 배포 서비스가 빌드를 마치면 사이트에 올라갑니다.
