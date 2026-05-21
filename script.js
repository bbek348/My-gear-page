// --- 1. УЛЬТИМАТИВНАЯ БАЗА ДАННЫХ ИЗ 100 КНИГ ---
const genres = ['sci-fi', 'business', 'classic', 'detective'];
const genreNames = { 
    'sci-fi': 'Фантастика', 
    'business': 'Бизнес и психология', 
    'classic': 'Классика', 
    'detective': 'Детектив' 
};

const genreImages = {
    'sci-fi': [
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop&q=80'
    ],
    'business': [
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&auto=format&fit=crop&q=80'
    ],
    'classic': [
        'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&auto=format&fit=crop&q=80'
    ],
    'detective': [
        'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1587652760246-80a500853a48?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1626544827763-d516dce335e2?w=400&auto=format&fit=crop&q=80'
    ]
};

const allBooks = [];
for (let i = 1; i <= 100; i++) {
    const genreIndex = (i - 1) % genres.length;
    const currentGenre = genres[genreIndex];
    const imgPool = genreImages[currentGenre];
    const imgIndex = (i - 1) % imgPool.length;

    allBooks.push({
        id: i,
        title: `Бестселлер: Том ${i}`,
        author: `Автор Номер ${i}`,
        price: 200 + (i * 11) % 400,
        genre: currentGenre,
        img: imgPool[imgIndex],
        desc: `Потрясающее коллекционное издание произведения из разряда "${genreNames[currentGenre]}". Этот том под номером ${i} раскроет глубокие тайны сюжета.`
    });
}

// --- 2. ИНИЦИАЛИЗАЦИЯ ДАННЫХ ---
let cart = JSON.parse(localStorage.getItem('cartArray')) || [];
let favorites = JSON.parse(localStorage.getItem('favArray')) || [];

function updateGlobalCounters() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (document.getElementById('nav-auth')) document.getElementById('nav-auth').style.display = currentUser ? 'none' : 'block';
    if (document.getElementById('nav-profile')) document.getElementById('nav-profile').style.display = currentUser ? 'block' : 'none';
    if (document.getElementById('cart-count')) document.getElementById('cart-count').textContent = cart.length;
    if (document.getElementById('fav-count')) document.getElementById('fav-count').textContent = favorites.length;
}

// Базовые функции
function addToCart(id) {
    if (cart.includes(id)) { alert('Книга уже в корзине!'); return; }
    cart.push(id);
    localStorage.setItem('cartArray', JSON.stringify(cart));
    updateGlobalCounters();
    alert('Добавлено в корзину! 🛒');
}

function toggleFav(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(fid => fid !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('favArray', JSON.stringify(favorites));
    updateGlobalCounters();
    if (document.getElementById('favorites-grid')) renderFavPage();
}

// --- 3. ЛОГИКА ДЛЯ СТРАНИЦЫ КАТАЛОГА ---
const catalogGrid = document.getElementById('catalog-grid');
if (catalogGrid) {
    let selectedGenre = 'all';
    let maxPrice = 600;

    function filterAndRenderCatalog() {
        const searchInput = document.getElementById('book-search');
        const searchText = searchInput ? searchInput.value.toLowerCase() : '';
        
        const filtered = allBooks.filter(book => {
            const matchesSearch = book.title.toLowerCase().includes(searchText) || book.author.toLowerCase().includes(searchText);
            const matchesGenre = selectedGenre === 'all' || book.genre === selectedGenre;
            const matchesPrice = book.price <= maxPrice;
            return matchesSearch && matchesGenre && matchesPrice;
        });

        catalogGrid.innerHTML = '';
        filtered.forEach(book => {
            const card = document.createElement('div');
            card.className = 'book-card';
            card.innerHTML = `
                <button class="fav-btn-badge" onclick="toggleFav(${book.id})">❤️</button>
                <img src="${book.img}" alt="${book.title}" onclick="openModal(${book.id})" style="cursor:pointer;">
                <div class="book-info">
                    <h4 onclick="openModal(${book.id})" style="cursor:pointer;">${book.title}</h4>
                    <p class="author">${book.author}</p>
                    <p class="price">${book.price} ₽</p>
                    <button class="btn-buy" onclick="addToCart(${book.id})">В корзину</button>
                </div>
            `;
            catalogGrid.appendChild(card);
        });
        if(document.getElementById('books-count')) document.getElementById('books-count').textContent = filtered.length;
    }

    filterAndRenderCatalog();

    if (document.getElementById('book-search')) {
        document.getElementById('book-search').addEventListener('input', filterAndRenderCatalog);
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedGenre = btn.getAttribute('data-genre') || 'all';
            filterAndRenderCatalog();
        });
    });

    const priceRange = document.getElementById('price-range');
    if(priceRange) {
        priceRange.addEventListener('input', (e) => {
            maxPrice = parseInt(e.target.value);
            if(document.getElementById('price-val')) document.getElementById('price-val').textContent = maxPrice;
            filterAndRenderCatalog();
        });
    }
}

