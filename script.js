// ========================================
// CẤU HÌNH NGÀY KỶ NIỆM - THAY ĐỔI Ở ĐÂY
// ========================================
const ANNIVERSARY_CONFIG = {
    day: 27,        // Ngày (1-31)
    month: 6,       // Tháng (1-12)
    year: 2025      // Năm
};

// Lấy ngày kỷ niệm từ cấu hình
function getAnniversaryDate() {
    return new Date(ANNIVERSARY_CONFIG.year, ANNIVERSARY_CONFIG.month - 1, ANNIVERSARY_CONFIG.day);
}

// Tính toán thời gian từ ngày kỷ niệm
function updateCounter() {
    const anniversaryDate = getAnniversaryDate();
    const now = new Date();
    
    const diff = now - anniversaryDate;
    const years = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
    const remainingAfterYears = diff - (years * 365.25 * 24 * 60 * 60 * 1000);
    const months = Math.floor(remainingAfterYears / (30.44 * 24 * 60 * 60 * 1000));
    const remainingAfterMonths = remainingAfterYears - (months * 30.44 * 24 * 60 * 60 * 1000);
    const days = Math.floor(remainingAfterMonths / (24 * 60 * 60 * 1000));
    
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
}

// Cập nhật ngày tháng năm hiển thị trên Hero
function updateHeroDate() {
    const anniversaryDate = getAnniversaryDate();
    const day = anniversaryDate.getDate();
    const monthNames = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 
                        'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];
    const month = monthNames[anniversaryDate.getMonth()];
    const year = anniversaryDate.getFullYear();
    
    const heroDate = document.querySelector('.anniversary-date');
    if (heroDate) {
        heroDate.textContent = `${day} ${month}, ${year}`;
    }
}

// Tạo lịch động theo ngày kỷ niệm
function generateCalendar() {
    const calendar = document.getElementById('calendar');
    calendar.innerHTML = '';
    
    const anniversaryDate = getAnniversaryDate();
    const month = anniversaryDate.getMonth();
    const year = anniversaryDate.getFullYear();
    const anniversaryDay = anniversaryDate.getDate();
    
    const monthNames = ['THÁNG 1', 'THÁNG 2', 'THÁNG 3', 'THÁNG 4', 'THÁNG 5', 'THÁNG 6', 
                        'THÁNG 7', 'THÁNG 8', 'THÁNG 9', 'THÁNG 10', 'THÁNG 11', 'THÁNG 12'];
    document.querySelector('.calendar-month').textContent = monthNames[month];
    document.querySelector('.calendar-year').textContent = year;
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = document.createElement('div');
        day.className = 'day other-month';
        day.textContent = prevMonthDays - i;
        calendar.appendChild(day);
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement('div');
        day.className = 'day';
        
        if (i === anniversaryDay) {
            day.classList.add('anniversary');
        }
        
        day.textContent = i;
        calendar.appendChild(day);
    }
    
    const totalCells = calendar.children.length;
    const remainingCells = 42 - totalCells;
    for (let i = 1; i <= remainingCells; i++) {
        const day = document.createElement('div');
        day.className = 'day other-month';
        day.textContent = i;
        calendar.appendChild(day);
    }
}

// Tạo floating hearts
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        heart.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 1000);
}

// ========================================
// VIDEO CONTROLS - THÊM MỚI
// ========================================

// Lấy video element
const heroVideo = document.querySelector('.hero video');
let isVideoPlaying = true;

// Tự động phát video khi load xong
if (heroVideo) {
    heroVideo.play().catch(error => {
        console.log('Video autoplay prevented:', error);
        isVideoPlaying = false;
    });
    
    // Đảm bảo video loop mượt mà
    heroVideo.addEventListener('ended', () => {
        heroVideo.currentTime = 0;
        heroVideo.play();
    });
    
    // Xử lý lỗi video
    heroVideo.addEventListener('error', (e) => {
        console.error('Video error:', e);
        // Có thể thêm fallback image ở đây nếu video lỗi
    });
    
    // Lazy loading để tối ưu performance
    heroVideo.setAttribute('loading', 'lazy');
}

// ========================================
// MUSIC PLAYER
// ========================================
const audio = document.getElementById('bgMusic');
const playBtn = document.getElementById('playBtn');
const volumeSlider = document.getElementById('volumeSlider');
const startOverlay = document.getElementById('startOverlay');
const startBtn = document.getElementById('startBtn');

let isPlaying = false;

// Set initial volume
audio.volume = 0.5;

// Start button - bật nhạc, ẩn overlay và phát video
startBtn.addEventListener('click', () => {
    startOverlay.classList.add('hidden');
    setTimeout(() => {
        startOverlay.style.display = 'none';
    }, 500);
    
    // Tự động phát nhạc
    audio.play().then(() => {
        isPlaying = true;
        playBtn.textContent = '⏸️';
        playBtn.style.background = 'linear-gradient(135deg, #feca57, #ff6b9d)';
    }).catch(error => {
        console.log('Autoplay prevented:', error);
    });
    
    // Phát video nếu chưa phát
    if (heroVideo && !isVideoPlaying) {
        heroVideo.play().then(() => {
            isVideoPlaying = true;
        }).catch(error => {
            console.log('Video play prevented:', error);
        });
    }
});

// Play/Pause button
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        playBtn.textContent = '▶️';
        playBtn.style.background = 'linear-gradient(135deg, #ff6b9d, #f5576c)';
    } else {
        audio.play();
        playBtn.textContent = '⏸️';
        playBtn.style.background = 'linear-gradient(135deg, #feca57, #ff6b9d)';
    }
    isPlaying = !isPlaying;
});

// Volume control
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value / 100;
});

// ========================================
// KHỞI CHẠY KHI TRANG LOAD XONG
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    updateHeroDate();
    updateCounter();
    generateCalendar();
    createFloatingHearts();
    
    // Cập nhật bộ đếm mỗi giây
    setInterval(updateCounter, 1000);
    
    // Preload video để load nhanh hơn
    if (heroVideo) {
        heroVideo.preload = 'auto';
    }
});