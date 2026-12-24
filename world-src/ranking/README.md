# 스쿠터 배달 대회 랭킹 서버

Cloudflare Worker + D1(SQLite). 월드의 `src/race.ts`를 함께 써서, 보낸 숫자가 아니라 **달린 길**을 검사합니다.

| 막는 것 | 방법 |
| --- | --- |
| 숫자만 고친 기록 | 0.2초마다 남긴 위치로 속도·벽·물·절벽·출발·도착을 확인 |
| 느리게 돌린 기록 | 서명한 출발표의 시각과 도착 시각 비교 (여유 4초) |
| 같은 기록 다시 올리기 | 출발표 하나는 한 번만 도착하고, 한 번만 이름을 올림 |
| 동시에 올리기 | 한 사람 한 줄. 더 빠를 때만 바꾸는 `INSERT … ON CONFLICT … WHERE`를 한 트랜잭션으로 처리 |
| 마구 보내기 | 주소 하나에 1분 60번쯤(Cloudflare가 어림으로 셈), 요청 10KB까지 |

자동으로 운전하는 프로그램까지 막지는 못합니다. 상품을 걸지 않습니다.

## 저장하는 것

별명, 기록, 달린 길, PC/휴대폰, 시각, 브라우저가 만든 임의 번호의 SHA-256. 방문자 주소(IP)는 저장하지 않고 횟수 제한에만 잠깐 씁니다. 이름을 올리지 않은 기록은 하루가 지나면 다음 기록이 들어올 때 지웁니다. 주간 순위는 8주 동안 둡니다.

## 내 PC에서

```sh
# ranking/.dev.vars 에 TICKET_KEY=아무 글자, ORIGIN=http://127.0.0.1:4173 (저장소에 올리지 않음)
npx wrangler d1 execute world-ranking --local --config ranking/wrangler.jsonc --file ranking/schema.sql
npx wrangler dev --local --port 8787 --config ranking/wrangler.jsonc
VITE_RANKING_URL=http://127.0.0.1:8787 npm run dev -- --host 127.0.0.1 --port 4173
```

## 처음 올릴 때

```sh
npx wrangler d1 create world-ranking            # 나온 id를 wrangler.jsonc에 적기
npx wrangler d1 execute world-ranking --remote --config ranking/wrangler.jsonc --file ranking/schema.sql
npx wrangler secret put TICKET_KEY --config ranking/wrangler.jsonc
npx wrangler deploy --config ranking/wrangler.jsonc
```

서버를 먼저 올리고 월드를 그다음에 올립니다.

환경변수 `CLOUDFLARE_API_TOKEN`이 읽기 전용 토큰이면 빼고 실행합니다: `env -u CLOUDFLARE_API_TOKEN npx wrangler …`

## 실제 서버에서 잰 것 (2026-12-24)

12명이 동시에 도착할 때 길 검사를 포함한 CPU 시간은 최대 7ms입니다(무료 요금제 기준 10ms). 처음에는 18ms까지 나와서 DB를 한 번에 묶어 부르고, 벽 찾기를 줄이고, 서버가 켜질 때 검사를 미리 돌려 둡니다.

## 운영

```sql
-- 부적절한 이름 숨기기 (tag는 순위 응답에 들어 있음)
UPDATE entry SET kind = 'hidden' WHERE substr(player, 1, 8) = '…';
-- 만든 사람 기록으로 따로 보이기
UPDATE entry SET kind = 'maker' WHERE substr(player, 1, 8) = '…';
-- 날짜별 판 수, 다시 달린 판, 도전 링크로 온 판, 이름을 올린 판
SELECT * FROM tally ORDER BY day;
```
