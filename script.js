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

function createProjectCard(project, index) {
    const card = document.createElement('article');
    card.className = 'project-card group cursor-pointer flex flex-col';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Lihat detail ${project.title}`);

    card.innerHTML = `
        <div class="relative aspect-[4/3] overflow-hidden bg-[#0b0c0e]">
            <img
                src="${project.img}"
                alt="${project.title}"
                loading="lazy"
                class="project-thumb w-full h-full object-cover"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-wider bg-[#0b0c0e]/85 text-[#f59e0b] border border-[#3a404d]">
                ${project.categoryLabel}
            </span>
            <span class="absolute bottom-3 right-3 px-3 py-1.5 rounded text-xs font-semibold bg-[#dc2626] text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-center gap-1.5">
                <i class="fa-solid fa-magnifying-glass-plus text-[11px]"></i> Detail
            </span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
                <h3 class="font-display text-2xl font-bold tracking-tight text-[#f4f5f7] mb-1.5">${project.title}</h3>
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

function renderProjectsGrid(containerId, list) {
    const container = document.getElementById(containerId);
    if (!container) return;

    activeProjectList = list;
    container.innerHTML = '';

    list.forEach((project, idx) => {
        container.appendChild(createProjectCard(project, idx));
    });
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
    initModalEvents();
    initContactForm();

    if (document.getElementById('featured-projects-grid')) {
        renderProjectsGrid('featured-projects-grid', PROJECTS.slice(0, 6));
    }

    if (document.getElementById('projects-grid')) {
        renderProjectsGrid('projects-grid', PROJECTS);
        initProjectFilters();
    }
});
