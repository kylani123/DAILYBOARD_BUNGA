// ELEMENT

const btnTambah =
    document.getElementById("btnTambah");

const btnSimpanCatatan =
    document.getElementById("btnSimpanCatatan");

const inputCatatan =
    document.getElementById("inputCatatan");

const btnTema =
    document.getElementById("btnTema");

const cariTugas =
    document.getElementById("cariTugas");


// TUGAS

tampilkanTugas();


btnTambah.addEventListener("click", function () {

    const nama =
        prompt("Masukkan nama tugas:");

    if (
        nama === null ||
        nama.trim() === ""
    ) {
        return;
    }

    tambahTugas(nama);

    tampilkanTugas();
});


// CATATAN

inputCatatan.value =
    ambilCatatan();


btnSimpanCatatan.addEventListener(
    "click",
    function () {

        simpanCatatan(
            inputCatatan.value
        );

        alert(
            "Catatan berhasil disimpan!"
        );

    }
);


// DARK / LIGHT MODE

function aturTema() {

    const tema =
        localStorage.getItem("tema");

    if (tema === "dark") {

        document.body.classList.add("dark");

        btnTema.textContent = "☀️";

    } else {

        document.body.classList.remove("dark");

        btnTema.textContent = "🌙";

    }
}


// Jalankan saat halaman dibuka
aturTema();


// Tombol tema
btnTema.addEventListener(
    "click",
    function () {

        if (
            document.body.classList.contains("dark")
        ) {

            document.body.classList.remove("dark");

            localStorage.setItem(
                "tema",
                "light"
            );

            btnTema.textContent = "🌙";

        } else {

            document.body.classList.add("dark");

            localStorage.setItem(
                "tema",
                "dark"
            );

            btnTema.textContent = "☀️";

        }

    }
);


// DEBOUNCE

function debounce(func, waktu) {

    let timer;

    return function () {

        clearTimeout(timer);

        timer = setTimeout(
            func,
            waktu
        );

    };

}


// PENCARIAN TUGAS

function cariData() {

    const kata =
        cariTugas.value
            .toLowerCase()
            .trim();


    if (kata === "") {

        tampilkanTugas();

        return;

    }


    const hasil =
        daftarTugas.filter(
            function (tugas) {

                // Kalau tugas berupa object
                if (
                    typeof tugas === "object"
                ) {

                    return tugas.nama
                        .toLowerCase()
                        .includes(kata);

                }


                // Kalau tugas berupa text
                return tugas
                    .toLowerCase()
                    .includes(kata);

            }
        );


    tampilkanTugas(hasil);

}


// Debounce 300ms
const cariDenganDebounce =
    debounce(
        cariData,
        300
    );


cariTugas.addEventListener(
    "input",
    cariDenganDebounce
);


// CUACA

const inputKota =
    document.getElementById("inputKota");

const btnCariCuaca =
    document.getElementById("btnCariCuaca");

const hasilCuaca =
    document.getElementById("hasilCuaca");


// TAMPILKAN CUACA

async function tampilkanCuaca() {

    const namaKota =
        inputKota.value.trim();


    if (namaKota === "") {

        hasilCuaca.innerHTML = `
            <p class="weather-error">
                Masukkan nama kota terlebih dahulu.
            </p>
        `;

        return;
    }


    hasilCuaca.innerHTML = `
        <p class="weather-loading">
            🔍 Sedang mencari cuaca...
        </p>
    `;


    try {

        const data =
            await cariCuaca(namaKota);


        if (data === null) {

            hasilCuaca.innerHTML = `
                <p class="weather-error">
                    ❌ Kota "${namaKota}" tidak ditemukan.
                </p>
            `;

            return;
        }


        const kondisi =
            kondisiCuaca(data.kode);


        const icon =
            iconCuaca(data.kode);


        hasilCuaca.innerHTML = `

            <div class="weather-location">

                <div>

                    <span>LOKASI</span>

                    <h3>
                        ${data.nama}
                    </h3>

                    <p>
                        ${data.negara}
                    </p>

                </div>


                <div class="weather-big-icon">

                    ${icon}

                </div>

            </div>


            <div class="weather-temperature">

                ${Math.round(data.suhu)}°C

            </div>


            <div class="weather-condition">

                ${kondisi}

            </div>


            <div class="weather-info">

                <div>

                    <span>TERASA</span>

                    <b>
                        ${Math.round(data.terasa)}°C
                    </b>

                </div>


                <div>

                    <span>LEMBAP</span>

                    <b>
                        ${data.kelembapan}%
                    </b>

                </div>


                <div>

                    <span>ANGIN</span>

                    <b>
                        ${Math.round(data.angin)} km/j
                    </b>

                </div>

            </div>

        `;


    } catch (error) {

        console.error(error);

        hasilCuaca.innerHTML = `
            <p class="weather-error">
                ❌ Terjadi kesalahan saat
                mengambil data cuaca.
            </p>
        `;

    }

}


// TOMBOL CARI CUACA

btnCariCuaca.addEventListener(
    "click",
    tampilkanCuaca
);


// ENTER DI PENCARIAN CUACA

inputKota.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            tampilkanCuaca();

        }

    }
);

// FILTER TUGAS

tombolSemua.addEventListener("click", function() {

    renderTugas("semua");

});


tombolSelesai.addEventListener("click", function() {

    renderTugas("selesai");

});


tombolBelum.addEventListener("click", function() {

    renderTugas("belum");

});