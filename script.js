
console.log("--- Görev 1: Fonksiyon Tanımlama ---");


function kareAl(sayi) {
    const sonuc = sayi * sayi;
    console.log(`${sayi}'in karesi: ${sonuc}`);
    return sonuc;
}
kareAl(5);


function faktoriyel(sayi) {
    let sonuc = 1;
    for (let i = 1; i <= sayi; i++) {
        sonuc *= i;
    }
    console.log(`${sayi}! = ${sonuc}`);
    return sonuc;
}
faktoriyel(5);


function ciftMi(sayi) {
    const durum = sayi % 2 === 0;
    console.log(`${sayi} çift sayıdır: ${durum}`);
    return durum;
}
ciftMi(4);



console.log("\n--- Görev 2: Ok Fonksiyonları ---");


const toplama = (a, b) => a + b;
console.log(`toplama(8, 12) → ${toplama(8, 12)}`);


const carpma = (a, b) => a * b;
console.log(`carpma(6, 7) → ${carpma(6, 7)}`);


const buyuklukKontrol = (sayi1, sayi2) => sayi1 > sayi2 ? sayi1 : sayi2;
console.log(`buyuklukKontrol(15, 8) → ${buyuklukKontrol(15, 8)}`);



console.log("\n--- Görev 3: Dizi Yöntemleri (map & filter) ---");
const sayilar = [3, 7, 12, 5, 8, 21, 4, 9, 15, 6];
console.log("Orijinal Dizi:", sayilar);


const ucKati = sayilar.map(sayi => sayi * 3);
console.log("3 Katı (map):", ucKati);


const ondanBuyukler = sayilar.filter(sayi => sayi > 10);
console.log("10'dan Büyükler (filter):", ondanBuyukler);


const tekSayilar = sayilar.filter(sayi => sayi % 2 !== 0);
console.log("Tek Sayılar (filter):", tekSayilar);



console.log("\n--- Görev 4: reduce ile Hesaplamalar ---");


const toplam = sayilar.reduce((acc, curr) => acc + curr, 0);
console.log("Tüm sayıların toplamı:", toplam);


const enBuyuk = sayilar.reduce((max, curr) => curr > max ? curr : max, sayilar[0]);
console.log("En büyük sayı:", enBuyuk);


const enKucuk = sayilar.reduce((min, curr) => curr < min ? curr : min, sayilar[0]);
console.log("En küçük sayı:", enKucuk);



console.log("\n--- Görev 5: Nesne ve JSON Kullanımı ---");


const kitap = {
    baslik: "Alice Harikalar Diyarinda",
    yazar: "Lewis Carroll",
    yil: 1862,
    sayfaSayisi: 106
};

console.log("Kitap Özellikleri (for...in):");
for (let anahtar in kitap) {
    console.log(`${anahtar}: ${kitap[anahtar]}`);
}


const ogrenci = {
    ad: "Besse",
    soyad: "Damar",
    numara: 24301027,
    dersler: ["Matematik", "Fizik", "Programlama"]
};


const ogrenciJSON = JSON.stringify(ogrenci);
console.log("JSON String:", ogrenciJSON);


const ogrenciObje = JSON.parse(ogrenciJSON);
console.log("Parsed Obje 'ad' özelliği:", ogrenciObje.ad);



console.log("\n--- Görev 6: Sınıf Tanımlama ---");


class Kitap {
    constructor(baslik, yazar, yil, fiyat) {
        this.baslik = baslik;
        this.yazar = yazar;
        this.yil = yil;
        this.fiyat = fiyat;
    }

    bilgiVer() {
        return `Başlık: ${this.baslik}, Yazar: ${this.yazar}, Yıl: ${this.yil}`;
    }

    fiyatGuncelle(yeniFiyat) {
        this.fiyat = yeniFiyat;
    }

    indirimUygula(yuzde) {
        this.fiyat = this.fiyat - (this.fiyat * (yuzde / 100));
    }
}

// 6.2 Kitap Örnekleri Oluşturma
const kitap1 = new Kitap("Suç ve Ceza", "Dostoyevski", 1866, 120);
const kitap2 = new Kitap("Intibah", "Namik Kemal", 1954, 180);
const kitap3 = new Kitap("Hayvan Çiftliği", "George Orwell", 1945, 90);

const kitaplik = [kitap1, kitap2, kitap3];

console.log("Kitap Bilgileri:");
kitaplik.forEach(k => console.log(k.bilgiVer()));


console.log("\n%10 İndirim Sonrası Fiyatlar:");
kitaplik.forEach(k => {
    k.indirimUygula(10);
    console.log(`${k.baslik} yeni fiyatı: ${k.fiyat} TL`);
});



console.log("\n--- Görev 7: Döngüler ile Alıştırmalar ---");


console.log("Yıldız Deseni:");
for (let i = 1; i <= 5; i++) {
    let satir = "";
    for (let j = 1; j <= i; j++) {
        satir += "* ";
    }
    console.log(satir.trim());
}


const numbers = [5, 12, 8, 23, 7, 31, 4, 19];
let sira = 0;
let bulunanSayi = null;

while (sira < numbers.length) {
    if (numbers[sira] > 20) {
        bulunanSayi = numbers[sira];
        break; 
    }
    sira++;
}

console.log(`20'den büyük ilk sayı: ${bulunanSayi}`);