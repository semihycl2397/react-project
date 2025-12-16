// 1. ADIM: OYUNCULARI SAHNEYE ÇAĞIRMA
// Hoca iki farklı form hazırlamış ama şu an sadece birini kullanıyor.

// Formik ile yapılan form (Şu an devre dışı/yorum satırında).
// import ExampleForm from "./components/ders4/organisms/ExampleForm";

// Custom Hook (kendi yazdığımız useForm) ile yapılan form.
// Dosya yoluna dikkat: components -> ders4 -> organisms klasöründen geliyor.
import CustomHookForm from "./components/ders4/organisms/CustomHookForms";

function App() {
  return (
    // 2. ADIM: SAHNE DÜZENİ (LAYOUT)
    // Buradaki CSS sınıfları (Tailwind) formu sayfanın tam ortasına koyar.
    // min-h-screen: Yükseklik en az ekran boyu kadar olsun (Sayfayı kaplasın).
    // flex items-center justify-center: İçindeki elemanı hem dikey hem yatay ortala.
    <div className="min-h-screen flex items-center justify-center">
      
      {/* 3. ADIM: GÖSTERİM
          Hangi bileşeni ekrana basmak istiyorsan onu buraya yazarsın.
      */}

      {/* Formik versiyonu kapalı (Kod çalışmaz, sadece durur) */}
      {/*<ExampleForm />*/}
      
      {/* Hook versiyonu AÇIK (Ekranda bu görünecek) */}
      <CustomHookForm />
      
    </div>
  );
}

export default App;