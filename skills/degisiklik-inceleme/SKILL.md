---
name: degisiklik-inceleme
description: Bir kod farkını doğruluk, geriye uyumluluk ve test kapsamı açısından incele.
---

# Değişiklik inceleme

1. İsteği ve beklenen davranışı belirle. İnceleme kapsamındaki farkı ve etkilenen giriş noktalarını oku.
2. Her somut sorun için tetikleyen girdiyi veya işlem sırasını bul. Yanlış sonuç, veri kaybı, erişim hatası, geriye uyumsuzluk ve eksik doğrulama gibi sonuçlara öncelik ver.
3. Belirsiz bir bulguyu en küçük okuma veya testle doğrula. İddiayı destekleyen koşulu açıkça yaz.
4. Bulguları önem sırasıyla ver. Her bulguda dosya, satır, tetikleyici koşul ve kullanıcıya etkisi yer alsın. İnceleme istenmişse dosyaları düzenleme. Kendi değişikliğini denetliyorsan doğruladığın kusuru görev kapsamında düzelt.
5. Bulgu çıkmadıysa bunu kısa söyle ve çalıştırmadığın önemli kontrolleri belirt.
