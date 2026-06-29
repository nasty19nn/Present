let isBlown = false;
let giftInterval;
let isGiftAnimationActive = false;

const cakeScreen = document.getElementById('cake-screen');
const giftsScreen = document.getElementById('gifts-screen');
const heartScreen = document.getElementById('heart-screen');
const flame = document.getElementById('flame');
const blowBtn = document.getElementById('blowBtn');
const giftsContainer = document.getElementById('gifts-container');
const messagePopup = document.getElementById('birthday-message');
const heartContainer = document.getElementById('heartContainer');

const giftEmojis = ['🎁', '🌟', '✨', '🎈', '🎉', '🎊', '💝', '🎀', '🧸', '🍫', '🍬', '🌸', '🌺', '💎', '⭐'];

const heartPoints = [
    // ВЕРХНЯЯ ЛЕВАЯ ЧАСТЬ (выемка)
    { x: 44, y: 28 },
    { x: 40, y: 22 },
    { x: 36, y: 18 },
    { x: 30, y: 16 },
    { x: 24, y: 18 },
    { x: 20, y: 22 },
    { x: 18, y: 28 },

    // ЛЕВАЯ СТОРОНА
    { x: 18, y: 36 },
    { x: 20, y: 44 },
    { x: 24, y: 52 },
    { x: 28, y: 60 },
    { x: 34, y: 68 },

    // НИЗ (остриё сердца)
    { x: 40, y: 74 },
    { x: 46, y: 78 },
    { x: 50, y: 79 },
    { x: 54, y: 78 },
    { x: 60, y: 74 },

    // ПРАВАЯ СТОРОНА
    { x: 66, y: 68 },
    { x: 72, y: 60 },
    { x: 76, y: 52 },
    { x: 80, y: 44 },
    { x: 82, y: 36 },

    // ВЕРХНЯЯ ПРАВАЯ ЧАСТЬ (выемка)
    { x: 82, y: 28 },
    { x: 80, y: 22 },
    { x: 76, y: 18 },
    { x: 70, y: 16 },
    { x: 64, y: 18 },
    { x: 60, y: 22 },
    { x: 56, y: 28 },
];

// Задувание по кнопке
blowBtn.addEventListener('click', blowCandle);

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !isBlown) {
        e.preventDefault();
        blowCandle();
    }
});

function blowCandle() {
    if (isBlown) return;
    isBlown = true;

    flame.classList.add('extinguished');
    blowBtn.textContent = 'С днём рождения!';
    blowBtn.disabled = true;

    setTimeout(() => {
        cakeScreen.classList.remove('active');
        giftsScreen.classList.add('active');
        startGiftAnimation();
    }, 1000);
}

// ===== БЕСКОНЕЧНЫЕ ПОДАРКИ =====
function startGiftAnimation() {
    isGiftAnimationActive = true;

    // Создаём подарки каждые 150ms
    giftInterval = setInterval(() => {
        if (isGiftAnimationActive) {
            createGift();
        }
    }, 150);

    // Показываем кнопку "Дальше" через 1.5 секунды
    setTimeout(() => {
        messagePopup.classList.remove('hidden');
        const closeBtn = document.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.textContent = 'Спасибочки💕';
        }
    }, 1500);
}

function createGift() {
    const gift = document.createElement('div');
    gift.className = 'gift';
    gift.textContent = giftEmojis[Math.floor(Math.random() * giftEmojis.length)];
    gift.style.left = (5 + Math.random() * 90) + '%';
    gift.style.fontSize = (30 + Math.random() * 40) + 'px';
    gift.style.animationDuration = (3 + Math.random() * 3) + 's';
    gift.style.animationDelay = (Math.random() * 0.5) + 's';
    giftsContainer.appendChild(gift);

    setTimeout(() => {
        if (gift.parentNode) gift.remove();
    }, 6000);
}

