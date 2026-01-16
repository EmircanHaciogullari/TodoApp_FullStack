document.addEventListener('DOMContentLoaded', () => {
    // API'mizin portu ve adresi
    const API_URL = 'http://localhost:5105/api/todoitems'; 
    const todoList = document.getElementById('todo-list');
    const newTodoInput = document.getElementById('new-todo-input');
    const dueDateInput = document.getElementById('due-date-input');
    const addTodoBtn = document.getElementById('add-todo-btn');

    // --- 1. GÖREVLERİ ÇEKME VE LİSTELEME (READ/GET) ---
    async function fetchAndRenderTodos() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                // API çalışmıyorsa konsola hata bas
                throw new Error(`API'dan görevler alınamadı. Status: ${response.status}`);
            }
            const todos = await response.json();
            
            todoList.innerHTML = ''; // Listeyi temizle
            
            todos.forEach(todo => {
                const li = createTodoElement(todo);
                todoList.appendChild(li);
            });
        } catch (error) {
            console.error('Görevleri çekerken/API ile iletişimde hata:', error);
            // Kullanıcıya da bir mesaj gösterebiliriz
            if (todoList.childElementCount === 0) {
                 todoList.innerHTML = '<li>Görevler yüklenemedi. API çalışıyor mu? (F12 Konsolunu kontrol edin)</li>';
            }
        }
    }

    // Tek bir görev LI elementini oluşturan ana fonksiyon
    function createTodoElement(todo) {
    const li = document.createElement('li');
    li.dataset.id = todo.id;
    li.classList.toggle('completed', todo.isCompleted);

    const todoContent = document.createElement('div');
    todoContent.classList.add('todo-content');
    todoContent.addEventListener('click', () => updateTodoStatus(todo));

    const checkDiv = document.createElement('div');
    checkDiv.classList.add('todo-check');
    
    const textSpan = document.createElement('span');
    textSpan.classList.add('todo-text');
    textSpan.textContent = todo.title;

    // --- TARİH ALANI (BAŞLIKLI YENİ YAPI) ---
    const dateContainer = document.createElement('div');
    dateContainer.classList.add('todo-date-info');

    // Başlangıç Tarihi Grubu
    const createdGroup = document.createElement('div');
    createdGroup.classList.add('date-group');
    
    const cDate = new Date(todo.createdDate);
    const createdDateText = isNaN(cDate) ? new Date().toLocaleDateString('tr-TR') : cDate.toLocaleDateString('tr-TR');

    createdGroup.innerHTML = `
        <span class="date-label">Başlangıç Tarihi</span>
        <span class="created-date">${createdDateText}</span>
    `;
    dateContainer.appendChild(createdGroup);

    // Bitiş Tarihi Grubu (Sabit)
    const dueGroup = document.createElement('div');
    dueGroup.classList.add('date-group');
    
    let dueDateContent;
    if (todo.dueDate) {
        const dDate = new Date(todo.dueDate);
        if (!isNaN(dDate)) {
            // Tarih varsa mavi kutucuk içinde göster
            dueDateContent = `<span class="due-date">${dDate.toLocaleDateString('tr-TR')}</span>`;
        } else {
            dueDateContent = `<span class="no-date">Belirtilmedi</span>`;
        }
    } else {
        dueDateContent = `<span class="no-date">Belirtilmedi</span>`;
    }

    dueGroup.innerHTML = `
        <span class="date-label">Bitiş Tarihi</span>
        ${dueDateContent}
    `;
    dateContainer.appendChild(dueGroup);

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.textContent = '✖';
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteTodoItem(todo.id); 
    });

    todoContent.appendChild(checkDiv);
    todoContent.appendChild(textSpan);
    todoContent.appendChild(dateContainer);
    
    li.appendChild(todoContent);
    li.appendChild(deleteBtn);
    return li;
}

    // --- 2. YENİ GÖREV EKLEME (CREATE/POST) ---
    addTodoBtn.addEventListener('click', async () => {
        const title = newTodoInput.value.trim();
        const dueDate = dueDateInput.value;
        if (title === '') return;

        const newTodo = {
            title: title,
            isCompleted: false,
            createdDate: new Date().toISOString(),
            dueDate: dueDate ? new Date(dueDate).toISOString() : null
        };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newTodo)
            });

            if (response.ok) {
                newTodoInput.value = ''; 
                dueDateInput.value = '';
                fetchAndRenderTodos();    
            } else {
                console.error('Görev eklenirken API hatası: ', response.status);
            }
        } catch (error) {
            console.error('API ile iletişim hatası (POST):', error);
        }
    });

    // --- 3. GÖREV DURUMUNU GÜNCELLEME (UPDATE/PUT) ---
    async function updateTodoStatus(todo) {
        const todoToUpdate = {
            ...todo,
            id: todo.id,
            title: todo.title,
            isCompleted: !todo.isCompleted // Durumu tersine çevir
        };

        try {
            const response = await fetch(`${API_URL}/${todo.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(todoToUpdate)
            });

            if (response.ok) {
                fetchAndRenderTodos(); 
            } else {
                console.error('Durum güncellenirken API hatası: ', response.status);
            }
        } catch (error) {
            console.error('API ile iletişim hatası (PUT):', error);
        }
    }

    // --- 4. GÖREV SİLME (DELETE) ---
    async function deleteTodoItem(id) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchAndRenderTodos(); 
            } else {
                console.error('Görev silinirken API hatası: ', response.status);
            }
        } catch (error) {
            console.error('API ile iletişim hatası (DELETE):', error);
        }
    }

    // Uygulama başladığında görevleri yükle
    fetchAndRenderTodos();
});