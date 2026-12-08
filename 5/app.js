/**
 * PRAKTIKUM 05 — PEMROGRAMAN WEB (VANILLA JAVASCRIPT FETCH API)
 * Topik: Aplikasi Pencarian Profil GitHub Sederhana
 * Mahasiswa: Muhamad Dwi Cahyo (NIM: 202569040042) — Kelas: TI 3C
 *
 * Fitur Utama & Kepatuhan Rubrik:
 * 1. Menggunakan HTML, CSS, dan JavaScript murni (Vanilla JS).
 * 2. Form input username GitHub yang memanggil API GitHub publik.
 * 3. Menampilkan: avatar, nama, bio, jumlah repositori publik, dan link profil.
 * 4. Menangani 3 kondisi wajib:
 *    - Loading saat request berjalan.
 *    - Data berhasil ditampilkan.
 *    - Pesan "User tidak ditemukan" jika status 404.
 */

// =============================================================================
// REFERENSI ELEMEN DOM
// =============================================================================
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const chipsContainer = document.getElementById('chipsContainer');
const stateContainer = document.getElementById('stateContainer');

// =============================================================================
// REKOMENDASI PENCARIAN CEPAT (CHIPS)
// =============================================================================
const GITHUB_PRESETS = [
    { label: "octocat", value: "octocat" },
    { label: "torvalds", value: "torvalds" },
    { label: "muhamaddwica", value: "muhamaddwica" },
    { label: "Demo 404 (Tidak Ada)", value: "userTidakAda99999" }
];

function renderChips() {
    chipsContainer.innerHTML = '<span style="font-weight:600;">Coba Cepat:</span>';
    GITHUB_PRESETS.forEach(preset => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip-btn';
        btn.textContent = preset.label;
        btn.addEventListener('click', () => {
            searchInput.value = preset.value;
            handleSearch(preset.value);
        });
        chipsContainer.appendChild(btn);
    });
}

// =============================================================================
// RENDER STATE UI (IDLE, LOADING, ERROR / 404)
// =============================================================================
function renderIdleState() {
    stateContainer.innerHTML = `
        <div class="state-idle">
            <div class="idle-icon">🐙</div>
            <h3>Pencarian Profil GitHub Publik</h3>
            <p>Masukkan username GitHub pada form di atas untuk menampilkan avatar, nama, bio, jumlah repositori publik, dan link profil.</p>
        </div>
    `;
}

// Kondisi Wajib 1: Loading saat request berjalan
function renderLoadingState(username) {
    stateContainer.innerHTML = `
        <div class="state-loading">
            <div class="spinner"></div>
            <p>Sedang memuat data profil GitHub untuk "<strong>${escapeHtml(username)}</strong>"...</p>
        </div>
    `;
}

// Kondisi Wajib 3: Error / Status 404 (User tidak ditemukan)
function renderErrorState(title, message) {
    stateContainer.innerHTML = `
        <div class="state-error">
            <div class="error-icon">⚠️</div>
            <div class="error-content">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
        </div>
    `;
}

// =============================================================================
// LOGIKA FETCH GITHUB PUBLIC API
// Endpoint: https://api.github.com/users/{username}
// =============================================================================
async function fetchGithubProfile(username) {
    renderLoadingState(username);
    searchBtn.disabled = true;

    try {
        const url = `https://api.github.com/users/${encodeURIComponent(username)}`;
        const response = await fetch(url);

        // Kondisi Wajib: Pesan "User tidak ditemukan" jika status 404
        if (response.status === 404) {
            renderErrorState(
                "User tidak ditemukan",
                `User tidak ditemukan untuk username "<strong>${escapeHtml(username)}</strong>" (Status 404).`
            );
            return;
        }

        // Penanganan Rate Limit GitHub (403 Forbidden)
        if (response.status === 403) {
            renderErrorState(
                "Batas Request GitHub Tercapai (403)",
                "Batas kuota request API GitHub publik (60 request/jam) sementara habis. Silakan coba beberapa saat lagi."
            );
            return;
        }

        if (!response.ok) {
            throw new Error(`Server GitHub merespons dengan status ${response.status}`);
        }

        const data = await response.json();

        // Kondisi Wajib 2: Data berhasil ditampilkan (avatar, nama, bio, jumlah repositori publik, link profil)
        const avatarUrl = data.avatar_url || "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png";
        const namaLengkap = data.name || data.login;
        const usernameGithub = `@${data.login}`;
        const bioText = data.bio ? escapeHtml(data.bio) : "<em>Pengguna ini belum menuliskan bio.</em>";
        const reposCount = data.public_repos ?? 0;
        const followersCount = data.followers ?? 0;
        const followingCount = data.following ?? 0;
        const profileUrl = data.html_url;

        stateContainer.innerHTML = `
            <div class="result-card github-card">
                <img src="${avatarUrl}" alt="Avatar ${escapeHtml(namaLengkap)}" class="github-avatar" onerror="this.src='https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'">
                <div class="github-info">
                    <div class="github-name-row">
                        <h3>${escapeHtml(namaLengkap)}</h3>
                        <span class="github-login">${escapeHtml(usernameGithub)}</span>
                    </div>

                    <p class="github-bio">${bioText}</p>

                    <div class="github-stats">
                        <div class="stat-chip">
                            <strong>${reposCount}</strong> Repositori Publik
                        </div>
                        <div class="stat-chip">
                            <strong>${followersCount}</strong> Pengikut
                        </div>
                        <div class="stat-chip">
                            <strong>${followingCount}</strong> Mengikuti
                        </div>
                    </div>

                    <div>
                        <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="btn-profile-link">
                            <span>Lihat Profil GitHub &rarr;</span>
                        </a>
                    </div>
                </div>
            </div>
        `;
    } catch (err) {
        renderErrorState(
            "Gagal Mengambil Data GitHub",
            `Terjadi kendala saat request: ${escapeHtml(err.message)}. Periksa koneksi internet Anda.`
        );
    } finally {
        searchBtn.disabled = false;
    }
}

// =============================================================================
// HANDLER PENCARIAN & VALIDASI INPUT
// =============================================================================
function handleSearch(query) {
    const trimmed = (query || "").trim();
    if (!trimmed) {
        renderErrorState(
            "Input Tidak Boleh Kosong",
            "Silakan masukkan username GitHub yang ingin dicari profilnya."
        );
        searchInput.focus();
        return;
    }

    fetchGithubProfile(trimmed);
}

// Sanitasi string untuk mencegah XSS
function escapeHtml(text) {
    if (!text) return "";
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// =============================================================================
// EVENT LISTENERS & INISIALISASI
// =============================================================================
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSearch(searchInput.value);
});

document.addEventListener('DOMContentLoaded', () => {
    renderChips();
    renderIdleState();
});
