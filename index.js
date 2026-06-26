let nama   = "Kazuto";
let umur   = 1000;
const kota = "Bringin";

console.log(nama, umur, kota);

console.log( 5 + 3 );
console.log(5 == "5");


document.getElementById("btn-cek").addEventListener("click", function(){

    let. nilai = Number(document,getElementById("input-nilai").value);
    let hasil;

    if (nilai >= 80){
        hasil = "nilai A";
    } else if (nilai >= 70){
        hasil = "nilai B";
    } else {
        hasil = "tidak lulus";
    }


    document.getElementById(hasil-kondisi).innerHTML = hasil;

});

document.getElementById("btn-loop").addEventListener("click", function(){

    let teks = "";

    for (let i = 1; i <= 5; i++){
        teks += "Angka" + i + "<br>";
    }

    document.getElementById("hasil-loop").innerHTML = teks;
});


function sapa(nama) {
    return "halo, " + nama + "!";
}

document.getElementById("btn-alert").addEventListener("click", function(){

    alert("Ini adalah alert");
});

document.getElementById("btn-tulis").addEventListener("click", function(){

    document.getElementById("hasil-output").innerHTML = sapa("Kazuto");
});

document.getElementById("btn-sapa").addEventListener("click", function(){

    let nama = document.getElementById("input-nama").value;

    document.getElementById("hasil-dom").inner = "halo, " + nama + "!";
});

localStorage.setItem("pengguna", "Kazuto");

console.log("localStorage:", localStorage.getItem("pengguna"));