import { createFileRoute } from '@tanstack/react-router'
import { createPageHead } from '../lib/seo'
import { ArticleSection, ContentPage, type Faq } from '../components/content-page'

export const Route = createFileRoute('/blog_/hali-ne-siklikla-yikanmali')({ head: () => createPageHead('/blog/hali-ne-siklikla-yikanmali'), component: Page })

const faqs: Faq[] = [
  ['Halı yılda kaç kez yıkatılmalı?', 'Çoğu evde yılda bir kez yeterlidir. Küçük çocuk, evcil hayvan veya alerjisi olan biri varsa ya da halı çok kullanılan bir odadaysa yılda iki kez yıkatmak daha uygundur. Bu genel bir öneridir.'],
  ['Kışın halı yıkatılır mı?', 'Evet. İpek Halı Yıkama’da halılar kapalı kurutma odalarında kurutulur ve genellikle 2 günde teslim edilir.'],
  ['Halıyı yıkamaya vermeden önce ne yapmalıyım?', 'Halının türünü ve varsa leke bilgisini önceden söyleyin, halının ölçüsünü not edin.'],
]

function Page() {
  return <ContentPage
    eyebrow="BİLGİ MERKEZİ · HALI BAKIMI"
    crumbs={['Bilgi merkezi', 'Halı ne sıklıkla yıkatılmalı?']}
    title={<>Halı ne sıklıkla<br /><em>yıkatılmalı?</em></>}
    lead="Çoğu evde halıların yılda bir kez yıkatılması yeterlidir. Evde küçük çocuk, evcil hayvan ya da alerjisi olan biri varsa veya halı çok kullanılan bir odadaysa yılda iki kez yıkatmak daha uygundur. Bu genel bir öneridir; halınızın durumuna göre karar verin."
    updated="2 Aralık 2026"
    faqs={faqs}
    related="/hali-yikama"
    contactTitle="Halılarınız için alım günü belirleyelim."
  >
    <ArticleSection title="Yıkama zamanının geldiğini gösteren işaretler">
      <ul>
        <li>Halıdan gelen ve havalandırmayla geçmeyen kötü koku</li>
        <li>Renklerin matlaşması</li>
        <li>Süpürgeyle çıkmayan toz</li>
        <li>Yeni oluşan lekeler</li>
      </ul>
    </ArticleSection>

    <ArticleSection title="Kışın halı yıkatılır mı?">
      <p>Evet. İpek Halı Yıkama’da halılar özel kapalı kurutma odalarında kurutulur. Halılar genellikle 2 günde, yoğun dönemlerde 2–3 günde teslim edilir. <a href="/nasil-yikanir">7 aşamalı yıkama sistemimizi</a> inceleyebilirsiniz.</p>
    </ArticleSection>

    <ArticleSection title="Yıkatmadan önce yapılacaklar">
      <ul>
        <li>Halınız yün, el dokuma veya hassas bir türse bunu sipariş öncesinde söyleyin.</li>
        <li>Leke varsa türünü ve yaklaşık ne zaman oluştuğunu belirtin.</li>
        <li>Halının enini ve boyunu ölçüp not edin; m² fiyatı bu ölçüyle hesaplanır.</li>
      </ul>
    </ArticleSection>

    <ArticleSection title="Ücret ve servis">
      <p>Halı yıkama 130 TL/m²’dir; 6 m² ve altındaki siparişlerde minimum ücret 780 TL’dir. Hizmet bölgelerinde alım ve teslimat ücretsizdir. Ölçülere göre örnek tutarlar <a href="/hali-yikama-fiyatlari">fiyat sayfasında</a>. Sipariş için <a href="tel:02462429999">0246 242 99 99</a> numarasını arayabilir ya da <a href="https://wa.me/905422471836?text=Merhaba%2C%20bilgi%20almak%20istiyorum." target="_blank" rel="noreferrer">WhatsApp’tan</a> yazabilirsiniz.</p>
    </ArticleSection>
  </ContentPage>
}
