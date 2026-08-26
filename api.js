// API CUACA

async function cariCuaca(namaKota) {

    try {

        // Cari lokasi berdasarkan nama kota
        const lokasiResponse = await fetch(
            "https://geocoding-api.open-meteo.com/v1/search" +
            "?name=" + encodeURIComponent(namaKota) +
            "&count=1" +
            "&language=id" +
            "&format=json"
        );

        if (!lokasiResponse.ok) {
            throw new Error("Gagal mencari kota");
        }

        const lokasiData = await lokasiResponse.json();

        if (
            !lokasiData.results ||
            lokasiData.results.length === 0
        ) {
            return null;
        }

        const kota = lokasiData.results[0];


        // Ambil cuaca berdasarkan koordinat kota
        const cuacaResponse = await fetch(
            "https://api.open-meteo.com/v1/forecast" +
            "?latitude=" + kota.latitude +
            "&longitude=" + kota.longitude +
            "&current=" +
            "temperature_2m," +
            "relative_humidity_2m," +
            "apparent_temperature," +
            "weather_code," +
            "wind_speed_10m" +
            "&timezone=auto"
        );

        if (!cuacaResponse.ok) {
            throw new Error("Gagal mengambil data cuaca");
        }

        const cuacaData = await cuacaResponse.json();

        const cuaca = cuacaData.current;


        // Kembalikan data
        return {
            nama: kota.name,
            negara: kota.country || "",

            suhu: cuaca.temperature_2m,

            terasa: cuaca.apparent_temperature,

            kelembapan:
                cuaca.relative_humidity_2m,

            angin:
                cuaca.wind_speed_10m,

            kode:
                cuaca.weather_code,

            waktu:
                cuaca.time
        };


    } catch (error) {

        console.error("Error cuaca:", error);

        return null;
    }
}


// KONDISI CUACA

function kondisiCuaca(kode) {

    if (kode === 0)
        return "Cerah";

    if (kode === 1 || kode === 2)
        return "Cerah Berawan";

    if (kode === 3)
        return "Berawan";

    if (kode === 45 || kode === 48)
        return "Berkabut";

    if (kode >= 51 && kode <= 57)
        return "Gerimis";

    if (kode >= 61 && kode <= 67)
        return "Hujan";

    if (kode >= 71 && kode <= 77)
        return "Salju";

    if (kode >= 80 && kode <= 82)
        return "Hujan Deras";

    if (kode >= 95)
        return "Badai Petir";

    return "Tidak diketahui";
}


// ICON CUACA

function iconCuaca(kode) {

    if (kode === 0)
        return "☀️";

    if (kode === 1 || kode === 2)
        return "🌤️";

    if (kode === 3)
        return "☁️";

    if (kode === 45 || kode === 48)
        return "🌫️";

    if (kode >= 51 && kode <= 67)
        return "🌧️";

    if (kode >= 71 && kode <= 77)
        return "❄️";

    if (kode >= 80 && kode <= 82)
        return "🌧️";

    if (kode >= 95)
        return "⛈️";

    return "🌤️";
}


// HUBUNGKAN DENGAN HTML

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


    // Loading
    hasilCuaca.innerHTML = `
        <p class="weather-loading">
            🔍 Mencari cuaca ${namaKota}...
        </p>
    `;


    // Ambil data
    const data =
        await cariCuaca(namaKota);


    // Kalau kota tidak ditemukan
    if (!data) {

        hasilCuaca.innerHTML = `
            <p class="weather-error">
                ❌ Kota "${namaKota}" tidak ditemukan.
            </p>
        `;

        return;
    }


    // Tampilkan data
    hasilCuaca.innerHTML = `

        <div class="weather-location">

            <div>

                <span>LOKASI</span>

                <h3>${data.nama}</h3>

                <p>${data.negara}</p>

            </div>

            <div class="weather-big-icon">
                ${iconCuaca(data.kode)}
            </div>

        </div>


        <div class="weather-temperature">
            ${Math.round(data.suhu)}°C
        </div>


        <div class="weather-condition">
            ${kondisiCuaca(data.kode)}
        </div>


        <div class="weather-info">

            <div>
                <span>TERASA</span>
                <b>${Math.round(data.terasa)}°C</b>
            </div>

            <div>
                <span>LEMBAP</span>
                <b>${data.kelembapan}%</b>
            </div>

            <div>
                <span>ANGIN</span>
                <b>${Math.round(data.angin)} km/j</b>
            </div>

        </div>
    `;
}


// TOMBOL CARI

btnCariCuaca.addEventListener(
    "click",
    tampilkanCuaca
);


// TEKAN ENTER

inputKota.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            tampilkanCuaca();
        }

    }
);