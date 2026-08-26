// DATA TUGAS

let daftarTugas = JSON.parse(
    localStorage.getItem("daftarTugas")
) || [];


// ELEMENT

const daftarTugasElement =
    document.getElementById("daftarTugas");

const jumlahTugas =
    document.getElementById("jumlahTugas");

const cariTugas =
    document.getElementById("cariTugas");

const btnTambah =
    document.getElementById("btnTambah");

const btnSemua =
    document.getElementById("btnSemua");

const btnSelesai =
    document.getElementById("btnSelesai");

const btnBelumSelesai =
    document.getElementById("btnBelumSelesai");


// FILTER YANG SEDANG DIPILIH

let filterSekarang = "semua";


// SIMPAN TUGAS

function simpanTugas() {

    localStorage.setItem(
        "daftarTugas",
        JSON.stringify(daftarTugas)
    );

}


// CARI TUGAS

function cariData(kata) {

    return daftarTugas.filter(
        tugas =>
            tugas.nama
                .toLowerCase()
                .includes(
                    kata.toLowerCase()
                )
    );

}


// FILTER TUGAS

function filterTugas(data) {

    if (filterSekarang === "selesai") {

        return data.filter(
            tugas => tugas.selesai === true
        );

    }


    if (filterSekarang === "belum") {

        return data.filter(
            tugas => tugas.selesai === false
        );

    }


    return data;

}


// UPDATE TOMBOL FILTER

function updateTombolFilter() {

    btnSemua.classList.remove("aktif");

    btnSelesai.classList.remove("aktif");

    btnBelumSelesai.classList.remove("aktif");


    if (filterSekarang === "semua") {

        btnSemua.classList.add("aktif");

    }


    if (filterSekarang === "selesai") {

        btnSelesai.classList.add("aktif");

    }


    if (filterSekarang === "belum") {

        btnBelumSelesai.classList.add("aktif");

    }

}


// TAMPILKAN TUGAS

