document.addEventListener('DOMContentLoaded', () => {
    // Product Database (Mock)
    const products = [
        {
            id: 'p1',
            name: 'Steinway & Sons Model D',
            category: 'Grand Piano',
            price: '$185,000',
            image: 'assets/grand_piano.png',
            badge: 'Premium',
            desc: 'The pinnacle of concert grands. Featuring a majestic resonance and peerless touch, the Model D is the overwhelming choice of the world\'s greatest pianists.',
            specs: {
                'Brand': 'Steinway & Sons',
                'Wood Type': 'Ebonized Maple & Mahogany',
                'Length': '8\' 11¾" (274 cm)',
                'Weight': '990 lbs (480 kg)',
                'Origin': 'Hamburg, Germany'
            }
        },
        {
            id: 'p2',
            name: 'Yamaha U3 Upright',
            category: 'Acoustic Piano',
            price: '$14,500',
            image: 'assets/upright_piano.png',
            badge: 'New Arrival',
            desc: 'An expansive soundboard and acoustic chamber give the 52" U3 extended power and projection, with the peerless tonal and expressive control of the legendary Yamaha action.',
            specs: {
                'Brand': 'Yamaha',
                'Wood Type': 'Spruce Soundboard',
                'Height': '52" (131 cm)',
                'Weight': '517 lbs (235 kg)',
                'Origin': 'Japan'
            }
        },
        {
            id: 'p3',
            name: 'Roland LX708',
            category: 'Digital Piano',
            price: '$5,999',
            image: 'assets/digital_piano.png',
            badge: 'Top Rated',
            desc: 'A luxurious multi-speaker digital piano with the tone and touch of a world-class grand.',
            specs: {
                'Brand': 'Roland',
                'Action': 'Hybrid Grand Keyboard',
                'Speakers': '8-speaker system',
                'Origin': 'Japan'
            }
        },
        {
            id: 'g1',
            name: 'Martin D-28',
            category: 'Acoustic Guitar',
            price: '$3,199',
            image: 'assets/acoustic_guitar.png',
            badge: 'Premium',
            desc: 'The dreadnought by which all others are judged. Constructed of solid East Indian rosewood back and sides, and a Sitka spruce top.',
            specs: {
                'Brand': 'Martin',
                'Top Wood': 'Sitka Spruce',
                'Back/Sides': 'East Indian Rosewood',
                'Neck': 'Mahogany',
                'Origin': 'USA'
            }
        },
        {
            id: 'g2',
            name: 'Fender Stratocaster American Professional II',
            category: 'Electric Guitar',
            price: '$1,899',
            image: 'assets/electric_guitar.png',
            badge: 'New Arrival',
            desc: 'Draws from more than sixty years of innovation, inspiration and evolution to meet the demands of today\'s working player.',
            specs: {
                'Brand': 'Fender',
                'Body Wood': 'Alder',
                'Neck': 'Maple (Deep "C" Profile)',
                'Pickups': 'V-Mod II Single-Coil Strat',
                'Origin': 'USA'
            }
        },
        {
            id: 'g3',
            name: 'Gibson Les Paul Standard 50s',
            category: 'Electric Guitar',
            price: '$2,799',
            image: 'assets/electric_guitar.png', 
            badge: 'Classic',
            desc: 'The new Les Paul Standard returns to the classic design that made it relevant, played and loved.',
            specs: {
                'Brand': 'Gibson',
                'Body Wood': 'Mahogany with Maple top',
                'Neck': 'Vintage 50s Mahogany',
                'Pickups': 'Burstbucker 1 & 2',
                'Origin': 'USA'
            }
        }
    ];

    const modal = document.getElementById('product-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const searchInput = document.getElementById('search-input');

    // Store settings
    const STORE_PHONE = '9647000000000'; // Replace with actual Iraqi phone number
    const INSTAGRAM_HANDLE = 'iraqipiano'; // Replace with actual handle

    // Render Products
    function renderProducts(filterText = '') {
        const pianoGrid = document.getElementById('piano-grid');
        const guitarGrid = document.getElementById('guitar-grid');
        if (!pianoGrid || !guitarGrid) return;
        
        const lowerFilter = filterText.toLowerCase();
        const filteredProducts = products.filter(p => 
            p.name.toLowerCase().includes(lowerFilter) || 
            p.category.toLowerCase().includes(lowerFilter) ||
            p.desc.toLowerCase().includes(lowerFilter)
        );

        const pianos = filteredProducts.filter(p => p.category.includes('Piano'));
        const guitars = filteredProducts.filter(p => p.category.includes('Guitar'));

        const renderGrid = (items) => items.map(product => `
            <div class="product-card" data-id="${product.id}">
                ${product.badge ? `<span class="product-badge badge-${product.badge.toLowerCase().replace(' ', '-')}">${product.badge}</span>` : ''}
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price">${product.price}</div>
                </div>
            </div>
        `).join('');

        pianoGrid.innerHTML = pianos.length ? renderGrid(pianos) : '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">No pianos found matching your search.</p>';
        guitarGrid.innerHTML = guitars.length ? renderGrid(guitars) : '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">No guitars found matching your search.</p>';

        // Add event listeners to cards
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = card.getAttribute('data-id');
                const product = products.find(p => p.id === id);
                if (product) openProductDetail(product);
            });
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderProducts(e.target.value);
        });
    }

    // Open Product Detail Modal
    function openProductDetail(product) {
        // Populate modal content
        document.getElementById('modal-img').src = product.image;
        document.getElementById('modal-img').alt = product.name;
        document.getElementById('modal-title').textContent = product.name;
        document.getElementById('modal-category').textContent = product.category;
        document.getElementById('modal-price').textContent = product.price;
        document.getElementById('modal-desc').textContent = product.desc;

        // Populate specs
        const specsContainer = document.getElementById('modal-specs');
        specsContainer.innerHTML = Object.entries(product.specs).map(([key, value]) => `
            <div class="spec-row">
                <span class="spec-label">${key}</span>
                <span class="spec-value">${value}</span>
            </div>
        `).join('');

        // Setup Buttons
        const waMessage = encodeURIComponent(`Hello, I want to order the ${product.name} (${product.price}). Is it available in your Baghdad/Erbil showroom?`);
        document.getElementById('btn-wa').href = `https://wa.me/${STORE_PHONE}?text=${waMessage}`;
        document.getElementById('btn-ig').href = `https://ig.me/m/${INSTAGRAM_HANDLE}`;

        // Show Modal
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        modal.classList.add('active');
    }

    // Close Modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Close modal when clicking outside content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Initialize
    renderProducts();

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'var(--glass-bg)';
        }
    });
});
