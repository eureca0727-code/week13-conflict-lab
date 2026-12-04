# Week13 Conflict Lab

p5.js로 Git 충돌(conflict)을 만들어 보고 해결하는 실습 레포.

## 실행

`index.html`을 브라우저로 열기 (또는 VS Code Live Server)

## 실습 순서

1. A, B 모두 이 레포를 clone
2. `sketch.js`의 `draw()` 안 `background(220)`을 각자 수정
   - A: `background(255, 200, 200)`
   - B: `background(200, 200, 255)`
3. 둘 다 commit
4. A가 먼저 push
5. B가 pull → 충돌 발생
6. B가 VS Code에서 `<<<<<<<` / `=======` / `>>>>>>>` 부분을 정리 → commit(merge 완료) → push
7. A가 pull 해서 결과 확인
