// 1. TÌM VÀ KẾT NỐI VỚI HTML
// JS tìm các thẻ HTML thông qua ID (id="...") mà chúng ta đã đặt
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// 2. TẠO HÀM (CHỨC NĂNG) THÊM CÔNG VIỆC
function addTask() {
    // Lấy nội dung chữ mà bạn đã gõ vào ô input
    const taskText = taskInput.value;

    // Nếu ô input trống mà bấm Thêm, thì báo lỗi và dừng lại
    if (taskText === "") {
        alert("Vui lòng nhập công việc!");
        return; 
    }

    // --- TẠO MỘT CÔNG VIỆC MỚI TRÊN MÀN HÌNH ---
    
    // Tạo ra một thẻ <li> mới
    const li = document.createElement('li');
    //li.innerText = taskText; // Nhét chữ bạn vừa gõ vào thẻ <li>

    const taskSpan = document.createElement('span');
    taskSpan.innerText = taskText;
    li.appendChild(taskSpan);

    li.onclick = function() {
        li.classList.toggle('completed'); // Thêm hoặc bỏ class 'completed' khi click vào công việc
    };
    
    // Tạo ra một nút Xóa cho công việc đó
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = "Xóa";
    deleteBtn.className = "delete-btn"; // Gắn class để nhận style từ CSS
    
    // Ra lệnh: Nếu click vào nút Xóa này, thì xóa thẻ <li> chứa nó
    deleteBtn.onclick = function() {
        taskList.removeChild(li);
    };

    // Lắp ráp: Gắn nút Xóa vào thẻ <li>
    li.appendChild(deleteBtn);
    
    // Gắn thẻ <li> (hoàn chỉnh) vào danh sách <ul> lớn
    taskList.appendChild(li);

    // Dọn dẹp: Xóa chữ ở ô input đi để nhập việc mới
    taskInput.value = "";
}

// 3. KÍCH HOẠT
// Lắng nghe hành động: Khi ai đó click chuột vào nút "Thêm", hãy chạy hàm addTask
addTaskBtn.addEventListener('click', addTask);