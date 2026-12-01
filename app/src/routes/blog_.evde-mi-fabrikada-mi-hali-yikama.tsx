import { createFileRoute } from '@tanstack/react-router'
import { createPageHead } from '../lib/seo'
import { ArticleSection, ContentPage, type Faq } from '../components/content-page'

export const Route = createFileRoute('/blog_/evde-mi-fabrikada-mi-hali-yikama')({ head: () => createPageHead('/blog/evde-mi-fabrikada-mi-hali-yikama'), component: Page })

const faqs: Faq[] = [
  ['Fabrikada halı yıkama nasıl yapılır?', 'İpek Halı Yıkama’da halılar önce çırpılır, 25 fırçalı otomatik makinede sıcak suyla yıkanır, 3 bar basınçla durulanır, sıkılır ve kapalı odalarda kurutulur. Ardından paketlenip poşetlenir.'],
  ['Büyük halıyı evde yıkamak neden zordur?', 'Büyük halıların evde iyice durulanması ve tam kurutulması zordur. Halı tam kurumazsa nem ve koku kalabilir.'],
  ['Fabrikada yıkatmak için halıyı kendim mi götürmeliyim?', 'Gerekmez. Hizmet bölgelerinde halılar adresinizden ücretsiz alınır ve teslim edilir.'],
]

function Page() {
  return <ContentPage
    eyebrow="BİLGİ MERKEZİ · YÖNTEM"
    crumbs={['Bilgi merkezi', 'Evde mi, fabrikada mı?']}
    title={<>Halı evde mi yıkanmalı,<br /><em>fabrikada mı?</em></>}
    lead="Fabrikada yıkamada halı önce makinede çırpılır, otomatik makinede yıkanır, basınçlı suyla durulanır ve kapalı odalarda kurutulur. Evde bu adımların hepsini yapmak zordur. Özellikle büyük halılar evde iyi durulanmaz ve tam kurumazsa nem ve koku kalabilir."
    updated="2 Aralık 2026"
    faqs={faqs}
    related="/hali-yikama"
    contactTitle="Halılarınızı kapınızdan alalım."
  >
    <ArticleSection title="Fabrikada hangi adımlar uygulanıyor?">
      <p>İpek Halı Yıkama’nın fabrikasında her halı aynı yedi aşamadan geçer:</p>
      <ol>
        <li>Çırpma makinesiyle toz ve gevşek kirlerin alınması</li>
        <li>25 fırçalı otomatik makinede sıcak suyla yıkama</li>
        <li>3 bar basınçlı durulama</li>
        <li>Sıkma</li>
        <li>Özel kapalı kurutma odalarında kurutma</li>
        <li>Paketleme makinesinde teslimata hazırlama</li>
        <li>Otomatik poşetleme</li>
      </ol>
      <p>Ayrıntılar <a href="/nasil-yikanir">7 aşamalı yıkama sistemi</a> sayfasında.</p>
    </ArticleSection>

    <ArticleSection title="Evde yıkarken nelere dikkat etmeli?">
      <p>Küçük paspas ve kilimleri evde temizlemek mümkün olabilir. Büyük halılarda ise tüm deterjanın durulanması ve halının tabanına kadar kurutulması zordur. Evde yıkamayı düşünüyorsanız halıyı tamamen kurumadan sermeyin ve önce görünmeyen bir köşede deneme yapın.</p>
    </ArticleSection>

    <ArticleSection title="Ücret ve servis">
      <p>Fabrikada halı yıkama ücreti 130 TL/m²’dir; 6 m² ve altındaki siparişlerde minimum ücret 780 TL’dir. Hizmet bölgelerinde halılar adresinizden ücretsiz alınır ve genellikle 2 günde teslim edilir. <a href="/hali-yikama-fiyatlari">Fiyat tablosu</a></p>
    </ArticleSection>
  </ContentPage>
}
