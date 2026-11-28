# Vite React TypeScript 빈 앱

새 앱 폴더에 템플릿 전체를 복사한 뒤 그 폴더의 WSL 터미널에서 실행한다. Node 22.23.5와 npm 11.21.2를 기준으로 한다.

```bash
nvm use
npm ci
npm run check && npm run build
npm run dev
```

브라우저에는 빈 화면이 열린다. 첫 화면은 `src/App.tsx`, 화면 테스트는 `src/App.test.tsx`, 탭 제목은 `index.html`에서 바꾼다.

복사본의 패키지 이름을 바꾸려면 그 폴더에서 아래 두 명령을 실행한다. 두 번째 명령이 잠금 파일에도 새 이름을 기록한다.

```bash
npm pkg set name=myapp
npm install --package-lock-only --ignore-scripts
```

패키지와 도구 설정은 이 폴더 안에서 관리한다. 자체 Git 저장소로 사용할 때는 `git init` 후 `npm ci`를 실행하면 커밋 훅이 설치된다.
