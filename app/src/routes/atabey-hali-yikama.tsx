import { createFileRoute } from '@tanstack/react-router'
import { createPageHead } from '../lib/seo'
import { ArticleSection, ContentPage, type Faq } from '../components/content-page'

export const Route = createFileRoute('/atabey-hali-yikama')({ head: () => createPageHead('/atabey-hali-yikama'), component: Page })

const faqs: Faq[] = [
  ['Atabey’e hangi günler halı servisi var?', 'Atabey’e halı servisi Salı ve Cuma günleri yapılır.'],
  ['Atabey’de halı alımı ve teslimatı ücretli mi?', 'Hayır. Atabey hizmet bölgemizde yer aldığı için alım ve teslimat ücretsizdir.'],
  ['Atabey’de halı yıkama ne kadar?', 'Ücret 130 TL/m²’dir. Toplam alanı 6 m² ve altında olan siparişlerde 780 TL minimum ücret uygulanır.'],
]

function Page() {
  return <ContentPage
    eyebrow="ATABEY · SALI VE CUMA"
    crumbs={['Servis bölgeleri', 'Atabey']}
    title={<>Atabey’de<br /><em>halı yıkama.</em></>}
    lead="Atabey’deki halılarınız için Salı ve Cuma günleri servisimiz var. Halılar kapınızdan ücretsiz alınıyor, Sav Kasabası’ndaki fabrikamızda 25 fırçalı sistemde sıcak suyla yıkanıyor ve ücretsiz geri getiriliyor. Ücret 130 TL/m²; 6 m² ve altındaki siparişlerde 780 TL."
    updated="2 Aralık 2026"
    faqs={faqs}
    related="/hali-yikama"
    contactTitle="Atabey servisi için adresinizi iletin."
  >
    <ArticleSection title="Atabey’den sipariş vermek">
      <p>Sipariş için arayın ya da WhatsApp’tan yazın. Halılarınızın sayısını, yaklaşık ölçülerini ve açık adresinizi paylaşmanız yeterli. Alım günü Salı ya da Cuma olarak belirlenir.</p>
    </ArticleSection>

    <ArticleSection title="İslamköy ve çevresi">
      <p>İslamköy de servis noktalarımız arasındadır. Atabey ile aynı güzergâhta planlanıp planlanamayacağını ve uygun günü telefonla birlikte netleştirelim. Diğer köyler için <a href="/hizmet-bolgeleri">servis bölgeleri</a> sayfasına bakabilirsiniz.</p>
    </ArticleSection>

    <ArticleSection title="Yıkama süreci kısaca">
      <p>Fabrikaya gelen her halı aynı yedi aşamadan geçer: çırpma, sıcak suyla otomatik yıkama, 3 bar basınçlı durulama, sıkma, kapalı odada kurutma, paketleme ve otomatik poşetleme. Atabey’den alınan halılar bir sonraki servis gününde, Salı veya Cuma, teslim edilir. <a href="/nasil-yikanir">Aşamaların ayrıntısı</a></p>
    </ArticleSection>

    <ArticleSection title="Ücret ve ödeme">
      <p>Halı yıkama 130 TL/m²’dir. Alım ve teslimat ücretsizdir; teslimatta kredi kartıyla ödeme yapabilirsiniz. Ölçüye göre örnek tutarları <a href="/hali-yikama-fiyatlari">fiyat tablosunda</a> bulabilirsiniz.</p>
    </ArticleSection>
  </ContentPage>
}