// --- 4. МОДАЛЬНОЕ ОКНО ДЕТАЛЕЙ ---
function openModal(id) {
    const book = allBooks.find(b => b.id === id);
    const container = document.getElementById('modal-book-details');
    if(!container) return;
    
    container.innerHTML = `
        <img src="${book.img}" alt="${book.title}" style="width: 200px; border-radius:8px;">
        <div>
            <h3>${book.title}</h3>
            <p style="margin: 5px 0 15px 0; opacity:0.7;">${book.author} | ${genreNames[book.genre]}</p>
            <p style="font-size:14px; line-height:1.6; margin-bottom:20px;">${book.desc}</p>
            <p style="font-weight:bold; font-size:22px; margin-bottom:15px;">${book.price} ₽</p>
            <button class="btn-primary" onclick="addToCart(${book.id}); closeModal();">В корзину</button>
        </div>
    `;
    if(document.getElementById('book-modal')) document.getElementById('book-modal').style.display = 'flex';
}
function closeModal() { 
    if(document.getElementById('book-modal')) document.getElementById('book-modal').style.display = 'none'; 
}

// --- 5. СТРАНИЦА ИЗБРАННОГО ---
function renderFavPage() {
    const favGrid = document.getElementById('favorites-grid');
    if (!favGrid) return;
    favGrid.innerHTML = '';
    
    if (favorites.length === 0) {
        if(document.getElementById('fav-empty-text')) document.getElementById('fav-empty-text').style.display = 'block';
        return;
    }
    if(document.getElementById('fav-empty-text')) document.getElementById('fav-empty-text').style.display = 'none';

    favorites.forEach(id => {
        const book = allBooks.find(b => b.id === id);
        if(!book) return;
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <button class="fav-btn-badge" style="color:red;" onclick="toggleFav(${book.id})">❌</button>
            <img src="${book.img}" alt="${book.title}">
            <div class="book-info">
                <h4>${book.title}</h4>
                <p class="author">${book.author}</p>
                <p class="price">${book.price} ₽</p>
                <button class="btn-buy" onclick="addToCart(${book.id})">В корзину</button>
            </div>
        `;
        favGrid.appendChild(card);
    });
}

// --- 6. АНИМАЦИЯ СЧЕТЧИКОВ НА ГЛАВНОЙ ---
document.addEventListener('DOMContentLoaded', () => {
    updateGlobalCounters();
    if (document.getElementById('favorites-grid')) renderFavPage();

    const statNumbers = document.querySelectorAll('.astat-num');
    if(statNumbers.length > 0) {
        statNumbers.forEach(num => {
            const target = +num.getAttribute('data-target');
            if(!target) return;
            let count = 0;
            const speed = target / 20; 
            const updateCount = () => {
                count += speed;
                if(count < target) {
                    num.textContent = Math.floor(count);
                    setTimeout(updateCount, 30);
                } else { num.textContent = target; }
            };
            updateCount();
        });
    }
});