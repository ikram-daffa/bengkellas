const WHATSAPP_NUMBER = '6285880192767';

const PROJECTS = [
    {
        id: 1,
        title: 'Kanopi Carport Putih',
        category: 'kanopi',
        categoryLabel: 'Kanopi',
        desc: 'Kanopi carport rangka besi finishing putih bersih untuk hunian modern.',
        img: 'canopy.jpeg'
    },
    {
        id: 2,
        title: 'Folding Gate Gold',
        category: 'folding-gate',
        categoryLabel: 'Folding Gate',
        desc: 'Pintu lipat ruko warna gold premium dengan rel kokoh dan penguncian rapat.',
        img: 'kuning.jpeg'
    },
    {
        id: 3,
        title: 'Folding Gate Hitam',
        category: 'folding-gate',
        categoryLabel: 'Folding Gate',
        desc: 'Folding gate warna hitam elegan dan kokoh untuk keamanan maksimal ruko maupun garasi.',
        img: 'hitam.jpeg'
    },
    {
        id: 4,
        title: 'Rangka Atap Baja',
        category: 'konstruksi',
        categoryLabel: 'Konstruksi Baja',
        desc: 'Fabrikasi dan pemasangan struktur rangka atap baja bentang lebar untuk bangunan.',
        img: 'rangka.jpeg'
    },
    {
        id: 5,
        title: 'Tralis Jendela',
        category: 'tralis',
        categoryLabel: 'Tralis',
        desc: 'Detail pemasangan tralis jendela besi custom yang rapi, kuat, dan presisi.',
        img: 'hitam2.jpeg'
    },
    {
        id: 6,
        title: 'Folding Gate Merah',
        category: 'folding-gate',
        categoryLabel: 'Folding Gate',
        desc: 'Folding gate warna merah mencolok dengan pelat tebal dan tarikan ringan.',
        img: 'merah.jpeg'
    },
    {
        id: 7,
        title: 'Folding Gate Grey',
        category: 'folding-gate',
        categoryLabel: 'Folding Gate',
        desc: 'Folding gate warna abu-abu netral, tahan lama dan cocok untuk berbagai fasad.',
        img: 'abu.jpeg'
    },
    {
        id: 8,
        title: 'Folding Gate Biru',
        category: 'folding-gate',
        categoryLabel: 'Folding Gate',
        desc: 'Folding gate warna biru solid dengan konstruksi silangan rapi dan awet.',
        img: 'biru.jpeg'
    },
    {
        id: 9,
        title: 'Folding Gate Oranye',
        category: 'folding-gate',
        categoryLabel: 'Folding Gate',
        desc: 'Folding gate kombinasi warna oranye dan hijau sesuai identitas usaha pelanggan.',
        img: 'oranye.jpeg'
    },
    {
        id: 10,
        title: 'Folding Gate Biru Muda',
        category: 'folding-gate',
        categoryLabel: 'Folding Gate',
        desc: 'Folding gate biru muda dengan finishing cat merata dan bukaan mulus.',
        img: 'biru2.jpeg'
    }
];

const SERVICES = [
    {
        id: 'folding-gate',
        title: 'Folding Gate & Pintu Besi',
        summary: 'Pintu lipat ruko dan garasi dengan pilihan warna lengkap (hitam, gold, biru, merah, abu-abu, oranye), rel kuat, dan bukaan ringan.',
        img: 'kuning.jpeg',
        caption: 'Contoh pengerjaan: Folding Gate Gold untuk fasad ruko'
    },
    {
        id: 'kanopi',
        title: 'Kanopi Carport & Teras',
        summary: 'Rangka besi hollow presisi dengan sambungan las penuh dan pengecatan anti karat untuk perlindungan kendaraan dan area teras.',
        img: 'canopy.jpeg',
        caption: 'Contoh pengerjaan: Kanopi Carport Putih minimalis'
    },
    {
        id: 'tralis',
        title: 'Tralis Jendela & Pagar',
        summary: 'Pengaman jendela dan pagar custom mengikuti ukuran kusen serta selera desain minimalis maupun klasik.',
        img: 'hitam2.jpeg',
        caption: 'Contoh pengerjaan: Pemasangan Tralis Jendela besi presisi'
    },
    {
        id: 'konstruksi',
        title: 'Rangka Atap Baja',
        summary: 'Perakitan struktur kuda-kuda dan rangka atap baja bentang lebar untuk gudang, bengkel, maupun bangunan usaha.',
        img: 'rangka.jpeg',
        caption: 'Contoh pengerjaan: Struktur Rangka Atap Baja bentang lebar'
    }
];

let activeProjectList = PROJECTS;
let currentModalIndex = 0;

function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        hamburger.setAttribute('aria-expanded', String(!isHidden));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

function initServiceShowcase() {
    const rows = document.querySelectorAll('[data-service-id]');
    const previewImg = document.getElementById('service-preview-img');
    const previewCaption = document.getElementById('service-preview-caption');
    if (!rows.length || !previewImg || !previewCaption) return;

    const activateService = (id) => {
        const service = SERVICES.find((s) => s.id === id);
        if (!service) return;

        rows.forEach((row) => {
            const isMatch = row.getAttribute('data-service-id') === id;
            row.classList.toggle('active', isMatch);
            row.setAttribute('aria-pressed', String(isMatch));
        });

        if (previewImg.getAttribute('src') !== service.img) {
            previewImg.style.opacity = '0.35';
            previewImg.style.transform = 'scale(1.02)';
            window.setTimeout(() => {
                previewImg.src = service.img;
                previewImg.alt = service.title;
                previewCaption.textContent = service.caption;
                previewImg.style.opacity = '1';
                previewImg.style.transform = 'scale(1)';
            }, 130);
        }
    };

    rows.forEach((row) => {
        row.addEventListener('click', () => activateService(row.getAttribute('data-service-id')));
        row.addEventListener('mouseenter', () => activateService(row.getAttribute('data-service-id')));
    });
}

