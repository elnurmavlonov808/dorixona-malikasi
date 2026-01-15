        const DB = {
            admin: {
                username: "admin8",
                password: "12345678"
            },
            
            products: [
                {
                    id: 1,
                    name: "Amoksitsillin 500mg",
                    category: "antibiotik",
                    description: "Keng spektrli antibiotik, turli bakterial infektsiyalarga qarshi",
                    price: 45000,
                    quantity: 120,
                    image: "https://ozerki.ru/_next/image/?url=https%3A%2F%2Fozerki.ru%2Fer-pics%2Fimages%2Fgoods%2F399705%2Fmain&w=768&q=90"
                },
                {
                    id: 2,
                    name: "Paratsetamol 500mg",
                    category: "og'riq",
                    description: "Og'riq qoldiruvchi va isitma tushiruvchi dori",
                    price: 59999,
                    quantity: 85,
                    image: "https://samson-pharma.ru/_next/image/?url=https%3A%2F%2Fpics.erkapharm.com%2Fimages%2Fgoods%2F304483%2F1.jpg&w=732&q=90"
                },
                {
                    id: 3,
                    name: "Vitamin C 1000mg",
                    category: "vitamin",
                    description: "Immunitet tizimini mustahkamlovchi vitamin",
                    price: 89999,
                    quantity: 200,
                    image: "https://msk.bb-shop.ru/image/cache/300-300/data/RavNutrition%20/vitc.png"
                },
                {
                    id: 4,
                    name: "Aspirin 100mg",
                    category: "yurak",
                    description: "Qon ivishini kamaytiradi, yurak xurujlarining oldini olishda",
                    price: 1019990,
                    quantity: 45,
                    image: "https://www.uralnii.ru/upload/iblock/c94/c94ec89a80654af40ec9a294c890365c.jpeg"
                },
                {
                    id: 5,
                    name: "Biosulin",
                    category: "gormon",
                    description: "Qandli diabetda qon shakarini nazorat qilish uchun",
                    price: 119990,
                    quantity: 30,
                    image: "https://cdn.rigla.ru/media/catalog/product/cache/afad95d7734d2fa6d0a8ba78597182b7/4/4/4459461-4-f-9-4-4f9440a90aa67f284cf7e4593474086f7d763daf_4459461.jpg"
                },
                {
                    id: 6,
                    name: "Oseltamivir",
                    category: "antivirus",
                    description: "Gripp virusiga qarshi antiviral dori",
                    price: 129990,
                    quantity: 60,
                    image: "https://cdn.stolichki.ru/s/drugs/medium/76/76751_784645.png"
                },
                {
                    id: 7,
                    name: "Salbutamol",
                    category: "antibiotik",
                    description: "nafas qisishini oldini olish uchun",
                    price: 229990,
                    quantity: 30,
                    image: "https://s-zdorovie.ru/upload/resize_cache/iblock/634/1500_10000_15dee48d3b2619f9ecf06cd20c2a670fb/pjsujskx5pkqphvlwr8rioabxjzlfno1.png"
                },
                {
                    id: 8,
                    name: "MIG",
                    category: "og'riq",
                    description: "Gripp uchun tabletka",
                    price: 29990,
                    quantity: 30,
                    image: "https://static.onlinetrade.ru/img/items/m/berlin_chemie_mig_400_tab._p.p.o._400mg_10_1102463_1.jpeg"
                },
                {
                    id: 9,
                    name: "Zodak",
                    category: "gormon",
                    description: "Alergiyani oldini olish uchun",
                    price: 59990,
                    quantity: 30,
                    image: "https://uteka.ru/media/big/3/c7/3c7f21be40fdbe3c07d315bfe24a362e.jpg"
                },
                {
                    id: 10,
                    name: "Ibuklin",
                    category: "og'riq",
                    description: "Gripp uchun tabletka",
                    price: 29990,
                    quantity: 30,
                    image: "https://cdn.rigla.ru/media/catalog/product/cache/afad95d7734d2fa6d0a8ba78597182b7/5/0/5004700-b-b-0-d-bb0d6073895221d319358cc6015c9bb13fc8b237_5004700.jpg"
                },
                {
                    id: 11,
                    name: "Tri Moll",
                    category: "gormon",
                    description: "Qandli diabetda qon shakarini nazorat qilish uchun",
                    price: 19990,
                    quantity: 30,
                    image: "https://avatars.mds.yandex.net/i?id=f23c680469d5125dc2dad092031db8f602c3057f-7052560-images-thumbs&n=13"
                },
                {
                    id: 12,
                    name: "АЦЦ",
                    category: "og'riq",
                    description: "Tomoq og'rig'iga qarshi",
                    price: 219990,
                    quantity: 30,
                    image: "https://cdn.eapteka.ru/upload/offer_photo/250/395/resized/450_450_1_245d42753010299fa8c8748861dc92bb.png?t=1634898470&_cvc=1760108554"
                },

            ],
            
            orders: [
                {id: 1, customer: "Akbarjon", amount: 450000, status: "Yakunlangan", date: "2026-01-09"},
                {id: 2, customer: "Sardorjon", amount: 130000, status: "Jarayonda", date: "2026-01-05"},
                {id: 3, customer: "Feruza", amount: 250000, status: "Kutilyapti", date: "2025-09-26"},
                {id: 4, customer: "Sherzod", amount: 180000, status: "Yakunlangan", date: "2025-09-30"},
                {id: 5, customer: "Elnur", amount: 905000, status: "Bekor qilindi", date: "2025-11-11"}
            ],
            
            users: [
                {id: 1, name: "Akbarjon", email: "akbar@example.com", phone: "+998949996868", regDate: "2026-01-09"},
                {id: 2, name: "Sardorjon", email: "sardor11@example.com", phone: "+998942141124", regDate: "2026-01-05"},
                {id: 3, name: "Feruza", email: "feruza88@example.com", phone: "+998906652210", regDate: "2025-09-26"},
                {id: 4, name: "Sherzod", email: "sherzod@example.com", phone: "+998913333664", regDate: "2025-09-30"},
                {id: 5, name: "Elnur", email: "elnur8@example.com", phone: "+998933333366", regDate: "2025-11-11"}
            ],
            
            stats: {
                totalRevenue: 12524000,
                totalUsers: 15247,
                totalOrders: 14784,
                totalProducts: 60
            }
        };

        document.addEventListener('DOMContentLoaded', function() {
            displayProducts();
            updateAdminStats();
            
            const currentDate = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            document.getElementById('current-date').textContent = currentDate.toLocaleDateString('uz-UZ', options);
            
            document.getElementById('mobileMenuBtn').addEventListener('click', function() {
                const nav = document.querySelector('nav ul');
                if (nav.style.display === 'flex') {
                    nav.style.display = 'none';
                } else {
                    nav.style.display = 'flex';
                    nav.style.flexDirection = 'column';
                    nav.style.position = 'absolute';
                    nav.style.top = '100%';
                    nav.style.left = '0';
                    nav.style.width = '100%';
                    nav.style.backgroundColor = 'white';
                    nav.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
                    nav.style.padding = '20px 0';
                }
            });
        });

        function displayProducts() {
            const container = document.getElementById('productsContainer');
            container.innerHTML = '';
            
            DB.products.forEach(product => {
                const availabilityClass = product.quantity > 50 ? 'available' : product.quantity > 0 ? 'low-stock' : '';
                const availabilityText = product.quantity > 50 ? 'Mavjud' : product.quantity > 0 ? 'Oxirlab qolmoqda' : 'Qolmagan';
                
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-img">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <div class="product-category">${getCategoryName(product.category)}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-details">
                            <div class="product-price">${product.price.toLocaleString()} so'm</div>
                            <div class="product-availability ${availabilityClass}">${availabilityText}</div>
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-primary btn-sm" onclick="viewProduct(${product.id})">
                                <i class="fas fa-eye"></i> Ko'rish
                            </button>
                            <button class="btn btn-secondary btn-sm" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus"></i> Savatga
                            </button>
                        </div>
                    </div>
                `;
                container.appendChild(productCard);
            });
        }

        function getCategoryName(category) {
            const categories = {
                'antibiotik': 'Antibiotiklar',
                'ogriq': 'Og\'riq qoldiruvchi',
                'yurak': 'Yurak-qon tomir',
                'vitamin': 'Vitaminlar',
                'gormon': 'Gormonal preparatlar',
                'antivirus': 'Antivirus'
            };
            return categories[category] || category;
        }

        function applyFilters() {
            const category = document.getElementById('categoryFilter').value;
            const price = document.getElementById('priceFilter').value;
            const availability = document.getElementById('availabilityFilter').value;
            
            let filteredProducts = DB.products;
            
            if (category) {
                filteredProducts = filteredProducts.filter(product => product.category === category);
            }
            
            if (price) {
                if (price === '0-50000') {
                    filteredProducts = filteredProducts.filter(product => product.price <= 50000);
                } else if (price === '50000-100000') {
                    filteredProducts = filteredProducts.filter(product => product.price >= 50000 && product.price <= 100000);
                } else if (price === '100000-200000') {
                    filteredProducts = filteredProducts.filter(product => product.price >= 100000 && product.price <= 200000);
                } else if (price === '200000+') {
                    filteredProducts = filteredProducts.filter(product => product.price >= 200000);
                }
            }
            
            if (availability) {
                if (availability === 'available') {
                    filteredProducts = filteredProducts.filter(product => product.quantity > 50);
                } else if (availability === 'low') {
                    filteredProducts = filteredProducts.filter(product => product.quantity > 0 && product.quantity <= 50);
                } else if (availability === 'out') {
                    filteredProducts = filteredProducts.filter(product => product.quantity === 0);
                }
            }
            
            const container = document.getElementById('productsContainer');
            container.innerHTML = '';
            
            filteredProducts.forEach(product => {
                const availabilityClass = product.quantity > 50 ? 'available' : product.quantity > 0 ? 'low-stock' : '';
                const availabilityText = product.quantity > 50 ? 'Mavjud' : product.quantity > 0 ? 'Oxirlab qolmoqda' : 'Qolmagan';
                
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-img">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <div class="product-category">${getCategoryName(product.category)}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-details">
                            <div class="product-price">${product.price.toLocaleString()} so'm</div>
                            <div class="product-availability ${availabilityClass}">${availabilityText}</div>
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-primary btn-sm" onclick="viewProduct(${product.id})">
                                <i class="fas fa-eye"></i> Ko'rish
                            </button>
                            <button class="btn btn-secondary btn-sm" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus"></i> Savatga
                            </button>
                        </div>
                    </div>
                `;
                container.appendChild(productCard);
            });
        }

        function resetFilters() {
            document.getElementById('categoryFilter').value = '';
            document.getElementById('priceFilter').value = '';
            document.getElementById('availabilityFilter').value = '';
            displayProducts();
        }

        function searchProducts() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            
            if (!searchTerm) {
                displayProducts();
                return;
            }
            
            const filteredProducts = DB.products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) || 
                product.description.toLowerCase().includes(searchTerm) ||
                getCategoryName(product.category).toLowerCase().includes(searchTerm)
            );
            
            const container = document.getElementById('productsContainer');
            container.innerHTML = '';
            
            if (filteredProducts.length === 0) {
                container.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 50px; background-color: white; border-radius: 10px; box-shadow: var(--shadow);">
                        <i class="fas fa-search" style="font-size: 3rem; color: #ccc; margin-bottom: 20px;"></i>
                        <h3 style="color: var(--secondary); margin-bottom: 10px;">Hech narsa topilmadi</h3>
                        <p>"${searchTerm}" bo'yicha hech qanday natija topilmadi. Boshqa kalit so'zlar bilan qidirib ko'ring.</p>
                    </div>
                `;
                return;
            }
            
            filteredProducts.forEach(product => {
                const availabilityClass = product.quantity > 50 ? 'available' : product.quantity > 0 ? 'low-stock' : '';
                const availabilityText = product.quantity > 50 ? 'Mavjud' : product.quantity > 0 ? 'Oxirlab qolmoqda' : 'Qolmagan';
                
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-img">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <div class="product-category">${getCategoryName(product.category)}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-details">
                            <div class="product-price">${product.price.toLocaleString()} so'm</div>
                            <div class="product-availability ${availabilityClass}">${availabilityText}</div>
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-primary btn-sm" onclick="viewProduct(${product.id})">
                                <i class="fas fa-eye"></i> Ko'rish
                            </button>
                            <button class="btn btn-secondary btn-sm" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus"></i> Savatga
                            </button>
                        </div>
                    </div>
                `;
                container.appendChild(productCard);
            });
        }

        function updateAdminStats() {
            document.getElementById('total-products').textContent = DB.stats.totalProducts;
            document.getElementById('total-orders').textContent = DB.stats.totalOrders;
            document.getElementById('total-users').textContent = DB.stats.totalUsers;
            document.getElementById('total-revenue').textContent = DB.stats.totalRevenue.toLocaleString();
            
            const ordersTable = document.getElementById('recent-orders');
            ordersTable.innerHTML = '';
            
            DB.orders.forEach(order => {
                let statusClass = '';
                if (order.status === 'Yakunlangan') statusClass = 'available';
                if (order.status === 'Jarayonda') statusClass = 'low-stock';
                if (order.status === 'Bekor qilindi') statusClass = 'btn-danger';
                
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${order.id}</td>
                    <td>${order.customer}</td>
                    <td>${order.amount.toLocaleString()} so'm</td>
                    <td><span class="${statusClass}" style="padding: 5px 10px; border-radius: 20px;">${order.status}</span></td>
                    <td>${order.date}</td>
                    <td>
                        <button class="btn btn-primary btn-sm"><i class="fas fa-eye"></i></button>
                        <button class="btn btn-secondary btn-sm"><i class="fas fa-edit"></i></button>
                    </td>
                `;
                ordersTable.appendChild(row);
            });
            
            const productsTable = document.getElementById('admin-products-table');
            productsTable.innerHTML = '';
            
            DB.products.forEach(product => {
                const availabilityClass = product.quantity > 50 ? 'available' : product.quantity > 0 ? 'low-stock' : '';
                const availabilityText = product.quantity > 50 ? 'Mavjud' : product.quantity > 0 ? 'Oxirlab qolmoqda' : 'Qolmagan';
                
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${product.id}</td>
                    <td><img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;"></td>
                    <td>${product.name}</td>
                    <td>${getCategoryName(product.category)}</td>
                    <td>${product.price.toLocaleString()} so'm</td>
                    <td><span class="${availabilityClass}" style="padding: 5px 10px; border-radius: 20px;">${availabilityText}</span></td>
                    <td class="table-actions">
                        <button class="btn btn-primary btn-sm" onclick="editProduct(${product.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${product.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                `;
                productsTable.appendChild(row);
            });
        }

        
        function showLoginModal() {
            document.getElementById('loginModal').style.display = 'flex';
        }

        
        function closeLoginModal() {
            document.getElementById('loginModal').style.display = 'none';
        }

        
        function loginAdmin(event) {
            event.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (username === DB.admin.username && password === DB.admin.password) {
                
                document.getElementById('main-page').style.display = 'none';
                document.getElementById('admin-page').style.display = 'block';
                closeLoginModal();
                
                
                showAdminSection('dashboard');
            } else {
                alert('Noto\'g\'ri foydalanuvchi nomi yoki parol!');
            }
        }

       
        function showAdminSection(section) {
           
            document.getElementById('dashboard-section').style.display = 'none';
            document.getElementById('products-section').style.display = 'none';
            
            
            document.getElementById(section + '-section').style.display = 'block';
            
          
            const menuItems = document.querySelectorAll('.admin-menu a');
            menuItems.forEach(item => {
                item.classList.remove('active');
            });
            
          
            const currentSection = document.querySelector(`.admin-menu a[onclick="showAdminSection('${section}')"]`);
            if (currentSection) {
                currentSection.classList.add('active');
            }
        }

 
        function logoutAdmin() {
            if (confirm('Tizimdan chiqishni xohlaysizmi?')) {
                document.getElementById('main-page').style.display = 'block';
                document.getElementById('admin-page').style.display = 'none';
            }
        }

     
        function showAddProductModal() {
            document.getElementById('addProductModal').style.display = 'flex';
        }

 
        function closeAddProductModal() {
            document.getElementById('addProductModal').style.display = 'none';
            document.getElementById('addProductForm').reset();
        }

      
        function addProduct(event) {
            event.preventDefault();
            
            const name = document.getElementById('productName').value;
            const category = document.getElementById('productCategory').value;
            const price = parseInt(document.getElementById('productPrice').value);
            const quantity = parseInt(document.getElementById('productQuantity').value);
            const description = document.getElementById('productDescription').value;
            const image = document.getElementById('productImage').value || 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
       
            const newId = DB.products.length > 0 ? Math.max(...DB.products.map(p => p.id)) + 1 : 1;
         
            const newProduct = {
                id: newId,
                name,
                category,
                description,
                price,
                quantity,
                image
            };
            
           
            DB.products.push(newProduct);
            DB.stats.totalProducts = DB.products.length;
            
          
            updateAdminStats();
            displayProducts();
            
       
            closeAddProductModal();
            
            alert('Yangi dori preparati muvaffaqiyatli qo\'shildi!');
        }

    
        function editProduct(id) {
            alert(`Mahsulot ${id} tahrirlash funksiyasi keyingi versiyada qo'shiladi.`);
        }


        function deleteProduct(id) {
            if (confirm('Bu mahsulotni o\'chirishni xohlaysizmi?')) {
                const index = DB.products.findIndex(product => product.id === id);
                if (index !== -1) {
                    DB.products.splice(index, 1);
                    DB.stats.totalProducts = DB.products.length;
                    
                 
                    updateAdminStats();
                    displayProducts();
                    
                    alert('Mahsulot muvaffaqiyatli o\'chirildi!');
                }
            }
        }

      
        function viewProduct(id) {
            const product = DB.products.find(p => p.id === id);
            if (product) {
                alert(`Mahsulot: ${product.name}\nNarx: ${product.price.toLocaleString()} so'm\nMavjud: ${product.quantity} dona\nTavsif: ${product.description}`);
            }
        }

       
        function addToCart(id) {
            alert('Mahsulot savatga qo\'shildi! Bu funksiyani to\'liq ishlashi uchun backend kerak.');
        }

      
        window.onclick = function(event) {
            const loginModal = document.getElementById('loginModal');
            const addProductModal = document.getElementById('addProductModal');
            
            if (event.target === loginModal) {
                closeLoginModal();
            }
            
            if (event.target === addProductModal) {
                closeAddProductModal();
            }
        }