---
name: ci-hatasi-incele
description: Başarısız CI işindeki ilk hatayı bul ve düzeltmeyi aynı komutla sına.
---

# CI hatasını incele

1. Çalışma adresini, commit kimliğini, işletim sistemini ve başarısız işi kaydet. Test matrisinde geçen ve kalan sürümleri karşılaştır.
2. İlk başarısız komutu ve hatayı açıklayan satırları bul. Gizli değerleri ayıkla. Ardından iptal edilen işleri ayrıca belirt.
3. Aynı sürümlerle ve aynı dizinde yeniden üret. Düzeltme istendiyse önce kalan testi, ardından ilgili test grubunu tekrar çalıştır. Yerel ve uzak sonuçları belirt.

Örnek — Linux’ta içe aktarma başarısızsa dosya adındaki harf büyüklüğünü Git’in takip ettiği yolla karşılaştır. Hata aynı komutla kayboldu mu kontrol et.
