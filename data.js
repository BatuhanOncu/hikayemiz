/*
  BURAYI DÜZENLE! Tarih, başlık, yazı ve fotoğraf yollarını kendinle değiştir.
  Fotoğrafları assets/photos/ klasörüne yükle, sonra aşağıdaki dosya adlarını yaz.
  Örnek: foto: "assets/photos/ilk-bulusma.jpg"
  Birden fazla fotoğraf için: fotograflar: ["assets/photos/1.jpg", "assets/photos/2.jpg"]
*/
const SITE = {
  kapakFotografi: "assets/photos/7_Haziran_2026_3.jpg", // örn. "assets/photos/kapak.jpg"
  mektup: "Bazen bir insan bütün günleri güzelleştirebilir. Sen benim için tam da busun. Birlikte yaşayacağımız nice güzel anıya, kahkahaya ve küçük mutluluğa… İyi ki hayatımdasın. ♡",
  anilar: [
    {
      tarih: "2026-10-01",
      baslik: "İlk Görüntülü Görüşme",
      fotograflar: ["assets/photos/1_Ekim_2026.jpg"]
    },
    {
      tarih: "2026-11-01",
      baslik: "Costiera Pizza-Starbucks",
      fotograflar: ["assets/photos/1_Kasım_2026_1.jpg", "assets/photos/1_Kasım_2026_2.jpg"]
    },
    {
      tarih: "2026-12-06",
      baslik: "VR-Burger Yiyelim-Kırmızıların İçinde Güzel",
      fotograflar: [
        "assets/photos/6_Aralik_2026_1.jpg",
        "assets/photos/6_Aralik_2026_2.jpg",
        "assets/photos/6_Aralik_2026_3.jpg",
        "assets/photos/6_Aralik_2026_4.jpg",
        "assets/photos/6_Aralik_2026_5.jpg",
        "assets/photos/6_Aralik_2026_6.jpg"
      ]
    },
    {
      tarih: "2026-06-07",
      baslik: "İlk Buluşma",
      fotograflar: [
        "assets/photos/7_Haziran_2026_1.jpg",
        "assets/photos/7_Haziran_2026_2.jpg",
        "assets/photos/7_Haziran_2026_3.jpg"
      ]
    },
    {
      tarih: "2026-09-08",
      baslik: "Nostalji Fotoğraflar",
      fotograflar: [
        "assets/photos/8_Eylül_2026_1.jpg",
        "assets/photos/8_Eylül_2026_2.jpg",
        "assets/photos/8_Eylül_2026_3.jpg",
        "assets/photos/8_Eylül_2026_4.jpg",
        "assets/photos/8_Eylül_2026_5.jpg",
        "assets/photos/8_Eylül_2026_6.png",
        "assets/photos/8_Eylül_2026_7.png",
        "assets/photos/8_Eylül_2026_8.png"
      ]
    },
    {
      tarih: "2026-06-11",
      baslik: "İlk Anlık",
      fotograflar: ["assets/photos/11_Haziran_2026_1.jpg"]
    },
    {
      tarih: "2026-07-12",
      baslik: "Dolmabahçe Sarayı-Kumpir-En Yorucu Gün",
      fotograflar: [
        "assets/photos/12_Temmuz_2026_1.jpg",
        "assets/photos/12_Temmuz_2026_2.jpg",
        "assets/photos/12_Temmuz_2026_3.jpg",
        "assets/photos/12_Temmuz_2026_4.jpg",
        "assets/photos/12_Temmuz_2026_5.jpg",
        "assets/photos/12_Temmuz_2026_6.jpg"
      ]
    },
    {
      tarih: "2026-06-14",
      baslik: "Moda İskelesi",
      fotograflar: [
        "assets/photos/14_Haziran_2026_1.jpg",
        "assets/photos/14_Haziran_2026_2.jpg"
      ]
    },
    {
      tarih: "2026-08-16",
      baslik: "Eminönü-Kadıköy",
      fotograflar: [
        "assets/photos/16_Agustos_2026_1.jpg",
        "assets/photos/16_Agustos_2026_2.jpg"
      ]
    },
    {
      tarih: "2026-09-16",
      baslik: "Balımın Bebekleri",
      fotograflar: []
    },
    {
      tarih: "2026-11-18",
      baslik: "İlk Kuzen Tanışması-Dragos Sahil",
      fotograflar: [
        "assets/photos/18_Kasim_2026_1.jpg",
        "assets/photos/18_Kasim_2026_2.jpg",
        "assets/photos/18_Kasim_2026_3.jpg",
        "assets/photos/18_Kasim_2026_4.jpg",
        "assets/photos/18_Kasim_2026_5.jpg",
        "assets/photos/18_Kasim_2026_6.jpg",
        "assets/photos/18_Kasim_2026_7.jpg"
      ]
    },
    {
      tarih: "2026-09-19",
      baslik: "Moda Sahili",
      fotograflar: [
        "assets/photos/19_Eylül_2026_1.jpg",
        "assets/photos/19_Eylül_2026_2.jpg",
        "assets/photos/19_Eylül_2026_3.jpg",
        "assets/photos/19_Eylül_2026_4.jpg",
        "assets/photos/19_Eylül_2026_5.jpg",
        "assets/photos/19_Eylül_2026_6.jpg",
        "assets/photos/19_Eylül_2026_7.jpg",
        "assets/photos/19_Eylül_2026_8.jpg",
        "assets/photos/19_Eylül_2026_9.jpg",
        "assets/photos/19_Eylül_2026_10.jpg",
        "assets/photos/19_Eylül_2026_11.jpg",
        "assets/photos/19_Eylül_2026_12.jpg",
        "assets/photos/19_Eylül_2026_13.jpg",
        "assets/photos/19_Eylül_2026_14.jpg",
        "assets/photos/19_Eylül_2026_15.jpg",
        "assets/photos/19_Eylül_2026_16.jpg"
      ]
    },
    {
      tarih: "2026-07-19",
      baslik: "Galataport-İlk Sinema-Ayaklarına Bittiğim",
      fotograflar: [
        "assets/photos/19_Temmuz_2026_1.jpg",
        "assets/photos/19_Temmuz_2026_2.jpg",
        "assets/photos/19_Temmuz_2026_3.jpg",
        "assets/photos/19_Temmuz_2026_4.jpg",
        "assets/photos/19_Temmuz_2026_5.jpg",
        "assets/photos/19_Temmuz_2026_6.jpg",
        "assets/photos/19_Temmuz_2026_7.jpg",
        "assets/photos/19_Temmuz_2026_8.jpg",
        "assets/photos/19_Temmuz_2026_9.jpg",
        "assets/photos/19_Temmuz_2026_10.jpg"
      ]
    },
    {
      tarih: "2026-06-21",
      baslik: "Kız Kulesi-Beylerbeyi Sarayı-Acı Köfte",
      fotograflar: []
    },
    {
      tarih: "2026-08-23",
      baslik: "İBB Yoğurtçu Parkı",
      fotograflar: []
    },
    {
      tarih: "2026-11-23",
      baslik: "Araba",
      fotograflar: []
    },
    {
      tarih: "2026-09-26",
      baslik: "Kawaii Japon Tatlıcısı",
      fotograflar: []
    },
    {
      tarih: "2026-07-26",
      baslik: "Gönül Alma Çabaları-İlk Lego",
      fotograflar: []
    },
    {
      tarih: "2026-06-28",
      baslik: "İlk O An",
      fotograflar: []
    },
    {
      tarih: "2026-08-29",
      baslik: "Köye Gidiş",
      fotograflar: []
    },
    {
      tarih: "2026-10-29",
      baslik: "Barış Manço Kültür Evi",
      fotograflar: []
    },
    {
      tarih: "2026-11-29",
      baslik: "Açlık Oyunları-Bowling-Bilardo",
      fotograflar: []
    }
  ]
};