// ===== ЗАКРЫТЬ СООБЩЕНИЕ → СРАЗУ СЕРДЕЧКО! =====
function closeMessage() {
    // Останавливаем анимацию подарков
    isGiftAnimationActive = false;
    if (giftInterval) {
        clearInterval(giftInterval);
        giftInterval = null;
    }

    // Удаляем все оставшиеся подарки
    const allGifts = giftsContainer.querySelectorAll('.gift');
    allGifts.forEach(gift => gift.remove());

    // Скрываем сообщение
    messagePopup.classList.add('hidden');

    // СРАЗУ показываем сердечко (без задержки!)
    showHeartScreen();
}

// ===== СЕРДЕЧКО =====
function showHeartScreen() {
    console.log('🔄 Показываем СЕРДЕЧКО! ❤️');
    giftsScreen.classList.remove('active');
    heartScreen.classList.add('active');
    createHeartPhotos();
}

function createHeartPhotos() {
    console.log('📸 СОЗДАЁМ СЕРДЕЧКО! ❤️');

    // Очищаем контейнер
    heartContainer.innerHTML = '';

    // Настраиваем контейнер
    heartContainer.style.position = 'relative';
    heartContainer.style.width = '100%';
    heartContainer.style.height = '100vh';

    const photoSize = 70;

    for (let i = 0; i < heartPoints.length; i++) {
        const wrapper = document.createElement('div');
        wrapper.className = 'heart-photo';

        // Берём координаты
        const posX = heartPoints[i].x;
        const posY = heartPoints[i].y;

        wrapper.style.position = 'absolute';
        wrapper.style.left = posX + '%';
        wrapper.style.top = posY + '%';
        wrapper.style.transform = 'translate(-50%, -50%)';
        wrapper.style.width = photoSize + 'px';
        wrapper.style.height = photoSize + 'px';
        wrapper.style.borderRadius = '50%';
        wrapper.style.overflow = 'hidden';
        wrapper.style.border = '4px solid rgba(255, 255, 255, 0.9)';
        wrapper.style.boxShadow = '0 0 30px rgba(255, 100, 150, 0.5)';
        wrapper.style.background = '#ff6b6b';
        wrapper.style.zIndex = '5';

        const img = document.createElement('img');
        img.src = `images/${i + 1}.jpg`;
        img.alt = `Фото ${i + 1}`;
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        img.style.display = 'block';

        img.onload = function () {
            console.log(`✅ Фото ${i + 1} загружено`);
        };

        img.onerror = function () {
            console.log(`❌ Фото ${i + 1} не найдено`);
            wrapper.textContent = '❤️';
            wrapper.style.display = 'flex';
            wrapper.style.alignItems = 'center';
            wrapper.style.justifyContent = 'center';
            wrapper.style.fontSize = '35px';
            wrapper.style.color = 'white';
        };

        wrapper.appendChild(img);
        heartContainer.appendChild(wrapper);
    }

    // Добавляем текст в центр
    const textElement = document.createElement('div');
    textElement.className = 'heart-text';
    textElement.textContent = 'Люблю тебя)';
    textElement.style.position = 'absolute';
    textElement.style.top = '50%';
    textElement.style.left = '50%';
    textElement.style.transform = 'translate(-50%, -50%)';
    textElement.style.zIndex = '20';
    textElement.style.fontSize = '5rem';
    textElement.style.fontWeight = 'bold';
    textElement.style.fontFamily = 'Georgia, serif';
    textElement.style.background = 'linear-gradient(135deg, #ff6b6b, #ffd93d, #ff6b6b)';
    textElement.style.backgroundSize = '300% 300%';
    textElement.style.webkitBackgroundClip = 'text';
    textElement.style.webkitTextFillColor = 'transparent';
    textElement.style.backgroundClip = 'text';
    textElement.style.filter = 'drop-shadow(0 0 40px rgba(255, 100, 150, 0.6))';
    textElement.style.textAlign = 'center';
    textElement.style.letterSpacing = '4px';
    textElement.style.pointerEvents = 'none';
    textElement.style.animation = 'gradientShift 3s ease-in-out infinite';
    heartContainer.appendChild(textElement);

    console.log('✅ СЕРДЕЧКО создано! ❤️');
}

// Экспортируем для HTML
window.closeMessage = closeMessage;