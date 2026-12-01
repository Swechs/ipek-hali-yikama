import { createFileRoute } from '@tanstack/react-router'
import { createPageHead } from '../lib/seo'
import { ArticleSection, ContentPage, type Faq } from '../components/content-page'
import { PaymentNote } from '../components/site-ui'

export const Route = createFileRoute('/hali-yikama-fiyatlari')({ head: () => createPageHead('/hali-yikama-fiyatlari'), component: Page })

const PRICE_PER_SQM = 130
const tl = (value: number) => new Intl.NumberFormat('tr-TR', { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 }).format(value) + ' TL'
const area = (value: number) => new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value) + ' m²'

// Fiyatlar 130 TL/m² üzerinden hesaplanır; minimum ücret siparişin toplamına uygulanır.
const sizes: [number, number][] = [[80, 150], [120, 180], [160, 230], [200, 290], [240, 340], [300, 400]]

const faqs: Faq[] = [
  ['Isparta’da halı yıkama m² fiyatı ne kadar?', 'İpek Halı Yıkama’da halı yıkama ücreti 130 TL/m²’dir.'],
  ['Minimum halı yıkama ücreti nedir?', '6 m² ve altındaki siparişlerde minimum ücret 780 TL’dir.'],
  ['Halı alım ve teslimat için ayrıca ücret alınıyor mu?', 'Hayır. Hizmet bölgelerinde halı alımı ve teslimatı ücretsizdir.'],
  ['12 m² halı yıkama ne kadar?', '12 m² halı için ücret 12 × 130 TL = 1.560 TL’dir.'],
  ['Kredi kartıyla ödeme var mı?', 'Evet. Fabrikamızda ve halı teslimatı sırasında kredi kartıyla ödeme yapabilirsiniz.'],
]

function Page() {
  return <ContentPage
    eyebrow="FİYAT · HALI YIKAMA"
    crumbs={['Halı yıkama fiyatları']}
    title={<>Isparta halı yıkama<br /><em>fiyatları (2026).</em></>}
    lead="İpek Halı Yıkama’da 2026 halı yıkama ücreti 130 TL/m²’dir. 6 m² ve altındaki siparişlerde minimum ücret 780 TL uygulanır. Isparta merkez ve servis güzergâhlarında halı alımı ve teslimatı ücretsizdir. Ödemeyi fabrikada ya da teslimatta kredi kartıyla yapabilirsiniz."
    updated="2 Aralık 2026"
    faqs={faqs}
    related="/hali-yikama"
    contactTitle="Halılarınız için fiyat ve alım günü sorun."
  >
    <ArticleSection title="Sık kullanılan halı ölçülerine göre fiyat">
      <div className="table-scroll"><table className="price-table">
        <thead><tr><th scope="col">Halı ölçüsü</th><th scope="col">Alan</th><th scope="col">130 TL/m² ile</th></tr></thead>
        <tbody>{sizes.map(([w, h]) => {
          const sqm = (w * h) / 10000
          return <tr key={`${w}x${h}`}><td>{w} × {h} cm</td><td>{area(sqm)}</td><td>{tl(Math.round(sqm * PRICE_PER_SQM * 100) / 100)}</td></tr>
        })}</tbody>
      </table></div>
      <p>Minimum ücret siparişin toplamına uygulanır. Siparişteki halıların toplam alanı 6 m² ve altındaysa sipariş tutarı 780 TL olur.</p>
    </ArticleSection>

    <ArticleSection title="Örnek sipariş">
      <p>1 salon halısı (200 × 290 cm, 5,80 m²) ve 2 yolluk (80 × 150 cm, toplam 2,40 m²) toplam 8,20 m² eder. Tutar 8,20 × 130 = 1.066 TL’dir. Alım ve teslimat ücretsizdir.</p>
    </ArticleSection>

    <ArticleSection title="Halının m²’si nasıl hesaplanır?">
      <p>Halının enini ve boyunu metre cinsinden ölçüp çarpın. Örneğin 2 m × 2,9 m = 5,8 m². Yaklaşık tutarı <a href="/hali-yikama#hesaplayici">halı yıkama fiyat hesaplayıcısı</a> ile de görebilirsiniz.</p>
    </ArticleSection>

    <ArticleSection title="Fiyat ne zaman kesinleşir?">
      <p>Özel tür veya ölçüdeki halılar için kesin tutarı sipariş öncesinde telefonla teyit edin.</p>
    </ArticleSection>

    <ArticleSection title="Diğer hizmetlerin fiyatı">
      <ul>
        <li><a href="/koltuk-yikama">Koltuk yıkama</a>: 3+3+1+1 takım 2.500 TL. Farklı takımlar için fiyat ayrıca belirlenir.</li>
        <li><a href="/perde-yikama">Stor perde</a>, <a href="/yorgan-battaniye-yikama">yorgan ve battaniye</a>: Fiyat ürünün türüne ve ölçüsüne göre değişir; telefonla veya WhatsApp’tan sorabilirsiniz.</li>
      </ul>
    </ArticleSection>
    <PaymentNote />
  </ContentPage>
}
