import { createFileRoute } from '@tanstack/react-router'
import { createPageHead } from '../lib/seo'
import { ArticleSection, ContentPage, type Faq } from '../components/content-page'

export const Route = createFileRoute('/blog_/halida-leke-olursa-ne-yapmali')({ head: () => createPageHead('/blog/halida-leke-olursa-ne-yapmali'), component: Page })

const faqs: Faq[] = [
  ['Halıdaki lekeyi ovalamalı mıyım?', 'Hayır. Lekeyi temiz bir bezle ya da kâğıt havluyla bastırarak emdirin; ovalamak lekeyi yayabilir.'],
  ['Halıya çamaşır suyu dökülebilir mi?', 'Çamaşır suyu ve benzeri ürünleri kullanmayın, temizlik ürünlerini birbirine karıştırmayın. Bir ürün deneyecekseniz önce halının görünmeyen bir köşesinde deneyin.'],
  ['Halıyı yıkamaya verirken leke için ne söylemeliyim?', 'Lekenin türünü, ne zaman oluştuğunu ve halınızın türünü söyleyin. Bu bilgiler yıkama öncesinde değerlendirilir.'],
]

function Page() {
  return <ContentPage
    eyebrow="BİLGİ MERKEZİ · LEKE"
    crumbs={['Bilgi merkezi', 'Halıda leke olursa ne yapmalı?']}
    title={<>Halıya bir şey döküldü:<br /><em>yıkatmadan önce ne yapmalı?</em></>}
    lead="Halıya bir şey döküldüğünde lekeyi temiz bir bezle ya da kâğıt havluyla bastırarak emdirin, ovalamayın. Kimyasal ürünleri birbirine karıştırmayın ve önce halının görünmeyen bir köşesinde deneyin. Halıyı yıkamaya verirken lekenin türünü ve ne zaman oluştuğunu söyleyin."
    updated="2 Aralık 2026"
    faqs={faqs}
    related="/hali-yikama"
    contactTitle="Lekeli halınız için bize ulaşın."
  >
    <ArticleSection title="Hemen yapılacaklar">
      <ul>
        <li>Fazla sıvıyı temiz bir bez veya kâğıt havluyla bastırarak alın.</li>
        <li>Katı artıkları bir kaşıkla ya da kartla dikkatlice toplayın.</li>
        <li>Bezi sık sık değiştirin, lekeyi dıştan içe doğru emdirin.</li>
      </ul>
    </ArticleSection>

    <ArticleSection title="Yapılmaması gerekenler">
      <ul>
        <li>Lekeyi ovalamayın; leke halının daha geniş bir alanına yayılabilir.</li>
        <li>Çamaşır suyu kullanmayın.</li>
        <li>Farklı temizlik ürünlerini birbirine karıştırmayın.</li>
      </ul>
    </ArticleSection>

    <ArticleSection title="Yıkamaya verirken söylenecekler">
      <p>Lekenin türünü ve yaklaşık ne zaman oluştuğunu, halınız yün, el dokuma veya hassas bir türse bunu da sipariş öncesinde iletin. Bu bilgiler yıkama öncesinde değerlendirilir. Fabrikamızdaki yıkama aşamalarını <a href="/nasil-yikanir">buradan</a> inceleyebilirsiniz.</p>
    </ArticleSection>

    <ArticleSection title="Ücret ve servis">
      <p>Halı yıkama 130 TL/m²’dir; hizmet bölgelerinde alım ve teslimat ücretsizdir. Ayrıntılar <a href="/hali-yikama-fiyatlari">fiyat sayfasında</a>.</p>
    </ArticleSection>
  </ContentPage>
}
