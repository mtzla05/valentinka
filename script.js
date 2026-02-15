// script.js

document.addEventListener('DOMContentLoaded', function() {

    // --- ЛОГИКА ДЛЯ КНОПКИ-СЮРПРИЗА (было) ---
    const surpriseBtn = document.getElementById('surpriseBtn');
    const surpriseMessage = document.getElementById('surpriseMessage');

    if (surpriseBtn && surpriseMessage) {
        surpriseBtn.addEventListener('click', function() {
            surpriseMessage.classList.toggle('show');
            if (surpriseMessage.classList.contains('show')) {
                surpriseBtn.textContent = 'Спрятать сообщение 💕';
            } else {
                surpriseBtn.textContent = 'Нажми, если скучаешь 💌';
            }
        });
    }

    // Получаем элементы модального окна
    const modal = document.getElementById('photoModal');
    const modalImg = document.getElementById('expandedImage');
    const captionText = document.getElementById('caption');
    const closeBtn = document.querySelector('.close-modal');

    // Находим все изображения галереи (у которых есть класс gallery-image)
    const galleryImages = document.querySelectorAll('.gallery-image');

    // Добавляем обработчик клика на каждое фото
    galleryImages.forEach(image => {
        image.addEventListener('click', function() {
            // Показываем модальное окно
            modal.style.display = 'block';
            // Устанавливаем источник для большого фото такой же, как у миниатюры
            modalImg.src = this.src;
            // Устанавливаем подпись (можно взять из атрибута alt)
            captionText.innerHTML = this.alt;

            // Блокируем прокрутку страницы за модальным окном (опционально)
            document.body.style.overflow = 'hidden';
        });
    });

    // Функция для закрытия модального окна
    function closeModal() {
        modal.style.display = 'none';
        // Возвращаем прокрутку
        document.body.style.overflow = 'auto';
    }

    // Закрытие по клику на крестик
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Закрытие по клику вне изображения (на темный фон)
    modal.addEventListener('click', function(event) {
        // Если кликнули именно на сам модальный фон, а не на картинку или крестик
        if (event.target === modal) {
            closeModal();
        }
    });

    // Закрытие по клавише ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });

    // --- ЛОГИКА ДЛЯ ФОНА С СЕРДЕЧКАМИ (было) ---
    const heartContainer = document.querySelector('.heart-particles');
    if (heartContainer) {
        for (let i = 0; i < 15; i++) { // Увеличил немного количество
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
            heart.style.animationDuration = (Math.random() * 25 + 15) + 's';
            heart.style.animationDelay = (Math.random() * 10) + 's';
            heart.innerHTML = '❤️';
            heart.style.opacity = '0.2';
            heartContainer.appendChild(heart);
        }
    }

});