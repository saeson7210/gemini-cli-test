# 오늘의 작업 내역 (To-Do List 개발)

이 문서는 Gemini Code Assist 세션을 통해 To-Do List 웹사이트를 개발하며 변경된 내역을 순서대로 정리한 것입니다.

---

### 1. 최초 파일 생성 (v1.0)
기본적인 HTML, CSS, JavaScript 구조를 생성하여 To-Do 리스트의 핵심 기능(추가, 삭제, 완료)을 구현했습니다.

- **`index.html` (v1.0)**
  ```html
  <!DOCTYPE html>
  <html lang="ko">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>To-do 리스트</title>
      <link rel="stylesheet" href="style.css">
  </head>
  <body>
      <div class="container">
          <h1>To-Do List</h1>
          <div class="input-container">
              <input type="text" id="task-input" placeholder="새로운 할 일을 입력하세요...">
              <button id="add-task-btn">추가</button>
          </div>
          <ul id="task-list"></ul>
      </div>
      <script src="script.js"></script>
  </body>
  </html>
  ```

- **`style.css` (v1.0)**
  ```css
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap');

  body {
      font-family: 'Noto Sans KR', sans-serif;
      background-color: #f4f7f6;
      margin: 0;
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
  }
  /* ... (초기 스타일) ... */
  ```

- **`script.js` (v1.0)**
  ```javascript
  document.addEventListener('DOMContentLoaded', () => {
      const taskInput = document.getElementById('task-input');
      const addTaskBtn = document.getElementById('add-task-btn');
      const taskList = document.getElementById('task-list');

      const addTask = () => {
          // ... (초기 DOM 조작 로직) ...
      };

      addTaskBtn.addEventListener('click', addTask);
      taskInput.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') {
              addTask();
          }
      });
  });
  ```

---

### 2. 1차 개선: 다크 모드 및 주석 추가 (v1.1)
- `style.css`를 세련된 다크 모드 테마로 변경했습니다.
- `script.js`에 각 기능에 대한 상세한 한글 주석을 추가하여 가독성을 높였습니다.

- **`style.css` (v1.1 - Dark Mode)**
  ```css
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap');

  body {
      font-family: 'Noto Sans KR', sans-serif;
      background-color: #1a1a2e; /* 어두운 남색 배경 */
      color: #e0e0e0; /* 밝은 회색 텍스트 */
      /* ... (다크 모드 스타일) ... */
  }
  ```

- **`script.js` (v1.1 - 주석 추가)**
  ```javascript
  // DOMContentLoaded 이벤트는 HTML 문서가 완전히 로드되고 파싱되었을 때 발생합니다.
  document.addEventListener('DOMContentLoaded', () => {
      // 필요한 DOM 요소를 변수에 할당합니다.
      const taskInput = document.getElementById('task-input'); // 할 일 입력 필드
      
      /**
       * 새로운 할 일을 목록에 추가하는 함수
       */
      const addTask = () => {
          // ... (주석이 추가된 DOM 조작 로직) ...
      };
  });
  ```

---

### 3. 2차 개선: 아키텍처 변경 및 데이터 영속성 확보 (v2.0)
- **아키텍처 변경**: 단순 DOM 조작에서 **상태 기반(State-Driven) 아키텍처**로 전환했습니다.
- **데이터 영속성**: `localStorage`를 도입하여 브라우저를 새로고침해도 데이터가 유지되도록 구현했습니다.
- **UI/UX 개선**: 시맨틱 태그 도입, 반응형 디자인 강화, CSS 변수 시스템을 적용하여 유지보수성을 높였습니다.

- **`index.html` (v2.0 - 최종본)**
  ```html
  <!DOCTYPE html>
  <html lang="ko">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Modern To-Do List</title>
      <link rel="stylesheet" href="style.css">
  </head>
  <body>
      <div class="app-wrapper">
          <header class="app-header">
              <h1>Daily Tasks</h1>
              <p id="status-text">오늘의 할 일을 관리해보세요.</p>
          </header>
          <main class="todo-container">
              <!-- ... (개선된 구조) ... -->
          </main>
      </div>
      <script src="script.js"></script>
  </body>
  </html>
  ```

- **`style.css` (v2.0 - 최종본)**
  ```css
  :root {
      /* Color Palette - Dark Modern */
      --bg-primary: #121212;
      --bg-secondary: #1e1e1e;
      --accent-color: #bb86fc;
      /* ... (CSS 변수 시스템) ... */
  }

  body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      /* ... (최종 디자인) ... */
  }
  ```

- **`script.js` (v2.0)**
  ```javascript
  document.addEventListener('DOMContentLoaded', () => {
      const STORAGE_KEY = 'todo_list_data';
      
      // 상태: 로컬 스토리지에서 데이터를 불러오거나 빈 배열로 시작
      let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

      const saveAndRender = () => {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
          render();
      };
      
      const render = () => {
          // 상태(todos 배열)를 기반으로 UI를 그리는 로직
      };

      // ... (상태 기반의 CRUD 함수들) ...
  });
  ```

---

### 4. 3차 개선: 코드 안정성 강화 (v2.1 - 최종본)
- 자기 비판(Self-Critique)을 통해 코드의 잠재적 위험 요소를 분석하고 안정성을 강화했습니다.
- **ID 생성 강화**: `Date.now()` 대신 `Math.random()`을 결합한 `generateId` 함수를 도입하여 ID의 고유성을 보장했습니다.
- **안전한 스토리지 접근**: `localStorage` 사용 로직을 `try-catch`로 감싸, 브라우저 설정에 따른 스크립트 오류를 방지했습니다.
- **XSS 방어**: 사용자 입력값을 `textContent`로 처리하여 크로스 사이트 스크립팅 공격을 방어하는 `escapeHtml` 유틸리티 함수를 추가했습니다.

- **`script.js` (v2.1 - 최종본)**
  ```javascript
  /**
   * TodoList Application Script (Refined)
   * Architecture: State-Driven UI
   * Features: CRUD, Safe LocalStorage Persistence, XSS Protection
   */

  document.addEventListener('DOMContentLoaded', () => {
      // ... (상수 및 셀렉터) ...

      /**
       * 안전한 고유 ID 생성 (Timestamp + Random)
       */
      const generateId = () => {
          return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
      };

      /**
       * 로컬 스토리지 안전한 저장 (예외 처리 포함)
       */
      const saveToStorage = (data) => {
          try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
          } catch (e) {
              console.error('LocalStorage 저장 실패:', e);
          }
      };

      /**
       * 로컬 스토리지 안전한 불러오기
       */
      const loadFromStorage = () => {
          try {
              const data = localStorage.getItem(STORAGE_KEY);
              return data ? JSON.parse(data) : [];
          } catch (e) {
              console.error('LocalStorage 데이터 로드 실패:', e);
              return [];
          }
      };

      let todos = loadFromStorage();

      // ... (최종 로직) ...
  });
  ```
