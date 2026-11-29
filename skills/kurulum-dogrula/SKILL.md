---
name: kurulum-dogrula
description: Bir projenin kurulum veya hızlı başlangıç yönergesini ilk kez kullanacak kişinin gözünden doğrula. Kurulum, ilk çalıştırma ve örnek kullanım adımlarını kapsar.
---

# Kurulumu doğrula

1. Başlangıç durumunu yaz. İşletim sistemi ve araç sürümlerini, zaten kurulu bağımlılıkları ve belgenin beklediği hizmetleri belirle. Olanak varsa geçici bir kopya kullan. Mevcut çalışma ortamı önceki kurulumu içeriyorsa bunu bildir.
2. Belgedeki komutları sırayla uygula ve ilk başarısız adımı kaydet. Bir eksik komutu tanı koymak için uygulaman gerekirse, sonucu belgeye bağlı çalışmadan ayrı olarak göster.
3. Kurulumdan sonra bir gerçek kullanıcı adımını doğrula. Örnek veriyi yüklemek, örnek komutun beklenen çıktısını görmek veya uygulamada bir ekranı açmak yeterli olabilir. Başlatıcı komutun sıfır koduyla bitmesi ancak istenen davranışı gösteriyorsa başarı sayılır.
4. İzin veya erişim isteyen bir bağımlılık çalışmanı durdurursa engelin hangi adımı etkilediğini yaz. Eldeki ortamla yapılabilen kontrolleri tamamla.
5. Okura ortamı, çalıştırılan komutları, ilk sapmayı, beklenen davranışı ve gözlenen sonucu ver. Belge değişikliği istenmişse gereken en küçük düzeltmeyi yapıp etkilenen adımı yeniden dene.
