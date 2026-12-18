# 🌏 포트폴리오 월드

작은 측량 로봇이 되어 섬을 걸으며 프로젝트 5곳을 둘러보는 3D 월드입니다.

**[▶ 들어가기](https://duduri97.github.io/world/?from=github)**

- `WASD`·방향키로 걷기, `R`/`Shift` 달리기, `Space` 점프, 끌어서 시점, 땅을 눌러 이동
- 건물 앞에 서면 프로젝트 카드가 열리고, 다섯 곳을 다 보면 완료돼요
- 휴대폰은 왼쪽 원(조이스틱)과 달리기·점프 버튼

```bash
npm ci
npm run dev     # http://localhost:5173
npm test        # Vitest: 섬 생성·이동·충돌·길 찾기
npm run build   # ../world 로 빌드 (GitHub Pages가 그대로 서비스)
```

섬은 [2D·3D 지도 뷰어](https://github.com/duduri97/spatial-map-viewer)와 같은 시드의 가상 데이터이고, 건물·나무·로봇은 모두 코드로 만든 도형입니다. 이미지·모델 파일은 쓰지 않아요.

`Three.js` · `TypeScript` · `Vite`
