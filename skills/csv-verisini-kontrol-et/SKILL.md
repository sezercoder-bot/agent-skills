---
name: csv-verisini-kontrol-et
description: Bir CSV dosyasında şema, zorunlu alan, benzersiz anahtar ve tarih tutarlılığı sorunlarını bul. Bulguları satır numarasıyla raporla.
---

# CSV verisini kontrol et

1. Sütun başlıklarını, ayracı ve satırların neyi temsil ettiğini belirle. Zorunlu alanları, benzersiz anahtarı ve tarih biçimini kullanıcının kurallarından al. Bunlar verilmediyse ölçülebilen yapısal sorunları bildir.
2. Bir CSV ayrıştırıcısı kullan. Tırnak içindeki ayraçları ve çok satırlı hücreleri koru. Geçersiz başlıkları ve beklenmedik sütun sayılarını ayrıca kaydet.
3. Zorunlu alan boşluklarını ve varsa bileşik anahtar tekrarlarını say. Tarih denetiminde takvim geçerliliğini de sınayarak belirsiz değerleri dönüştürmeden işaretle.
4. Her bulgu için kuralı, sütunu ve kaynak satırını ver. Rapor örneklerine yalnızca gerekli değerleri al. Kullanıcı temizleme istemişse sonucu ayrı bir dosyaya yaz.

Örnek istek: “Bu CSV’de e-posta zorunlu, satır kimliği benzersiz ve kayıt tarihi YYYY-MM-DD olmalı. Sorunları satır satır bildir.”
