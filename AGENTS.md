# LENCIA_WEB 작업 규칙

1. 수정 완료 후 `npm run check`, `npm test`, `npm run build`를 실행한다.
2. 검사·테스트·빌드 오류를 해결한 후 커밋한다.
3. 별도의 확인 요청 없이 `main` 브랜치에 즉시 push한다.
4. push 후 GitHub Actions 자동 배포 성공 여부를 확인한다.
5. 배포가 실패하면 원인을 수정하고 검사부터 다시 실행한 뒤 재배포한다.
6. 기존 디자인과 기능을 유지하며, 요청 범위 밖의 변경은 하지 않는다.

## 배포 기준

- 원격 저장소: `https://github.com/jiyeonwon/LENCIA_WEB.git`
- 배포 브랜치: `main`
- 공개 URL: `https://jiyeonwon.github.io/LENCIA_WEB/`