function tampilkanTugas(data = daftarTugas) {

    daftarTugasElement.innerHTML = "";


    // jumlah semua tugas

    jumlahTugas.textContent =
        daftarTugas.length + " tugas";


    // FILTER

    const dataFilter =
        filterTugas(data);


    // JIKA TIDAK ADA TUGAS

    if (dataFilter.length === 0) {

        daftarTugasElement.innerHTML = `
            <p style="
                color:#999;
                font-size:13px;
                padding:10px 0;
            ">
                Belum ada tugas.
            </p>
        `;

        return;

    }


    // TAMPILKAN SATU-SATU

    dataFilter.forEach((tugas) => {

        const item =
            document.createElement("div");


        item.className =
            "item-tugas";


        item.draggable = true;


        item.dataset.id =
            tugas.id;


        // NAMA TUGAS

        const nama =
            document.createElement("span");


        nama.textContent =
            tugas.nama;


        nama.className =
            "nama-tugas";


        // JIKA SELESAI

        if (tugas.selesai) {

            nama.classList.add(
                "selesai"
            );

        }


        // KLIK NAMA

        nama.addEventListener(
            "click",
            function () {

                tugas.selesai =
                    !tugas.selesai;


                simpanTugas();


                tampilkanTugas(
                    cariTugas.value
                        ? cariData(cariTugas.value)
                        : daftarTugas
                );

            }
        );


        // BAGIAN TOMBOL

        const tombol =
            document.createElement("div");


        tombol.className =
            "tombol-tugas";


        // EDIT

        const edit =
            document.createElement("button");


        edit.className =
            "edit";


        edit.textContent =
            "✏️";


        edit.title =
            "Edit tugas";


        edit.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();


                const namaBaru =
                    prompt(
                        "Edit tugas:",
                        tugas.nama
                    );


                if (
                    namaBaru !== null &&
                    namaBaru.trim() !== ""
                ) {

                    tugas.nama =
                        namaBaru.trim();


                    simpanTugas();


                    tampilkanTugas(
                        cariTugas.value
                            ? cariData(cariTugas.value)
                            : daftarTugas
                    );

                }

            }
        );


        // HAPUS

        const hapus =
            document.createElement("button");


        hapus.className =
            "hapus";


        hapus.textContent =
            "🗑️";


        hapus.title =
            "Hapus tugas";


        hapus.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();


                const yakin =
                    confirm(
                        "Hapus tugas ini?"
                    );


                if (yakin) {

                    daftarTugas =
                        daftarTugas.filter(
                            item =>
                                item.id !== tugas.id
                        );


                    simpanTugas();


                    tampilkanTugas(
                        cariTugas.value
                            ? cariData(cariTugas.value)
                            : daftarTugas
                    );

                }

            }
        );


        // MASUKKAN TOMBOL

        tombol.appendChild(edit);

        tombol.appendChild(hapus);


        // MASUKKAN KE ITEM

        item.appendChild(nama);

        item.appendChild(tombol);


        // DRAG START

        item.addEventListener(
            "dragstart",
            function () {

                item.classList.add(
                    "dragging"
                );

            }
        );


        // DRAG END

        item.addEventListener(
            "dragend",
            function () {

                item.classList.remove(
                    "dragging"
                );

            }
        );


        // DRAG OVER

        item.addEventListener(
            "dragover",
            function (event) {

                event.preventDefault();

            }
        );


        // DROP

        item.addEventListener(
            "drop",
            function (event) {

                event.preventDefault();


                const dragging =
                    document.querySelector(
                        ".dragging"
                    );


                if (!dragging) {
                    return;
                }


                const draggedId =
                    Number(
                        dragging.dataset.id
                    );


                const targetId =
                    Number(
                        item.dataset.id
                    );


                if (
                    draggedId === targetId
                ) {

                    return;

                }


                const posisiAwal =
                    daftarTugas.findIndex(
                        t =>
                            t.id === draggedId
                    );


                const posisiTujuan =
                    daftarTugas.findIndex(
                        t =>
                            t.id === targetId
                    );


                const tugasDipindah =
                    daftarTugas.splice(
                        posisiAwal,
                        1
                    )[0];


                daftarTugas.splice(
                    posisiTujuan,
                    0,
                    tugasDipindah
                );


                simpanTugas();


                tampilkanTugas(
                    cariTugas.value
                        ? cariData(cariTugas.value)
                        : daftarTugas
                );

            }
        );


        daftarTugasElement.appendChild(
            item
        );

    });

}


// TOMBOL SEMUA

btnSemua.addEventListener(
    "click",
    function () {

        filterSekarang =
            "semua";


        updateTombolFilter();


        tampilkanTugas(
            cariTugas.value
                ? cariData(cariTugas.value)
                : daftarTugas
        );

    }
);


// TOMBOL SELESAI

btnSelesai.addEventListener(
    "click",
    function () {

        filterSekarang =
            "selesai";


        updateTombolFilter();


        tampilkanTugas(
            cariTugas.value
                ? cariData(cariTugas.value)
                : daftarTugas
        );

    }
);


// TOMBOL BELUM SELESAI

btnBelumSelesai.addEventListener(
    "click",
    function () {

        filterSekarang =
            "belum";


        updateTombolFilter();


        tampilkanTugas(
            cariTugas.value
                ? cariData(cariTugas.value)
                : daftarTugas
        );

    }
);


// TAMBAH TUGAS

btnTambah.addEventListener(
    "click",
    function () {

        const nama =
            prompt(
                "Masukkan nama tugas:"
            );


        if (
            nama !== null &&
            nama.trim() !== ""
        ) {

            const tugasBaru = {

                id: Date.now(),

                nama: nama.trim(),

                selesai: false

            };


            daftarTugas.push(
                tugasBaru
            );


            simpanTugas();


            tampilkanTugas(
                cariTugas.value
                    ? cariData(cariTugas.value)
                    : daftarTugas
            );

        }

    }
);


// PENCARIAN

cariTugas.addEventListener(
    "input",
    function () {

        const hasil =
            cariData(
                cariTugas.value
            );


        tampilkanTugas(
            hasil
        );

    }
);


// TAMPILKAN PERTAMA KALI

updateTombolFilter();

tampilkanTugas();