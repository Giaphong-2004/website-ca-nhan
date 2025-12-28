// Tính toán thời gian từ ngày kỷ niệm
function updateCounter() {
    const anniversaryDate = new Date(2020, 1, 14); // 14/2/2020 (tháng bắt đầu từ 0)
    const now = new Date();
    
    // Tính tổng số milliseconds
    const diff = now - anniversaryDate;
    
    // Tính số năm
    const years = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
    
    // Tính số tháng còn lại
    const remainingAfterYears = diff - (years * 365.25 * 24 * 60 * 60 * 1000);
    const months = Math.floor(remainingAfterYears / (30.44 * 24 * 60 * 60 * 1000));
    
    // Tính số ngày còn lại
    const remainingAfterMonths = remainingAfterYears - (months * 30.44 * 24 * 60 * 60 * 1000);
    const days = Math.floor(remainingAfterMonths / (24 * 60 * 60 * 1000));
    
    // Cập nhật HTML
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
}

// Tạo lịch tháng 2/2020
function generateCalendar() {
    const calendar = document.getElementById('calendar');
    const daysInMonth = 29; // Năm 2020 là năm nhuận
    const firstDay = 6; // Ngày 1/2/2020 là thứ 7 (Saturday)
    
    // Thêm các ngày của tháng trước (26-31/1/2020)
    for (let i = 0; i < firstDay; i++) {
        const day = document.createElement('div');
        day.className = 'day other-month';
        day.textContent = 26 + i;
        calendar.appendChild(day);
    }
    
    // Thêm các ngày trong tháng 2
    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement('div');
        day.className = 'day';
        
        // Highlight ngày kỷ niệm (14/2)
        if (i === 14) {
            day.classList.add('anniversary');
        }
        
        day.textContent = i;
        calendar.appendChild(day);
    }
}

// Khởi chạy khi trang load xong
document.addEventListener('DOMContentLoaded', function() {
    updateCounter();
    generateCalendar();
    
    // Cập nhật counter mỗi giờ
    setInterval(updateCounter, 3600000); // 3600000ms = 1 giờ
});