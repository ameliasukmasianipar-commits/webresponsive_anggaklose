/* =====================================
   DATA MODAL INFORMASI
===================================== */

const infoModal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

const infoContents = {

    kurikulum: {
        title: 'Kurikulum Jurusan RPL SMKN 9 Medan',
        html: `
            <span class="info-badge">Kurikulum Merdeka & Sinkronisasi Industri</span>

            <p>
                Program keahlian Rekayasa Perangkat Lunak (RPL)
                dirancang untuk membekali siswa dengan kompetensi
                perancangan, pengembangan, pengujian, dan pemeliharaan aplikasi.
            </p>

            <h4>Mata Pelajaran Kejuruan Utama</h4>
            <ul>
                <li><b>Dasar-Dasar PPLG (Kelas X):</b>
                Proses bisnis perangkat lunak, pemrograman terstruktur,
                basis data dasar, dan K3LH.</li>

                <li><b>Pemrograman Web & Perangkat Bergerak:</b>
                HTML5, CSS3, JavaScript, PHP/REST API,
                dan pengembangan aplikasi web.</li>

                <li><b>Pemrograman Berorientasi Objek:</b>
                Class, object, inheritance, polymorphism,
                dan arsitektur kode.</li>

                <li><b>Basis Data Lanjut:</b>
                Relasi tabel, normalisasi, SQL, indexing,
                dan keamanan data.</li>

                <li><b>Produk Kreatif & Kewirausahaan:</b>
                Manajemen proyek, dokumentasi,
                dan peluncuran produk digital.</li>
            </ul>
        `
    },

    modul: {
        title: 'Modul Pemrograman Web Lanjut',
        html: `
            <span class="info-badge">Materi Praktikum Kelas XI & XII</span>

            <p>
                Pilih modul di bawah ini untuk melihat
                ringkasan kompetensi praktikum:
            </p>

            <div class="modul-item">
                <div>
                    <b>Modul 1: Layout Responsif</b><br>
                    <small>Flexbox, CSS Grid, dan tampilan adaptif.</small>
                </div>
                <button class="modul-btn"
                    onclick="showModule(1)">Buka</button>
            </div>

            <div class="modul-item">
                <div>
                    <b>Modul 2: Manipulasi DOM</b><br>
                    <small>Event JavaScript, modal, dan komponen dinamis.</small>
                </div>
                <button class="modul-btn"
                    onclick="showModule(2)">Buka</button>
            </div>

            <div class="modul-item">
                <div>
                    <b>Modul 3: Integrasi Data</b><br>
                    <small>JSON, localStorage, dan API.</small>
                </div>
                <button class="modul-btn"
                    onclick="showModule(3)">Buka</button>
            </div>

            <div class="modul-item">
                <div>
                    <b>Modul 4: Portofolio Web</b><br>
                    <small>Git, pengujian, dan deployment.</small>
                </div>
                <button class="modul-btn"
                    onclick="showModule(4)">Buka</button>
            </div>
        `
    },

    lab: {
        title: 'Daftar Laboratorium Jurusan RPL',
        html: `
            <span class="info-badge">Fasilitas Praktikum Siswa</span>

            <p>
                Kegiatan praktikum dilaksanakan terjadwal
                pada hari Senin–Jumat (07.30–15.00 WIB).
            </p>

            <table class="modal-table">
                <thead>
                    <tr>
                        <th>Nama Lab</th>
                        <th>Fokus Penggunaan</th>
                        <th>Kelengkapan</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td><b>Lab RPL 1</b></td>
                        <td>Web, UI/UX, dan Basis Data</td>
                        <td>PC, proyektor, jaringan internet</td>
                    </tr>

                    <tr>
                        <td><b>Lab RPL 2</b></td>
                        <td>Pemrograman Lanjut dan Uji LSP</td>
                        <td>PC praktikum dan perangkat pengujian</td>
                    </tr>

                    <tr>
                        <td><b>Lab Hardware</b></td>
                        <td>Perakitan dan Jaringan Dasar</td>
                        <td>Komponen PC dan perangkat jaringan</td>
                    </tr>
                </tbody>
            </table>
        `
    },

    'pkl-lsp': {
        title: 'Informasi PKL & Uji Kompetensi LSP',
        html: `
            <span class="info-badge">Kesiapan Kerja & Sertifikasi</span>

            <h4>Praktik Kerja Lapangan (PKL)</h4>
            <ul>
                <li>Melatih penerapan keterampilan di dunia industri
                atau instansi mitra.</li>

                <li>Menyusun jurnal kegiatan harian
                dan laporan hasil PKL.</li>
            </ul>

            <h4>Uji Kompetensi Keahlian / LSP</h4>
            <ul>
                <li><b>Portofolio:</b> Siapkan 2–3 proyek web responsif.</li>

                <li><b>Demonstrasi:</b> Pastikan fitur aplikasi berjalan
                dan pahami alur kerja program.</li>

                <li><b>Administrasi:</b> Periksa jadwal asesmen,
                kartu peserta, dan perlengkapan praktikum.</li>
            </ul>
        `
    }
};


