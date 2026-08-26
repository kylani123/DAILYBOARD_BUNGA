function simpanData(nama, data) {

    localStorage.setItem(
        nama,
        JSON.stringify(data)
    );

}


function ambilData(nama) {

    const data =
        localStorage.getItem(nama);

    if (data === null) {
        return null;
    }

    try {

        return JSON.parse(data);

    } catch {

        return data;

    }

}