function createProjectCard(project, index) {
    const card = document.createElement('article');
    card.className = 'project-card reveal-item group cursor-pointer flex flex-col';
    card.style.transitionDelay = `${Math.min(index * 55, 280)}ms`;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Lihat detail ${project.title}`);

    card.innerHTML = `
        <div class="relative aspect-[4/3] overflow-hidden bg-[#090a0c]">
            <img
                src="${project.img}"
                alt="${project.title}"
                loading="lazy"
                class="project-thumb w-full h-full object-cover"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"></div>
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded text-xs font-semibold bg-[#090a0c]/85 text-[#f59e0b] border border-[#343a46]">
                ${project.categoryLabel}
            </span>
            <span class="project-detail-badge absolute bottom-3 right-3 px-3 py-1.5 rounded text-xs font-semibold bg-[#b91c1c] text-[#f4f5f7] inline-flex items-center gap-1.5">
                <i class="fa-solid fa-magnifying-glass-plus text-[11px]"></i> Detail
            </span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
                <h3 class="font-display text-2xl font-bold text-[#f4f5f7] mb-1">${project.title}</h3>
                <p class="text-sm text-[#a1a8b3] leading-relaxed">${project.desc}</p>
            </div>
        </div>
    `;

    const openHandler = () => showProjectModal(index);
    card.addEventListener('click', openHandler);
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openHandler();
        }
    });

    return card;
}

function observeReveals() {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('reveal-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove('reveal-pending');
                    entry.target.classList.add('reveal-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
            el.classList.add('reveal-visible');
        } else {
            el.classList.add('reveal-pending');
            observer.observe(el);
        }
    });
}

function renderProjectsGrid(containerId, list) {
    const container = document.getElementById(containerId);
    if (!container) return;

    activeProjectList = list;
    container.innerHTML = '';

    list.forEach((project, idx) => {
        container.appendChild(createProjectCard(project, idx));
    });

    observeReveals();
}

function initProjectFilters() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    const countLabel = document.getElementById('project-count');
    if (!filterButtons.length) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filtered = filter === 'semua'
                ? PROJECTS
                : PROJECTS.filter((p) => p.category === filter);

            renderProjectsGrid('projects-grid', filtered);

            if (countLabel) {
                countLabel.textContent = `Menampilkan ${filtered.length} proyek`;
            }
        });
    });
}

function updateModalContent() {
    const project = activeProjectList[currentModalIndex];
    if (!project) return;

    const modalImg = document.getElementById('modal-image');
    const modalCat = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalCounter = document.getElementById('modal-counter');
    const modalWa = document.getElementById('modal-wa-link');

    if (modalImg) {
        modalImg.src = project.img;
        modalImg.alt = project.title;
    }
    if (modalCat) modalCat.textContent = project.categoryLabel;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDesc) modalDesc.textContent = project.desc;
    if (modalCounter) {
        modalCounter.textContent = `${currentModalIndex + 1} / ${activeProjectList.length}`;
    }
    if (modalWa) {
        const msg = encodeURIComponent(`Halo Banar Jaya Las, saya tertarik konsultasi untuk model "${project.title}". Bisa dibantu estimasinya?`);
        modalWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    }
}

function showProjectModal(index) {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    currentModalIndex = index;
    updateModalContent();

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

function stepModal(delta) {
    if (!activeProjectList.length) return;
    currentModalIndex = (currentModalIndex + delta + activeProjectList.length) % activeProjectList.length;
    updateModalContent();
}

function initModalEvents() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    const prevBtn = document.getElementById('modal-prev');
    const nextBtn = document.getElementById('modal-next');
    if (prevBtn) prevBtn.addEventListener('click', () => stepModal(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepModal(1));

    document.addEventListener('keydown', (e) => {
        if (modal.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') stepModal(-1);
        if (e.key === 'ArrowRight') stepModal(1);
    });
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nama = document.getElementById('nama')?.value.trim() || '';
        const whatsapp = document.getElementById('whatsapp')?.value.trim() || '';
        const layanan = document.getElementById('layanan')?.value.trim() || 'Umum';
        const pesan = document.getElementById('pesan')?.value.trim() || '';

        const rawMessage =
            `Halo Banar Jaya Las,\n\n` +
            `*Nama:* ${nama}\n` +
            `*No. WA:* ${whatsapp}\n` +
            `*Kebutuhan:* ${layanan}\n\n` +
            `*Pesan:*\n${pesan}\n\n` +
            `Terima kasih.`;

        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(rawMessage)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initServiceShowcase();
    initModalEvents();
    initContactForm();

    if (document.getElementById('featured-projects-grid')) {
        renderProjectsGrid('featured-projects-grid', PROJECTS.slice(0, 6));
    }

    if (document.getElementById('projects-grid')) {
        renderProjectsGrid('projects-grid', PROJECTS);
        initProjectFilters();
    }

    observeReveals();
});
