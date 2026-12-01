# Haber Editörü

Kaynak haberi yapıştır, persona kurallarına göre başlık, spot, haber metni, SEO ve sosyal medya metni yazılsın. Arkada birden çok yapay zekâ çalışır: önce en zeki model denenir, kotası ya da kredisi biten model atlanır ve sıradakine geçilir. Kurulum gerekmez; sayfa tarayıcıda çalışır.

## Kullanım

1. Sayfayı aç: `https://KULLANICI-ADIN.github.io/REPO-ADI/`
2. **Anahtarlar ve ayarlar** sekmesinde API anahtarlarını gir ve **Kaydet**'e bas.
   - Anahtarlar yalnızca senin tarayıcında saklanır. Repoya ya da başka bir yere gönderilmez.
3. **Yapay zekâ sırası** sekmesinde **Anahtarları test et**'e bas ve hangi anahtarların çalıştığına bak.
4. **Haber yaz** sekmesinde kaynağı yapıştır ve **Haberi yaz**'a bas.

## Değiştirmek istersen

- **`persona.md`:** Editör kuralları. GitHub'da dosyayı açıp kalem simgesine tıkla, düzenle ve kaydet. Birkaç dakika içinde sayfada geçerli olur.
- **`modeller.json`:** Yapay zekâ sırası. Bir satırı yukarı taşırsan o model daha önce denenir. Bir modeli kapatmak için `"aktif": false` yaz.

## Kurallar ve otomatik kontroller

- **Mahreç:** Her haberde kaynak satırı alanı vardır. Boş kalırsa uyarı verilir.
- **BİK 24. madde ölçümü:** Kaynaktan birebir kopyalanan kısım ölçülür ve yüzde 30'u geçerse uyarı verilir.
- **Taslak uyarısı:** Her çıktıya "Bu metin yapay zekâ taslağıdır, muhabir yeniden yazmalı" notu eklenir.
- **Uydurma sayı kontrolü:** Kaynakta geçmeyen sayılar ve tarihler işaretlenir.
- **Klişe taraması:** "Şok", "işte detaylar" gibi kalıplar işaretlenir.
- **Yazım ayarları:** "Yüzde" yazımı ve büyük harfli başlık ayarlardan açılıp kapatılabilir.

## Model geçiş kuralları

| Durum | Ne olur |
|---|---|
| Kredi bitti | O sağlayıcının tüm modelleri 12 saat atlanır. |
| Günlük kota doldu | Yalnızca o model 6 saat atlanır. |
| Hız sınırı | O model 2 dakika atlanır. |
| Anahtar hatalı | O sağlayıcı 24 saat atlanır. |
| Model adı yok | O model 7 gün atlanır. |
| Tarayıcıdan bağlanılamıyor | O sağlayıcı 24 saat atlanır. |

Bekleme süresi bitmeden bir modeli yeniden denemek istersen **Yapay zekâ sırası** sekmesindeki **Tekrar dene** düğmesine bas.
