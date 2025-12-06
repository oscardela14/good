# 배포 가이드

## Vercel을 통한 배포 (추천)

### 방법 1: Vercel CLI 사용

1. Vercel CLI 설치:
```bash
npm install -g vercel
```

2. 로그인:
```bash
vercel login
```

3. 배포:
```bash
vercel
```

4. 프로덕션 배포:
```bash
vercel --prod
```

### 방법 2: Vercel 웹사이트 사용

1. [Vercel](https://vercel.com)에 가입/로그인
2. "New Project" 클릭
3. GitHub 저장소 연결 (또는 직접 업로드)
4. 자동으로 빌드 및 배포됨

## Netlify를 통한 배포

### 방법 1: Netlify CLI 사용

1. Netlify CLI 설치:
```bash
npm install -g netlify-cli
```

2. 로그인:
```bash
netlify login
```

3. 배포:
```bash
netlify deploy
```

4. 프로덕션 배포:
```bash
netlify deploy --prod
```

### 방법 2: Netlify 웹사이트 사용

1. [Netlify](https://netlify.com)에 가입/로그인
2. "Add new site" → "Import an existing project"
3. GitHub 저장소 연결
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy 클릭

## GitHub Pages 배포

1. `vite.config.js`에 base 경로 추가 필요
2. GitHub Actions를 통한 자동 배포 설정 가능

## 로컬 빌드 테스트

배포 전에 로컬에서 빌드 테스트:

```bash
npm run build
npm run preview
```

