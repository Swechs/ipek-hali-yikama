import { createFileRoute } from '@tanstack/react-router'
import { createPageHead } from '../lib/seo'
import { ArticleSection, ContentPage, type Faq } from '../components/content-page'

export const Route = createFileRoute('/egirdir-hali-yikama')({ head: () => createPageHead('/egirdir-hali-yikama'), component: Page })

const faqs: Faq[] = [
  ['Eğirdir’e hangi günler servis var?', 'İpek Halı Yıkama, Eğirdir’e Salı ve Cuma günleri servis yapar.'],
  ['Eğirdir’den halı alımı ücretli mi?', 'Hayır. Eğirdir servis bölgemizde olduğu için halı alımı ve teslimatı ücretsizdir.'],
  ['Eğirdir’de halı yıkama fiyatı ne kadar?', 'Halı yıkama ücreti 130 TL/m²’dir. 6 m² ve altındaki siparişlerde minimum ücret 780 TL uygulanır.'],
]

function Page() {
  return <ContentPage
    eyebrow="EĞİRDİR · SALI VE CUMA"
    crumbs={['Servis bölgeleri', 'Eğirdir']}
    title={<>Eğirdir’de<br /><em>halı yıkama.</em></>}
    lead="İpek Halı Yıkama, Eğirdir’e Salı ve Cuma günleri servis yapar. Halılarınız adresinizden ücretsiz alınır, Isparta Sav’daki fabrikamızda 7 aşamada yıkanır ve yine ücretsiz teslim edilir. Halı yıkama ücreti 130 TL/m², minimum ücret 780 TL’dir."
    updated="2 Aralık 2026"
    faqs={faqs}
    related="/hali-yikama"
    contactTitle="Eğirdir servisi için gün planlayalım."
  >
    <ArticleSection title="Servis nasıl planlanır?">
      <p>Telefonla arayın ya da WhatsApp’tan adresinizi, halı sayısını ve yaklaşık ölçüsünü iletin. Alımınız Salı veya Cuma servisine planlanır. Köy adresleri için servis günü önceden teyit edilir.</p>
    </ArticleSection>

    <ArticleSection title="Halılarınız nerede, nasıl yıkanıyor?">
      <p>Eğirdir’den alınan halılar Sav Kasabası’ndaki fabrikamıza gelir. Önce çırpma makinesinde tozdan arındırılır, 25 fırçalı otomatik makinede sıcak suyla yıkanır, 3 bar basınçla durulanır, sıkılır ve kapalı kurutma odalarında kurutulur. Ardından paketlenip otomatik olarak poşetlenir. Ayrıntılar için <a href="/nasil-yikanir">7 aşamalı yıkama sistemi</a> sayfasına bakabilirsiniz.</p>
    </ArticleSection>

    <ArticleSection title="Fiyat">
      <p>Halı yıkama 130 TL/m²’dir; 6 m² ve altındaki siparişlerde minimum ücret 780 TL’dir. Eğirdir’den alım ve teslimat için ayrıca ücret alınmaz. Ölçülere göre örnek tutarlar <a href="/hali-yikama-fiyatlari">halı yıkama fiyatları</a> sayfasında.</p>
    </ArticleSection>

    <ArticleSection title="Çevre güzergâhındaki diğer servis noktaları">
      <p>Eğirdir dışında Büyük Gökçeli, Küçük Gökçeli, Büyük Hacılar, Küçük Hacılar, Ali Köyü, Harmanören, Kuleönü ve İslamköy de servis noktalarımız arasındadır. Bu köylerde servis günü telefonla teyit edilir. Haritalı liste <a href="/hizmet-bolgeleri">servis bölgeleri</a> sayfasında.</p>
    </ArticleSection>
  </ContentPage>
}
