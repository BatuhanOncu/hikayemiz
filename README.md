# Bizim Hikâyemiz ♡ — GitHub Pages

Bu site GitHub Pages üzerinde çalışır. Kurulum, veritabanı veya sunucu gerekmez.

## Fotoğraf ve tarih eklemek (en kolay yol)

1. `assets/photos/` klasörüne fotoğraf dosyalarını koyun. Örn: `ilk-bulusma.jpg`, `yaz-tatili.jpg`, `kapak.jpg`.
2. `data.js` dosyasını açın.
3. `kapakFotografi: "assets/photos/kapak.jpg"` yazarak ana fotoğrafı ayarlayın.
4. `anilar` listesindeki her öğenin tarihini, başlığını, açıklamasını ve fotoğraflarını değiştirin.

Örnek bir anı:

```js
{
  tarih: "2026-05-12", // YYYY-AA-GG
  baslik: "İlk buluşmamız",
  aciklama: "O gün şöyle oldu...",
  etiket: "İLK BULUŞMA",
  fotograflar: ["assets/photos/ilk-bulusma.jpg", "assets/photos/kahve.jpg"]
},
```

Yeni anı eklemek için bu bloğu `anilar` dizisine virgülle ayırarak kopyalayabilirsiniz. Tarihe göre otomatik sıralanır. Galeri, yüklediğiniz fotoğraflardan otomatik oluşur. Fotoğraflara tıklanınca büyür. Ana sayfada fotoğraf yoksa güzel bir yer tutucu görünür.

Bir anıya birden fazla fotoğraf ekleyebilirsiniz. Anı kartındaki oklarla fotoğraflar arasında geçiş yapılır; sıradaki fotoğraf arkada hafif soluk görünür. Fotoğrafı büyütünce de oklarla veya klavyedeki sağ-sol tuşlarıyla geçiş yapabilirsiniz.

**Dikkat:** GitHub Pages statik bir sitedir. Ziyaretçilerin siteden seçtiği fotoğrafları sunucuda saklayan bir yükleme sistemi yoktur. Fotoğrafları GitHub deposuna ekleyip değişiklikleri kaydetmek gerekir. `assets/photos` ve `data.js` dosyalarını GitHub.com üzerinden de düzenleyebilirsiniz.

## GitHub Pages'te yayınlama

- GitHub deposunu açın (`https://github.com/BatuhanOncu/Deneme`).
- ZIP içindeki `index.html`, `style.css`, `script.js`, `data.js` ve `assets` klasörünü deponun kök dizinine yükleyin. Daha önceki `index.html` varsa yenisiyle değiştirin.
- **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**
- Adres: https://batuhanoncu.github.io/Deneme/

`Deneme` deposundaki mevcut site dosyalarını önce yedekleyin. Ayrı bir site isterseniz `bizim-hikayemiz` adlı yeni bir depo açıp aynı dosyaları yükleyebilirsiniz. Adresiniz `https://batuhanoncu.github.io/bizim-hikayemiz/` olur.

## Kişiselleştirme

- Mektup içeriği: `data.js` → `mektup`
- Başlık, navigasyon ve alt metin: `index.html`
- Renkler: `style.css` dosyasının en üstündeki `:root` renk değişkenleri
- Fotoğraflar: `assets/photos/` içine ekleyin ve `data.js`'de yollarını belirtin.

## Gizlilik

GitHub Pages ve public repo herkese açık olabilir. Yalnızca paylaşmaya razı olduğunuz fotoğrafları ve kişisel bilgileri yükleyin.
