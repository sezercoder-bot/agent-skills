# Agent Skills · Ajan Becerileri

[Türkçe](#türkçe) · [English](#english)

## Türkçe

Kodlama asistanlarına ve günlük iş akışlarına yönelik, tek tek kurulabilen on iki beceri. Her becerinin Türkçe ve İngilizce sürümü var.

| Beceri | Ne zaman kullanılır? |
| --- | --- |
| [CSV verisini kontrol et](skills/csv-verisini-kontrol-et/SKILL.md) | Bir CSV dosyasında şema, zorunlu alan, benzersiz anahtar ve tarih tutarlılığı sorunlarını bul |
| [Test senaryosu tasarla](skills/test-senaryosu-tasarla/SKILL.md) | Bir özellik tarifinden yürütülebilir, beklenen sonucu açık test senaryoları çıkar |
| [Sürüm notu hazırla](skills/surum-notu-hazirla/SKILL.md) | Bir sürümün PR listesinden veya Git farkından, kullanıcıya dönük değişiklikleri ve gerekli geçiş adımlarını çıkar |
| [Kurulumu doğrula](skills/kurulum-dogrula/SKILL.md) | Bir projenin README yönergelerini temiz bir ortamda izleyip ilk kullanımın gerçekten çalıştığını görmek için. |
| [Hata raporu hazırla](skills/hata-raporu-hazirla/SKILL.md) | Dağınık notları ve hata çıktılarını, bakımcının yeniden deneyebileceği bir rapora dönüştürmek için. |
| [Erişilebilirliği incele](skills/erisilebilirlik-incele/SKILL.md) | Klavyeyle gezinme, odak ve form geri bildirimi gibi sorunları kullanıcı etkisiyle birlikte raporlamak için. |
| [Toplantı notlarını düzenle](skills/toplanti-notu-duzenle/SKILL.md) | Görüşme notlarından kararları, açık konuları ve takip işlerini çıkarmak için. |
| [Değişiklik inceleme](skills/degisiklik-inceleme/SKILL.md) | Kod farklarında somut hataları, gerilemeleri ve eksik doğrulamayı bulmak için. |
| [Codex orkestrasyonu](skills/codex-orkestrasyon/SKILL.md) | Birden çok kodlama ajanına dosya kapsamı vermek ve birleşik sonucu doğrulamak için. |
| [Yerel modelleri karşılaştır](skills/yerel-model-karsilastir/SKILL.md) | Yerel modellerin yanıt kalitesini ve gecikmesini aynı görevlerle ölç. |
| [CI hatasını incele](skills/ci-hatasi-incele/SKILL.md) | Başarısız CI işindeki ilk hatayı bul ve düzeltmeyi aynı komutla sına. |
| [Veri geçişini planla](skills/veri-gecisini-planla/SKILL.md) | Şema değişikliğinde eski verilerin uyumluluğunu, doğrulamayı ve geri dönüşü planla. |

**Codex’e ekleme.** Tablodan istediğin dildeki beceriyi seç ve `SKILL.md` dosyasını içeren klasörün tamamını kişisel beceri dizinine kopyala. Birçok yerel kurulumda bu dizin `~/.codex/skills` yolundadır. Örneğin `skills/hata-raporu-hazirla/` klasörünü kopyaladıktan sonra bir isteğe `$hata-raporu-hazirla` ile başlayabilirsin.

> `$hata-raporu-hazirla` Bu notlardan GitHub için bir hata raporu hazırla. Beklenen ve gözlenen davranışı yaz, doğrulayamadığın ayrıntıları işaretle.

## English

Twelve standalone skills for coding assistants and everyday workflows. Every skill is available in English and Turkish.

| Skill | When to use it |
| --- | --- |
| [Check CSV data](skills-en/check-csv-data/SKILL.md) | Find CSV schema, required field, unique key, and date consistency issues |
| [Design test scenarios](skills-en/design-test-scenarios/SKILL.md) | Turn a feature description into executable test scenarios with explicit expected results and clear acceptance criteria |
| [Draft release notes](skills-en/draft-release-notes/SKILL.md) | Turn a release's pull requests or Git diff into user-facing changes and migration instructions |
| [Verify project setup](skills-en/verify-project-setup/SKILL.md) | Follow a project's setup guide from a clean state and check that a first-time user can complete a real task. |
| [Write a bug report](skills-en/write-bug-report/SKILL.md) | Turn rough notes and error output into a report a maintainer can act on. |
| [Review accessibility](skills-en/review-accessibility/SKILL.md) | Find keyboard, focus, and form feedback barriers and explain their impact. |
| [Organize meeting notes](skills-en/organize-meeting-notes/SKILL.md) | Extract decisions, open questions, and follow-up actions from notes or a transcript. |
| [Review code changes](skills-en/review-code-changes/SKILL.md) | Find concrete defects, regressions, and verification gaps in a diff. |
| [Coordinate Codex agents](skills-en/coordinate-codex-agents/SKILL.md) | Assign file ownership across coding agents and verify the combined changes. |
| [Compare local models](skills-en/compare-local-models/SKILL.md) | Measure local model accuracy and latency on identical tasks. |
| [Triage a CI failure](skills-en/triage-ci-failure/SKILL.md) | Find the first failure in a CI job and verify the fix with the original command. |
| [Plan a data migration](skills-en/plan-data-migration/SKILL.md) | Plan schema changes with backward compatibility checks and recovery steps. |

**Add to Codex.** Pick a skill in your preferred language and copy its entire folder, including `SKILL.md`, into your personal skills directory. On many local installations the directory is `~/.codex/skills`. For example, copy `skills-en/write-bug-report/` and then start a request with `$write-bug-report`.

> `$write-bug-report` Turn these notes into a GitHub issue draft. Include expected and observed behavior and flag anything you couldn't verify.

## İki dilli dizin / Bilingual catalog

~~~sh
node catalog.mjs erişilebilirlik
node catalog.mjs data migration
node --test catalog.test.mjs
~~~

Arama iki dildeki adları, açıklamaları ve dosya yollarını birlikte döndürür. Türkçe karakterleri sadeleştirerek de arayabilirsin. Yeni çeviri çiftini `pairs.json` dosyasına ekle.

Run from the repository root with Node.js 20+. Without a search term the CLI emits the full index. It checks directory coverage, unique pairs and the repository's one-line name and description fields without executing any skill. It is a convention check for this catalog.
