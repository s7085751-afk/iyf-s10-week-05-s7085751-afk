let todos = [];
        let filter = 'all';

        const input = document.getElementById('todo-input');
        const list = document.getElementById('todo-list');

        // Add task logic
        document.getElementById('add-btn').addEventListener('click', () => {
            if (input.value.trim()) {
                todos.push({ id: Date.now(), text: input.value, completed: false });
                input.value = '';
                render();
            }
        });

        // Filter logic
        function setFilter(type, el) {
            filter = type;
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            el.classList.add('active');
            render();
        }

        function toggleTodo(id) {
            todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
            render();
        }

        function deleteTodo(id) {
            todos = todos.filter(t => t.id !== id);
            render();
        }

        function clearCompleted() {
            todos = todos.filter(t => !t.completed);
            render();
        }

        function render() {
            list.innerHTML = '';
            let filtered = todos.filter(t => {
                if (filter === 'active') return !t.completed;
                if (filter === 'completed') return t.completed;
                return true;
            });

            filtered.forEach(todo => {
                const li = document.createElement('li');
                li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
                li.innerHTML = `
                    <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${todo.id})">
                    <span>${todo.text}</span>
                    <button class="delete-btn" onclick="deleteTodo(${todo.id})">×</button>
                `;
                list.appendChild(li);
            });

            // Update stats
            document.getElementById('total-count').innerText = todos.length;
            document.getElementById('active-count').innerText = todos.filter(t => !t.completed).length;
            document.getElementById('completed-count').innerText = todos.filter(t => t.completed).length;
        }