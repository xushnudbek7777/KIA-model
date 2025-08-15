// JavaScript qismi
document.addEventListener('DOMContentLoaded', function () {
    // Models data (yangilangan rasmlar va nomlar, detailsLink qo'shilgan)
    const models = [
        {
            id: 1,
            name: "KIA K5",
            price: "$35,000",
            image: "https://vehicle-images.dealerinspire.com/0e89-110007365/thumbnails/large/KNAG64J79S5393595/27dc2e195107b9c61571b01b8c735b4d.jpg",
            features: ["2.5L Turbo engine", "8-speed automatic", "AWD available", "Heated seats", "Apple CarPlay"],
            details: "KIA K5 - zamonaviy sedan, tezlik va konfortni birlashtiradi. Maksimal tezlik: 240 km/soat, yonilg'i sarfi: 7L/100km."
        },
        {
            id: 2,
            name: "KIA Sportage",
            price: "$28,000",
            image: "https://di-uploads-pod12.dealerinspire.com/beavertonkiaredesign/uploads/2024/07/2025-Kia-Sportage.jpg",
            features: ["1.6L Turbo engine", "Front-wheel drive", "Spacious interior", "Advanced safety", "10.25\" display"],
            details: "KIA Sportage - shahar va off-road uchun ideal SUV. Bagaj hajmi: 591L, yonilg'i sarfi: 8L/100km."
        },
        {
            id: 3,
            name: "KIA Sorento",
            price: "$32,000",
            image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/2024_Kia_Sorento_X-Line_SX_Prestige_%28facelift%29%2C_front_12.20.24.jpg/960px-2024_Kia_Sorento_X-Line_SX_Prestige_%28facelift%29%2C_front_12.20.24.jpg",
            features: ["3-row seating", "2.5L Turbo engine", "Hybrid available", "Premium sound system", "Panoramic sunroof"],
            details: "KIA Sorento - oilaviy SUV, 3 qator o'rindiqlar bilan. Hybrid versiyasi mavjud, yonilg'i sarfi: 6L/100km."
        },
        {
            id: 4,
            name: "KIA Telluride",
            price: "$38,000",
            image: "https://www.kia.com/us/content/dam/kia/us/en/vehicles/telluride/2025/gallery/exterior/gallery_telluride_2025_exterior-1.jpg/_jcr_content/renditions/cq5dam.thumbnail.626.417.png",
            features: ["Large SUV", "3.8L V6 engine", "Luxury interior", "Towing package", "20\" wheels"],
            details: "KIA Telluride - katta SUV, lyuks interyer bilan. Towing quvvati: 2268 kg, maks tezlik: 200 km/soat."
        },
        {
            id: 5,
            name: "KIA Rio",
            price: "$18,000",
            image: "https://mediacloud.carbuyer.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1595108797/carbuyer/2020/05/press_cmyk_300_134-front.jpg",
            features: ["Compact sedan", "Great fuel economy", "Apple CarPlay", "Affordable price", "Easy maneuverability"],
            details: "KIA Rio - ixcham sedan, yonilg'i tejamkor. Yonilg'i sarfi: 5.5L/100km, shahar uchun ideal."
        },
        {
            id: 6,
            name: "KIA Soul",
            price: "$22,000",
            image: "https://i.ytimg.com/vi/STMjaFmVxYI/maxresdefault.jpg",
            features: ["Unique design", "Spacious interior", "EV version available", "Customizable", "Great visibility"],
            details: "KIA Soul - noyob dizaynli hatchback, EV versiyasi mavjud. Elektr masofasi: 250 km."
        },
        {
            id: 7,
            name: "KIA Stinger",
            price: "$42,000",
            image: "https://dealerinspire-image-library-prod.s3.us-east-1.amazonaws.com/images/IJxqA8iO8Dys2j9d6IEiXctHoLwR3bLxggoeas6j.jpg",
            features: ["Sports sedan", "3.3L Twin-Turbo V6", "RWD/AWD", "Premium interior", "0-60 in 4.7s"],
            details: "KIA Stinger - sport sedan, tezlik: 0-100 km/soat 4.7 sekundda. Maks tezlik: 270 km/soat."
        },
        {
            id: 8,
            name: "KIA Niro",
            price: "$26,000",
            image: "https://media.drivingelectric.com/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1657718567/drivingelectric/2022-07/Kia%20Niro%20Hybrid%20UK%20021_kb0ss9.jpg",
            features: ["Hybrid/EV options", "Great MPG", "Crossover utility", "Tech features", "Affordable EV"],
            details: "KIA Niro - hybrid/EV crossover, yonilg'i tejamkorligi yuqori. Elektr masofasi: 300 km."
        },
        {
            id: 9,
            name: "KIA Carnival",
            price: "$36,000",
            image: "https://www.inquirer.com/resizer/v2/HROR6VUL3NCYVJ3VJ6Z3JJBUFQ.jpg?auth=29e093d892916a2c2b80d409734ca8e165da9c0d82187fd75d83041b1fc667af&width=760&height=507&smart=true",
            features: ["Minivan versatility", "Premium interior", "Family friendly", "Lots of space", "Sliding doors"],
            details: "KIA Carnival - oilaviy miniven, katta joy bilan. O'rindiqlar: 8 ta, bagaj: 1000L+."
        },
        {
            id: 10,
            name: "KIA EV6",
            price: "$48,000",
            image: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Kia/EV6/11740/1742992928116/front-left-side-47.jpg",
            features: ["All-electric", "310 mile range", "Ultra-fast charging", "Futuristic design", "AWD available"],
            details: "KIA EV6 - to'liq elektr, masofa: 500 km, tez zaryad: 18 daqiqa 80%."
        },
        {
            id: 11,
            name: "KIA Seltos",
            price: "$24,000",
            image: "https://hips.hearstapps.com/hmg-prod/images/2024-kia-seltos-122-64aea9c373ebc.jpg?crop=0.647xw:0.544xh;0.269xw,0.412xh&resize=2048:*",
            features: ["Subcompact SUV", "1.6L Turbo option", "All-wheel drive", "Youthful design", "Great value"],
            details: "KIA Seltos - kichik SUV, yoshlar uchun dizayn. AWD opsiyasi, yonilg'i sarfi: 7.5L/100km."
        },
        {
            id: 12,
            name: "KIA Forte",
            price: "$20,000",
            image: "https://di-uploads-pod35.dealerinspire.com/kiaofriverdale/uploads/2022/09/2023-Kia-Forte.png",
            features: ["Compact sedan", "Great warranty", "Fuel efficient", "Tech features", "Affordable"],
            details: "KIA Forte - ixcham sedan, kafolat: 10 yil, yonilg'i sarfi: 6L/100km."
        },
        {
            id: 13,
            name: "KIA Optima",
            price: "$26,000",
            image: "https://di-uploads-pod37.dealerinspire.com/stevelanderskia/uploads/2021/07/2020-kia-optima-silver.jpg",
            features: ["Midsize sedan", "Hybrid available", "Spacious interior", "Comfortable ride", "Good value"],
            details: "KIA Optima - o'rta o'lchamli sedan, hybrid mavjud. Interyer keng, konfortli haydash."
        },
        {
            id: 14,
            name: "KIA Cadenza",
            price: "$37,000",
            image: "https://upload.wikimedia.org/wikipedia/commons/2/26/20190723_K7_Premier_Hybrid_Front_Side.png",
            features: ["Premium sedan", "3.3L V6 engine", "Luxury features", "Quiet cabin", "Smooth ride"],
            details: "KIA Cadenza - premium sedan, lyuks xususiyatlar. Kabina tinch, yumshoq haydash."
        },
        {
            id: 15,
            name: "KIA K900",
            price: "$62,000",
            image: "https://hips.hearstapps.com/hmg-prod/images/2020-kia-k900-mmp-1-1576261283.jpg",
            features: ["Luxury flagship", "Twin-turbo V6", "Premium materials", "Advanced tech", "Executive sedan"],
            details: "KIA K900 - lyuks flagman, twin-turbo V6. Premium materiallar, zamonaviy texnologiyalar."
        },
        {
            id: 16,
            name: "KIA Stonic",
            price: "$21,000",
            image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/2021_Kia_Stonic_Connect_MHEV_1.0_Front.jpg/1200px-2021_Kia_Stonic_Connect_MHEV_1.0_Front.jpg",
            features: ["Small crossover", "Colorful options", "Great city car", "Efficient engines", "Youthful appeal"],
            details: "KIA Stonic - kichik crossover, rangli opsiyalar. Shahar uchun ajoyib, tejamkor motorlar."
        },
        {
            id: 17,
            name: "KIA XCeed",
            price: "$25,000",
            image: "https://car-images.bauersecure.com/wp-images/12819/kia_xceed_039.jpg",
            features: ["Compact crossover", "Sporty design", "Practical size", "Good handling", "European style"],
            details: "KIA XCeed - ixcham crossover, sport dizayn. Amaliy o'lcham, yaxshi boshqaruv."
        },
        {
            id: 18,
            name: "KIA ProCeed",
            price: "$28,000",
            image: "https://media.autoexpress.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1630594644/autoexpress/2021/09/Kia%20Proceed%20GT%202021-3.jpg",
            features: ["Shooting brake", "Sporty wagon", "Practical yet fun", "GT version available", "Unique design"],
            details: "KIA ProCeed - shooting brake, sport vagon. Amaliy va qiziqarli, GT versiyasi mavjud."
        },
        {
            id: 19,
            name: "KIA Bongo",
            price: "$22,000",
            image: "https://gruposinal-prod.imgix.net/upload/2023/06/513195f7-4683-4b55-bdd5-a34f5515e028-carro-kia-bongo-4x4-1.png?auto=format&ixlib=react-9.8.1",
            features: ["Commercial vehicle", "Great for business", "Durable", "Spacious cargo", "Workhorse"],
            details: "KIA Bongo - tijoriy avtomobil, biznes uchun ajoyib. Chidamli, katta yuk joyi."
        },
        {
            id: 20,
            name: "KIA Mohave",
            price: "$45,000",
            image: "https://upload.wikimedia.org/wikipedia/commons/1/13/Kia_Mohave_3.0_D_HM_PE2_Snow_White_Pearl_%2834%29_%28cropped%29.jpg",
            features: ["Large SUV", "Body-on-frame", "Off-road capable", "Towing capacity", "Rugged luxury"],
            details: "KIA Mohave - katta SUV, off-road uchun mo'ljallangan. Towing: 3500kg, yonilg'i sarfi: 10L/100km."
        }
    ];

    // Load models
    const modelsContainer = document.getElementById('models-container');

    models.forEach(model => {
        const featuresList = model.features.map(feature =>
            `<li><i class="fas fa-check"></i>${feature}</li>`
        ).join('');

        const modelCard = document.createElement('div');
        modelCard.className = 'model-card';
        modelCard.innerHTML = `
            <img src="${model.image}" alt="${model.name}" class="model-image">
            <div class="model-info">
                <h3 class="model-name">${model.name}</h3>
                <p class="model-price">${model.price}</p>
                <ul class="model-features">
                    ${featuresList}
                </ul>
                <div class="model-actions">
                    <button class="action-button details-btn" data-id="${model.id}">Batafsil</button>
                    <button class="action-button order-btn" data-model="${model.name}">Buyurtma</button>
                </div>
            </div>
        `;

        modelsContainer.appendChild(modelCard);
    });

    // "Batafsil" tugmasi uchun event listener
    const detailsButtons = document.querySelectorAll('.details-btn');
    detailsButtons.forEach(button => {
        button.addEventListener('click', function () {
            const modelId = this.getAttribute('data-id');
            window.location.href = `singlePage.html?id=${modelId}`;
        });
    });

    // Modal functionality
    const orderModal = document.getElementById('orderModal');
    const authModal = document.getElementById('authModal');
    const orderButtons = document.querySelectorAll('.order-btn');
    const authButtonLogin = document.getElementById('auth-btn-login');
    const authButtonRegister = document.getElementById('auth-btn-register');
    const authButtonFooter = document.getElementById('auth-btn-footer');
    const closeButtons = document.querySelectorAll('.close-modal');
    const authTabs = document.querySelectorAll('.auth-tab');
    const authContents = document.querySelectorAll('.auth-content');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const orderForm = document.getElementById('orderForm');
    const contactForm = document.getElementById('contactForm');
    const otpSection = document.getElementById('otp-section');
    const otpInputs = document.querySelectorAll('.otp-group input');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    // Open order modal
    orderButtons.forEach(button => {
        button.addEventListener('click', function () {
            const modelName = this.getAttribute('data-model');
            document.getElementById('orderModel').value = modelName;
            orderModal.style.display = 'flex';
        });
    });

    // Open auth modal for login
    authButtonLogin.addEventListener('click', function (e) {
        e.preventDefault();
        authModal.style.display = 'flex';
        // Activate login tab
        authTabs.forEach(t => t.classList.remove('active'));
        authContents.forEach(c => c.classList.remove('active'));
        document.querySelector('.auth-tab[data-tab="login"]').classList.add('active');
        document.getElementById('login-content').classList.add('active');
    });

    // Open auth modal for registration
    authButtonRegister.addEventListener('click', function (e) {
        e.preventDefault();
        authModal.style.display = 'flex';
        // Activate register tab
        authTabs.forEach(t => t.classList.remove('active'));
        authContents.forEach(c => c.classList.remove('active'));
        document.querySelector('.auth-tab[data-tab="register"]').classList.add('active');
        document.getElementById('register-content').classList.add('active');
    });

    // Open auth modal from footer
    authButtonFooter.addEventListener('click', function (e) {
        e.preventDefault();
        authModal.style.display = 'flex';
        // Activate login tab by default
        authTabs.forEach(t => t.classList.remove('active'));
        authContents.forEach(c => c.classList.remove('active'));
        document.querySelector('.auth-tab[data-tab="login"]').classList.add('active');
        document.getElementById('login-content').classList.add('active');
    });

    // Close modals
    closeButtons.forEach(button => {
        button.addEventListener('click', function () {
            orderModal.style.display = 'none';
            authModal.style.display = 'none';
            otpSection.style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', function (event) {
        if (event.target === orderModal) {
            orderModal.style.display = 'none';
        }
        if (event.target === authModal) {
            authModal.style.display = 'none';
            otpSection.style.display = 'none';
        }
    });

    // Auth tabs
    authTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const tabId = this.getAttribute('data-tab');

            // Remove active class from all tabs and contents
            authTabs.forEach(t => t.classList.remove('active'));
            authContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            document.getElementById(`${tabId}-content`).classList.add('active');
        });
    });

    // Login form submission
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const phone = document.getElementById('loginCountryCode').value +
            document.getElementById('loginPhone').value;

        // Here you would normally send the phone number to your backend
        // For demo, we'll just show the OTP section
        otpSection.style.display = 'block';

        // Simulate sending OTP
        console.log(`OTP sent to ${phone}`);
    });

    // Register form submission
    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('regName').value;
        const phone = document.getElementById('regCountryCode').value +
            document.getElementById('regPhone').value;
        const email = document.getElementById('regEmail').value;

        // Here you would normally send this data to your backend
        console.log(`Registration: Name - ${name}, Phone - ${phone}, Email - ${email}`);

        // Show success message and close modal
        alert('Ro\'yxatdan o\'tish muvaffaqiyatli yakunlandi!');
        authModal.style.display = 'none';
    });

    // Order form submission
    orderForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('orderName').value;
        const phone = document.getElementById('orderPhone').value;
        const model = document.getElementById('orderModel').value;
        const type = document.getElementById('orderType').value;

        // Here you would normally send this data to your backend
        console.log(`Order: Name - ${name}, Phone - ${phone}, Model - ${model}, Type - ${type}`);

        // Show success message and close modal
        alert('Buyurtmangiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
        orderModal.style.display = 'none';
        this.reset();
    });

    // Contact form submission
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('contactName').value;
        const phone = document.getElementById('contactPhone').value;
        const email = document.getElementById('contactEmail').value;
        const message = document.getElementById('contactMessage').value;

        // Here you would normally send this data to your backend
        console.log(`Contact: Name - ${name}, Phone - ${phone}, Email - ${email}, Message - ${message}`);

        // Show success message and reset form
        alert('Xabaringiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
        this.reset();
    });

    // OTP input handling
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', function () {
            if (this.value.length === 1) {
                if (index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                } else {
                    this.blur();
                }
            }
        });

        input.addEventListener('keydown', function (e) {
            if (e.key === 'Backspace' && this.value.length === 0 && index > 0) {
                otpInputs[index - 1].focus();
            }
        });
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function () {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function () {
            if (window.innerWidth <= 992) {
                navLinks.classList.remove('active');
            }
        });
    });

    // Responsive adjustments
    function handleResize() {
        if (window.innerWidth > 992) {
            navLinks.style.display = 'flex';
        } else {
            if (!navLinks.classList.contains('active')) {
                navLinks.style.display = 'none';
            }
        }
    }

    window.addEventListener('resize', handleResize);
    handleResize();

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
});