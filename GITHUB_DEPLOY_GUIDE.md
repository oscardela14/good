# GitHub + Vercel 배포 가이드 📚

이 가이드는 GitHub 저장소를 Vercel에 연결하여 자동으로 배포하는 방법을 단계별로 설명합니다.

## 📋 전체 프로세스

1. Git 저장소 초기화 및 GitHub에 푸시
2. Vercel 계정 생성/로그인
3. GitHub 저장소 연결
4. 자동 배포 설정
5. 배포 완료 및 URL 확인

---

## 1단계: Git 저장소 초기화 및 GitHub에 푸시

### 1-1. Git 저장소 초기화

터미널에서 프로젝트 폴더로 이동한 후:

```bash
# Git 저장소 초기화
git init

# 모든 파일 추가
git add .

# 첫 커밋
git commit -m "Initial commit: 운세 프로그램"
```

### 1-2. GitHub에 새 저장소 생성

1. [GitHub.com](https://github.com)에 로그인
2. 우측 상단의 **"+"** 버튼 클릭 → **"New repository"** 선택
3. 저장소 정보 입력:
   - **Repository name**: `fortune-app` (원하는 이름)
   - **Description**: "운세 프로그램" (선택사항)
   - **Public** 또는 **Private** 선택
   - ⚠️ **"Initialize this repository with a README"** 체크 해제 (이미 README가 있으므로)
4. **"Create repository"** 클릭

### 1-3. GitHub 저장소에 코드 푸시

GitHub에서 생성된 저장소 페이지에 표시된 명령어를 사용하거나:

```bash
# GitHub 저장소 URL을 원격 저장소로 추가
# 아래 YOUR_USERNAME을 본인의 GitHub 사용자명으로 변경하세요
git remote add origin https://github.com/YOUR_USERNAME/fortune-app.git

# 브랜치 이름을 main으로 설정 (또는 master)
git branch -M main

# GitHub에 푸시
git push -u origin main
```

**예시:**
```bash
git remote add origin https://github.com/oscardela14/fortune-app.git
git branch -M main
git push -u origin main
```

---

## 2단계: Vercel 계정 생성/로그인

1. [vercel.com](https://vercel.com) 접속
2. 우측 상단의 **"Sign Up"** 또는 **"Log In"** 클릭
3. **"Continue with GitHub"** 클릭 (GitHub 계정으로 로그인 권장)
4. GitHub 인증 완료

---

## 3단계: GitHub 저장소를 Vercel에 연결

### 3-1. 새 프로젝트 생성

1. Vercel 대시보드에서 **"Add New..."** 버튼 클릭
2. **"Project"** 선택

### 3-2. GitHub 저장소 선택

1. **"Import Git Repository"** 섹션에서
2. GitHub 저장소 목록에서 방금 만든 `fortune-app` 저장소 찾기
3. 저장소 옆의 **"Import"** 버튼 클릭

**만약 저장소가 보이지 않으면:**
- **"Adjust GitHub App Permissions"** 클릭
- 저장소 접근 권한 허용
- 다시 저장소 목록 확인

---

## 4단계: 프로젝트 설정

### 4-1. 프로젝트 설정 화면

Vercel이 자동으로 프로젝트를 감지합니다:

- **Framework Preset**: Vite (자동 감지됨)
- **Root Directory**: `./` (기본값)
- **Build Command**: `npm run build` (자동 설정됨)
- **Output Directory**: `dist` (자동 설정됨)
- **Install Command**: `npm install` (자동 설정됨)

### 4-2. 환경 변수 설정 (필요한 경우)

이 프로젝트는 환경 변수가 필요 없지만, 필요시 여기서 추가할 수 있습니다.

### 4-3. 배포 시작

화면 하단의 **"Deploy"** 버튼 클릭

---

## 5단계: 배포 진행 및 완료

### 5-1. 빌드 진행

- Vercel이 자동으로 빌드를 시작합니다
- 빌드 로그를 실시간으로 확인할 수 있습니다
- 보통 1-2분 정도 소요됩니다

### 5-2. 배포 완료

빌드가 완료되면:

1. **"Congratulations!"** 메시지가 표시됩니다
2. 배포된 사이트의 **URL이 표시**됩니다
   - 예: `https://fortune-app-abc123.vercel.app`
3. **"Visit"** 버튼을 클릭하면 사이트를 바로 확인할 수 있습니다

---

## 6단계: 커스텀 도메인 설정 (선택사항)

### 6-1. 도메인 추가

1. 프로젝트 페이지에서 **"Settings"** 탭 클릭
2. 좌측 메뉴에서 **"Domains"** 선택
3. 원하는 도메인 입력
4. DNS 설정 안내에 따라 도메인 연결

### 6-2. 기본 도메인 변경

- Vercel이 자동으로 생성한 도메인을 사용하거나
- 원하는 서브도메인으로 변경 가능

---

## 🔄 자동 배포 설정 (이미 활성화됨)

### 자동 배포가 작동하는 방식:

1. **GitHub에 코드 푸시** → 자동으로 Vercel이 감지
2. **자동 빌드 시작** → `npm run build` 실행
3. **자동 배포** → 빌드 완료 후 자동으로 새 버전 배포

### 배포 환경:

- **Production**: `main` 또는 `master` 브랜치에 푸시 시
- **Preview**: 다른 브랜치에 푸시 시 (예: `develop`, `feature/xxx`)

---

## 📝 이후 업데이트 방법

코드를 수정하고 업데이트하려면:

```bash
# 코드 수정 후
git add .
git commit -m "운세 기능 개선"
git push origin main
```

→ 자동으로 Vercel이 새 버전을 배포합니다! 🚀

---

## 🛠️ 문제 해결

### 저장소가 보이지 않을 때

1. Vercel → Settings → Git
2. GitHub App 권한 확인
3. 저장소 접근 권한 재설정

### 빌드 실패 시

1. 프로젝트 → Deployments 탭
2. 실패한 배포 클릭
3. 빌드 로그 확인
4. 오류 메시지에 따라 수정

### 환경 변수 필요 시

1. 프로젝트 → Settings → Environment Variables
2. 변수 추가
3. 재배포

---

## ✅ 체크리스트

배포 전 확인사항:

- [ ] `package.json`에 `build` 스크립트가 있는가?
- [ ] `vercel.json` 파일이 있는가? (있으면 좋음)
- [ ] `.gitignore`에 `node_modules`와 `dist`가 포함되어 있는가?
- [ ] 모든 파일이 GitHub에 푸시되었는가?
- [ ] Vercel에서 저장소를 찾을 수 있는가?

---

## 🎉 완료!

이제 운세 프로그램이 인터넷에서 접근 가능한 URL로 배포되었습니다!

배포된 URL을 친구들과 공유하거나, 포트폴리오에 추가할 수 있습니다.

