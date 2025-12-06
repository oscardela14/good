# 운세 프로그램 ✨

현대적이고 아름다운 운세 프로그램입니다. 생년월일과 시간을 입력하면 상세한 운세를 확인할 수 있습니다.

## 설치 및 실행

```bash
npm install
npm run dev
```

## 기능

- 생년월일 및 시간 기반 정확한 운세 조회
- 사주팔자 계산 (연주, 월주, 일주, 시주)
- 오행 상생상극 분석
- 6가지 카테고리별 상세 운세 (사업운, 연애운, 건강운, 재물운, 인간관계, 학업운)
- 오늘의 운세, 주간 운세, 월간 운세, 연간 운세 제공
- 행운 정보 (시간, 색상, 숫자, 방향)
- 반응형 디자인

## 배포하기

### Vercel을 통한 배포 (가장 간단)

1. **Vercel CLI 사용:**
```bash
# Vercel CLI가 없다면 설치
npm install -g vercel

# 로그인 (처음 한 번만)
vercel login

# 배포
vercel --prod
```

2. **Vercel 웹사이트 사용:**
   - [vercel.com](https://vercel.com)에 가입/로그인
   - "New Project" 클릭
   - GitHub 저장소 연결 또는 폴더 드래그 앤 드롭
   - 자동으로 빌드 및 배포됨

### Netlify를 통한 배포

```bash
# Netlify CLI 설치
npm install -g netlify-cli

# 로그인
netlify login

# 배포
netlify deploy --prod
```

또는 [netlify.com](https://netlify.com)에서 GitHub 저장소를 연결하여 배포할 수 있습니다.

## 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 기술 스택

- React 18
- Vite
- CSS3

