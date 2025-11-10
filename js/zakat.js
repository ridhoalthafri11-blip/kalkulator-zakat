var inputGram = document.getElementById("emas-gram");
var tombol = document.getElementById("hitung");
var hasil = document.getElementById("hasil");
var hargaEmasRupiah = 2500000; //Variabel yang menyimpan harga emas per gram (dalam Rupiah).
var historyList = document.getElementById("history");

function muatHistory(){
   let data=localStorage.getItem(`zakatHistory`);
   if(data === null){
    data =[];
   }else{
    data = JSON.parse(data); //mengubah string kembali ke array
   }
   historyList.innerHTML=""; //mengosongkan list history sebelum dimuat ulang
   for (var i=0; i<data.length; i++){
    var li = document.createElement("li");
    li.innerHTML = `<span> ${data[i]} </span>`; //mengisi elemen li dengan teks dari data[i],dibungkus dalam span
    historyList.appendChild(li); //menambahkan elemen li ke dalam historyList
   }
   // LocalStorage hanya bisa menyimpan string, jadi kita harus mengubah array ke string dulu sebelum disimpan
}
function simpanHistory(text){
    let data=localStorage.getItem('zakatHistory');
    if(data === null){
        data =[];
    }else{
        data = JSON.parse(data); 
    }
    data.unshift(text) //Tambahkan teks baru ke awal array (jadi data paling atas / terbaru),
    //Tujuannya:  riwayat terbaru selalu muncul paling atas.    
    if(data.length > 10){
        data = data.slice(0,10); //di potong di 10 data pertama saja
    }
    localStorage.setItem('zakatHistory', JSON.stringify(data)) 
    muatHistory(); //muat ulang riwayat setelah disimpan
    console.log(data);
}
tombol.addEventListener("click", function() {
    var input= inputGram.value.trim(); 
    var emas = parseFloat(input); //Ubah teks jadi angka desimal. 
    var nisab= 85;
    console.log(emas); 
     //TODO : jika input tidak valid, tampilkan pesan eror dan return
    if( input === ""){
        alert("KOSONG!");
        hasil.textContent = "Coba Lagi";
        return;
    };
    //TODO: jika emas < nisab, tampilkan "belum wajib zakat" dan simpan  ke riwayat
    if( emas < nisab){
        hasil.textContent = "Belum Wajib Zakat"
        simpanHistory(`${emas}gram maka "Belum Wajib Zakat"`)
    }else{
        //TODO: hitung zakat = emas*0.025, rupiah = zakat*hargaEmasRupiah
        let zakat = emas*0.025;
        let rupiah = zakat*hargaEmasRupiah
        hasil.textContent = `Wajib Zakat Emas ${zakat}gram atau Rp.${rupiah}`
        simpanHistory(`${emas}gram maka wajib zakat sebesar Rp.${rupiah.toLocaleString()}`)
    }
    console.log(hasil)
    //TODO: kosongkan inputGram setalah proses
    inputGram.value = ""
})
muatHistory();