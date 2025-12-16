// 1. ADIM: REACT'İN ÇEKİRDEĞİNİ ÇAĞIRMA
// StrictMode: Kodun sağlıklı çalışıp çalışmadığını denetleyen bir "Güvenlik Müfettişi"dir.
import { StrictMode } from 'react'

// createRoot: React 18 ile gelen yeni yöntem.
// HTML sayfasındaki bir elementi, React'in kontrol edeceği bir "Kök"e (Root) dönüştürür.
import { createRoot } from 'react-dom/client'

// 2. ADIM: STİL VE ANA UYGULAMAYI ÇAĞIRMA
// Az önce incelediğimiz global CSS dosyasını buraya ekliyoruz ki her yere etki etsin.
import './index.css'
// Bütün sayfaların toplandığı ana bileşenimiz App.jsx'i çağırıyoruz.
import App from './App'

// 3. ADIM: BAĞLANTIYI KURMA (EN ÖNEMLİ KISIM)
// document.getElementById('root'):
// Gidip index.html dosyasını bulur. Orada id="root" olan boş bir <div> vardır.
// React der ki: "Tamam, benim oyun alanım burası. Buranın içini ben dolduracağım."
createRoot(document.getElementById('root')).render(
  
  // 4. ADIM: EKRANA BASMA (RENDER)
  // StrictMode: Sadece geliştirme aşamasında çalışır. 
  // Olası hataları yakalamak için bileşenleri iki kere çalıştırır (Console'da çift log görürsen şaşırma, sebebi budur).
  <StrictMode>
    
    {/* İşte bütün uygulaman burada! */}
    <App />
    
  </StrictMode>,
)