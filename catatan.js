const inputCatatan =
    document.getElementById("inputCatatan");

const btnSimpanCatatan =
    document.getElementById("btnSimpanCatatan");

const daftarCatatan =
    document.getElementById("daftarCatatan");


// MODAL

const modalEdit =
    document.getElementById("modalEditCatatan");

const inputEdit =
    document.getElementById("inputEditCatatan");

const btnBatalEdit =
    document.getElementById("btnBatalEdit");

const btnSimpanEdit =
    document.getElementById("btnSimpanEdit");


// CATATAN YANG SEDANG DIEDIT

let catatanYangDiedit = null;


// SIMPAN CATATAN BARU

btnSimpanCatatan.addEventListener(
    "click",
    function () {

        const isi =
            inputCatatan.value.trim();

        if (isi === "") {

            alert("Tulis catatan dulu!");

            return;
        }

        buatCatatan(isi);

        inputCatatan.value = "";

    }
);


// BUAT CATATAN

function buatCatatan(isi) {

    const catatan =
        document.createElement("div");

    catatan.className =
        "item-catatan";


    const teks =
        document.createElement("p");

    teks.textContent = isi;


    const tombol =
        document.createElement("div");

    tombol.className =
        "tombol-catatan";


    // EDIT

    const edit =
        document.createElement("button");

    edit.textContent =
        "✏️ Edit";


    edit.addEventListener(
        "click",
        function () {

            catatanYangDiedit =
                catatan;

            inputEdit.value =
                teks.textContent;

            modalEdit.style.display =
                "flex";

            inputEdit.focus();

        }
    );


    // HAPUS

    const hapus =
        document.createElement("button");

    hapus.textContent =
        "🗑️ Hapus";


    hapus.addEventListener(
        "click",
        function () {

            catatan.remove();

        }
    );


    tombol.appendChild(edit);

    tombol.appendChild(hapus);


    catatan.appendChild(teks);

    catatan.appendChild(tombol);


    daftarCatatan.appendChild(catatan);
}


// SIMPAN HASIL EDIT

btnSimpanEdit.addEventListener(
    "click",
    function () {

        const isi =
            inputEdit.value.trim();


        if (isi === "") {

            alert("Catatan tidak boleh kosong!");

            return;
        }


        if (catatanYangDiedit) {

            catatanYangDiedit
                .querySelector("p")
                .textContent = isi;

        }


        modalEdit.style.display =
            "none";

        catatanYangDiedit =
            null;

    }
);


// BATAL EDIT

btnBatalEdit.addEventListener(
    "click",
    function () {

        modalEdit.style.display =
            "none";

        catatanYangDiedit =
            null;

    }
);