/* =====================================
   FUNGSI MODAL
===================================== */

function openInfoModal(key) {

    const data = infoContents[key];

    if (!data) return;

    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.html;

    infoModal.classList.add('active');
    infoModal.setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';
}

function closeInfoModal() {

    infoModal.classList.remove('active');
    infoModal.setAttribute('aria-hidden', 'true');

    document.body.style.overflow = '';
}

function closeModalOnBackdrop(event) {

    if (event.target === infoModal) {
        closeInfoModal();
    }
}

function showHome() {

    closeInfoModal();

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function showSchedule() {

    modalTitle.textContent = 'Jadwal Praktikum RPL';

    modalBody.innerHTML = `
        <span class="info-badge">Jadwal Kegiatan Praktikum</span>

        <h4>Hari Praktikum</h4>
        <p>Senin – Jumat</p>

        <h4>Jam Kegiatan</h4>
        <p>07.30 – 15.00 WIB</p>

        <p>
            Kegiatan praktikum dilaksanakan dengan
            pendampingan guru produktif dan teknisi laboratorium.
        </p>
    `;

    infoModal.classList.add('active');
    infoModal.setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';
}


/* =====================================
   DETAIL MODUL
===================================== */

function showModule(number) {

    const modules = {

        1: {
            title: 'Modul 1: Layout Responsif',
            description: `
                <p>Mempelajari pembuatan layout website
                menggunakan Flexbox dan CSS Grid.</p>

                <h4>Materi:</h4>
                <ul>
                    <li>Display Flex</li>
                    <li>CSS Grid</li>
                    <li>Media Query</li>
                    <li>Responsive Design</li>
                </ul>
            `
        },

        2: {
            title: 'Modul 2: Manipulasi DOM',
            description: `
                <p>Mempelajari cara membuat halaman website
                menjadi interaktif menggunakan JavaScript.</p>

                <h4>Materi:</h4>
                <ul>
                    <li>DOM Selection</li>
                    <li>Event Listener</li>
                    <li>ClassList</li>
                    <li>Manipulasi Elemen HTML</li>
                </ul>
            `
        },

        3: {
            title: 'Modul 3: Integrasi Data',
            description: `
                <p>Mempelajari pengolahan dan penyimpanan data
                pada aplikasi web.</p>

                <h4>Materi:</h4>
                <ul>
                    <li>JSON</li>
                    <li>LocalStorage</li>
                    <li>Fetch API</li>
                    <li>Pengolahan Data</li>
                </ul>
            `
        },

        4: {
            title: 'Modul 4: Portofolio Web',
            description: `
                <p>Mempelajari proses publikasi
                dan pengembangan portofolio website.</p>

                <h4>Materi:</h4>
                <ul>
                    <li>Git dan GitHub</li>
                    <li>Deployment</li>
                    <li>Pengujian Website</li>
                    <li>Dokumentasi Proyek</li>
                </ul>
            `
        }
    };

    const selected = modules[number];

    if (!selected) return;

    modalTitle.textContent = selected.title;
    modalBody.innerHTML = selected.description;
}


/* =====================================
   CHATBOT ASISTEN AI
===================================== */

const chatBox = document.getElementById('aiChatBox');
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const chatForm = document.getElementById('chatForm');


/* BUKA DAN TUTUP CHATBOT */

function toggleChat() {

    chatBox.classList.toggle('active');

    if (chatBox.classList.contains('active')) {
        userInput.focus();
    }
}


/* QUICK REPLY */

function sendQuickReply(text) {

    userInput.value = text;

    sendMessage();
}


/* KIRIM PESAN */

function sendMessage() {

    const text = userInput.value.trim();

    if (!text) return;

    appendMessage(text, 'user');

    userInput.value = '';

    setTimeout(() => {

        const reply = getAIResponse(text);

        appendMessage(reply, 'bot');

    }, 400);
}


/* FORM CHAT */

chatForm.addEventListener('submit', function(event) {

    event.preventDefault();

    sendMessage();

});


/* TAMBAH PESAN */

function appendMessage(text, sender) {

    const msgDiv = document.createElement('div');

    msgDiv.classList.add('msg', sender);

    if (sender === 'user') {

        // Pesan pengguna ditampilkan sebagai teks biasa.
        msgDiv.textContent = text;

    } else {

        // Respons bot menggunakan HTML yang sudah ditentukan.
        msgDiv.innerHTML = text;

    }

    chatMessages.appendChild(msgDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


/* =====================================
   RESPONS CHATBOT
===================================== */

function getAIResponse(input) {

    const q = input.toLowerCase();

    // SAPAAN
    if (
        q.includes('halo') ||
        q.includes('hai') ||
        q.includes('pagi') ||
        q.includes('siang') ||
        q.includes('sore') ||
        q.includes('malam')
    ) {

        return `
            Halo! Selamat datang di Portal RPL SMKN 9 Medan.
            Mau mencari informasi apa hari ini?
        `;
    }


    // KURIKULUM
    if (
        q.includes('kurikulum') ||
        q.includes('mapel') ||
        q.includes('pelajaran')
    ) {

        return `
            <b>Kurikulum RPL</b><br>
            Mencakup Dasar PPLG, Pemrograman Web,
            PBO, Basis Data, dan PKK.
            Klik menu <b>Kurikulum</b> untuk informasi lengkap.
        `;
    }


    // MODUL
    if (
        q.includes('modul') ||
        q.includes('web') ||
        q.includes('html') ||
        q.includes('css') ||
        q.includes('javascript') ||
        q.includes('coding') ||
        q.includes('js')
    ) {

        return `
            <b>Modul Pemrograman Web Lanjut</b><br>
            Materi yang dipelajari meliputi:
            <br>• HTML dan CSS
            <br>• Flexbox dan CSS Grid
            <br>• JavaScript dan DOM
            <br>• JSON dan API
            <br>• Deployment website
            <br><br>
            Buka menu <b>Modul Pemrograman Web</b>
            untuk melihat detailnya.
        `;
    }


    // LAB
    if (
        q.includes('lab') ||
        q.includes('ruang')
    ) {

        return `
            <b>Daftar Laboratorium RPL:</b>
            <br>• Lab RPL 1: Web, UI/UX, dan Basis Data.
            <br>• Lab RPL 2: Pemrograman Lanjut dan Uji LSP.
            <br>• Lab Hardware: Perakitan dan Jaringan Dasar.
        `;
    }


    // PKL DAN LSP
    if (
        q.includes('pkl') ||
        q.includes('lsp') ||
        q.includes('ujian') ||
        q.includes('asesmen') ||
        q.includes('portofolio')
    ) {

        return `
            <b>Informasi PKL & LSP</b><br>
            Persiapkan portofolio web responsif,
            dokumentasi proyek, jurnal PKL,
            dan kelengkapan administrasi asesmen.
            <br><br>
            Klik menu <b>Info PKL & LSP</b>
            untuk informasi lebih lanjut.
        `;
    }


    // JADWAL
    if (
        q.includes('jadwal') ||
        q.includes('praktikum')
    ) {

        return `
            <b>Jadwal Praktikum RPL</b><br>
            Senin – Jumat<br>
            Pukul 07.30 – 15.00 WIB.
        `;
    }


    // PROYEK
    if (
        q.includes('proyek') ||
        q.includes('karya') ||
        q.includes('produk')
    ) {

        return `
            <b>Proyek Kelas XII RPL:</b>
            <br>• Aplikasi Inventaris QR
            <br>• Portal CBT Online
            <br>• E-Katalog Produk PKK
            <br>• Proyek Website Sekolah
            <br>• Belajar Coding
            <br>• Inovasi Teknologi Digital
        `;
    }


    // KONTAK
    if (
        q.includes('kontak') ||
        q.includes('email')
    ) {

        return `
            Kontak jurusan RPL SMKN 9 Medan:
            <br><b>rpl@smkn9medan.sch.id</b>
        `;
    }


    // IDENTITAS
    if (
        q.includes('rpl') ||
        q.includes('jurusan') ||
        q.includes('pplg')
    ) {

        return `
            <b>Rekayasa Perangkat Lunak (RPL)</b>
            merupakan bidang keahlian yang mempelajari
            perancangan, pembuatan, pengujian,
            dan pemeliharaan perangkat lunak.
        `;
    }


    // JAWABAN DEFAULT
    return `
        Maaf, saya belum memahami pertanyaan tersebut.

        <br><br>Saya bisa membantu memberikan informasi tentang:
        <br>• Kurikulum RPL
        <br>• Modul Pemrograman Web
        <br>• Daftar Laboratorium
        <br>• Informasi PKL & LSP
        <br>• Jadwal Praktikum
        <br>• Proyek Siswa
    `;
}


/* =====================================
   TOMBOL ESCAPE
===================================== */

document.addEventListener('keydown', function(event) {

    if (event.key === 'Escape') {

        closeInfoModal();

        if (chatBox.classList.contains('active')) {
            chatBox.classList.remove('active');
        }

    }

});