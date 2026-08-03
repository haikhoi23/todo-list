// 1. TÌM VÀ KẾT NỐI VỚI HTML
// JS tìm các thẻ HTML thông qua ID (id="...") mà chúng ta đã đặt
const taskInput = document.getElementById('taskInput');
const startTimeInput = document.getElementById('startTimeInput');
const endTimeInput = document.getElementById('endTimeInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const progressText = document.getElementById('progressText');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function updateProgress() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    progressText.textContent = `Hoàn thành ${completedTasks} / ${totalTasks} công việc`;
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    updateProgress();
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if(task.completed) {
            li.classList.add('completed');
        }

        const infoDiv = document.createElement('div');
        infoDiv.className = 'task-info';

        const taskSpan = document.createElement('span');
        taskSpan.innerText = task.text;

        const timeSpan = document.createElement('span');
        timeSpan.className = 'task-time';

        const formatTime = (timeString) => {
            if (!timeString) return "Chưa hẹn giờ";
            const dateObj = new Date(timeString);
            return dateObj.toLocaleString('vi-VN', { hour: '2-digit', minute:'2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
        };

        const startStr = task.startTime ? `Từ: ${formatTime(task.startTime)}` : "";
        const endStr = task.endTime ? `Đến: ${formatTime(task.endTime)}` : "";
        
        if (startStr || endStr) {
            timeSpan.innerText = `${startStr} ${startStr && endStr ? ' - ' : ''} ${endStr}`;
        } else {
            timeSpan.innerText = "Không có thời hạn";
        }

        infoDiv.appendChild(taskSpan);
        infoDiv.appendChild(timeSpan);
        li.appendChild(infoDiv);

        li.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        };

        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = 'Xóa';
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function(e) {
            e.stopPropagation(); // Ngăn chặn sự kiện click lan ra li
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        }

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}
// 2. TẠO HÀM (CHỨC NĂNG) THÊM CÔNG VIỆC
function addTask() {
    const taskText = taskInput.value;
    const startTime = startTimeInput.value;
    const endTime = endTimeInput.value;

    if (taskText === "") {
        alert("Vui lòng nhập tên công việc!");
        return; 
    }

    // Kiểm tra logic: Thời gian kết thúc không được nhỏ hơn thời gian bắt đầu
    if (startTime && endTime && new Date(startTime) > new Date(endTime)) {
        alert("Lỗi: Thời gian kết thúc phải sau thời gian bắt đầu!");
        return;
    }

    const newTask = {
        text: taskText,
        startTime: startTime, // Lưu giá trị ngày giờ từ ô Bắt đầu
        endTime: endTime,     // Lưu giá trị ngày giờ từ ô Kết thúc
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    
    // Xóa trắng các ô nhập liệu sau khi thêm xong
    taskInput.value = "";
    startTimeInput.value = "";
    endTimeInput.value = "";
}

// 3. KÍCH HOẠT
// Lắng nghe hành động: Khi ai đó click chuột vào nút "Thêm", hãy chạy hàm addTask
addTaskBtn.addEventListener('click', addTask);

renderTasks();
updateProgress();