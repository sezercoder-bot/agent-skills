---
name: veri-gecisini-planla
description: Şema değişikliğinde eski verilerin uyumluluğunu, doğrulamayı ve geri dönüşü planla.
---

# Veri geçişini planla

1. Kaynak ve hedef sürümleri, eski okuyucuları ve korunacak kimlikleri yaz. Eksik, boş ve geçersiz alanların nasıl taşınacağını belirle.
2. Kurgu verilerle normal, eski, yinelenen ve yarıda kalmış kayıtları dene. Her kayıt için beklenen sonucu yaz. Bir kopyada iki kez çalıştırıp kayıt sayısını, kimlikleri ve ilişkileri karşılaştır.
3. Geri dönüş koşulunu, yedeğin nasıl doğrulanacağını ve geçiş sırasındaki yeni kayıtların nasıl korunacağını belirt. Canlıya geçiş yetkisini ayrıca değerlendir.

Örnek — Sohbet kaydına dil alanı eklerken eski satırın kimliğini ve metnini koru. İkinci denemede kullanıcının dil tercihinin korunduğunu kontrol et.
