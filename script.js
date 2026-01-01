/**
 * TodoList Application Script (Refined)
 * Architecture: State-Driven UI
 * Features: CRUD, Safe LocalStorage Persistence, XSS Protection
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Constants & Selectors ---
    const STORAGE_KEY = 'todo_list_data';
    const DOM = {
        input: document.getElementById('todo-input'),
        addBtn: document.getElementById('add-btn'),
        list: document.getElementById('todo-list'),
        itemsLeft: document.getElementById('items-left'),
        clearCompletedBtn: document.getElementById('clear-completed'),
        statusText: document.getElementById('status-text')
    };

    // --- Utility Functions ---

    /**
     * 안전한 고유 ID 생성 (Timestamp + Random)
     */
    const generateId = () => {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    };

    /**
     * XSS 방지를 위한 HTML 이스케이프
     */
    const escapeHtml = (text) => {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    /**
     * 로컬 스토리지 안전한 저장 (예외 처리 포함)
     */
    const saveToStorage = (data) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.error('LocalStorage 저장 실패 (용량 부족 또는 접근 제한):', e);
            // 필요하다면 사용자에게 알림을 줄 수 있습니다.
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

    // --- State Management ---
    let todos = loadFromStorage();

    /**
     * 상태를 저장하고 UI를 다시 그립니다.
     */
    const saveAndRender = () => {
        saveToStorage(todos);
        render();
    };

    /**
     * 할 일 추가 (Create)
     */
    const addTodo = () => {
        const text = DOM.input.value.trim();
        
        // 빈 값 입력 방지
        if (!text) {
            alert('할 일을 입력해주세요!');
            DOM.input.focus();
            return;
        }

        const newTodo = {
            id: generateId(),
            text: text,
            completed: false
        };

        todos.unshift(newTodo); // 최신순 정렬
        saveAndRender();
        DOM.input.value = '';
        DOM.input.focus();
    };

    /**
     * 할 일 완료 토글 (Update)
     */
    const toggleTodo = (id) => {
        todos = todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        saveAndRender();
    };

    /**
     * 할 일 삭제 (Delete)
     */
    const deleteTodo = (id) => {
        todos = todos.filter(todo => todo.id !== id);
        saveAndRender();
    };

    /**
     * 완료된 항목 일괄 삭제
     */
    const clearCompleted = () => {
        const completedCount = todos.filter(t => t.completed).length;
        if (completedCount === 0) return;

        if (confirm(`${completedCount}개의 완료된 항목을 삭제하시겠습니까?`)) {
            todos = todos.filter(todo => !todo.completed);
            saveAndRender();
        }
    };

    // --- Rendering Logic ---

    const render = () => {
        DOM.list.innerHTML = '';

        if (todos.length === 0) {
            DOM.list.innerHTML = '<li style="text-align:center; padding:20px; color:#666;">등록된 할 일이 없습니다.</li>';
        }

        todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <div class="item-content" role="button" tabindex="0" aria-pressed="${todo.completed}">
                    <div class="checkbox-custom"></div>
                    <span class="todo-text">${escapeHtml(todo.text)}</span>
                </div>
                <button class="delete-btn" aria-label="삭제">×</button>
            `;

            // 이벤트 바인딩
            const contentDiv = li.querySelector('.item-content');
            const deleteBtn = li.querySelector('.delete-btn');

            const handleToggle = () => toggleTodo(todo.id);

            contentDiv.addEventListener('click', handleToggle);
            contentDiv.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleToggle();
                }
            });

            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteTodo(todo.id);
            });

            DOM.list.appendChild(li);
        });

        updateFooterInfo();
    };

    const updateFooterInfo = () => {
        const activeCount = todos.filter(t => !t.completed).length;
        DOM.itemsLeft.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;
        
        // 동적 상태 메시지
        if (todos.length === 0) {
            DOM.statusText.textContent = "할 일이 없습니다. 자유를 즐기세요!";
        } else if (activeCount === 0) {
            DOM.statusText.textContent = "모든 할 일을 완료했습니다! 🎉";
        } else {
            DOM.statusText.textContent = `오늘 할 일이 ${activeCount}개 남았습니다.`;
        }
    };

    // --- Event Listeners ---
    
    DOM.addBtn.addEventListener('click', addTodo);
    
    DOM.input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    DOM.clearCompletedBtn.addEventListener('click', clearCompleted);

    // 초기 실행
    render();
});