import React from "react";
// 1. ADIM: BEYNİ (HOOK) ÇAĞIRMA
// Formun bütün mantığını (hata kontrolü, veri saklama) yapan özel kancayı çağırıyoruz.
import useForm from "../../../hooks/useForm";

// 2. ADIM: PARÇALARI ÇAĞIRMA
// Daha önce incelediğimiz "Manuel" çalışan bileşenleri alıyoruz.
import SimpleNameField from "../molecules/SimpleNameField";
import TextInputHook from "../atoms/TextInputHook";

export default function CustomHookForm() {
  
  // 3. ADIM: MOTORU ÇALIŞTIRMA (HOOK KULLANIMI)
  // useForm fonksiyonunu çalıştırıyoruz ve bize verdiği araçları
  // "Destructuring" (Parçalarına ayırma) yöntemiyle alıyoruz.
  const {
    values,        // Formdaki verilerin olduğu paket (isim, email vb.)
    errors,        // Hata mesajlarının olduğu paket
    isSubmitting,  // "Şu an gönderiliyor mu?" bilgisi (true/false)
    handleChange,  // Yazı yazınca çalışacak fonksiyon
    handleSubmit,  // Form gönderilince çalışacak fonksiyon
  } = useForm(
    // A. BAŞLANGIÇ DEĞERLERİ (Initial Values)
    {
      name: "",
      email: "",
      agree: false,
    },
    // B. GÖNDERME FONKSİYONU (onSubmit)
    // Form hatasızsa ve gönder butonuna basıldıysa burası çalışır.
    async (vals) => {
      console.log("Formdan Gelen Veriler:", vals);
      
      // SAHTE BEKLETME (SİMÜLASYON)
      // Gerçek hayatta sunucuya veri gitmesi zaman alır.
      // Hoca bunu göstermek için 5 saniyelik (5000ms) yapay bir bekleme koymuş.
      await new Promise((res) => setTimeout(res, 5000));
    }
  );

  return (
    // 4. ADIM: FORM YAPISI
    // onSubmit={handleSubmit}: "Gönder"e basınca Hook'un içindeki fonksiyonu çalıştır.
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-4 border rounded max-w-sm"
    >
      
      {/* 5. ADIM: İSİM ALANI (MOLEKÜL KULLANIMI)
          Formik olmadığı için her şeyi (değer, hata, değişim) ELİMİZLE veriyoruz.
      */}
      <SimpleNameField
        values={values}
        errors={errors}
        handleChange={handleChange}
      />

      {/* 6. ADIM: EMAIL ALANI (ATOM KULLANIMI)
          Molekül kullanmadan direkt Atom kullanmış. Yine her şeyi elle bağlıyoruz.
      */}
      <TextInputHook
        label="Email"
        name="email"
        value={values.email}      // Kutunun içi values.email'e bağlı
        onChange={handleChange}   // Yazınca handleChange çalışsın
        error={errors.email}      // Hata varsa errors.email'i göstersin
      />

      {/* 7. ADIM: SÖZLEŞME (SAF HTML KULLANIMI)
          Burada ne Atom ne Molekül var. Direkt HTML input kullanılmış.
          Mantık yine aynı: value yerine "checked" kullanılır.
      */}
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="agree"
          checked={values.agree}  // Checkbox'ta value değil "checked" bakarız.
          onChange={handleChange}
        />
        Sözleşmeyi kabul ediyorum
      </label>
      
      {/* HTML Checkbox'ın hatasını manuel gösteriyoruz */}
      {errors.agree && (
        <span className="text-red-500 text-sm">{errors.agree}</span>
      )}

      {/* 8. ADIM: BUTON VE DURUM YÖNETİMİ
          isSubmitting (Yükleniyor) durumuna göre butonun rengi ve yazısı değişiyor.
      */}
      <button
        type="submit"
        disabled={isSubmitting} // Yüklenirken butona tıklanmasın (Pasif olsun).
        
        // Dinamik CSS: Eğer yükleniyorsa gri (gray), değilse mavi (blue) olsun.
        className={`p-2 text-white rounded ${
          isSubmitting ? "bg-gray-400" : "bg-blue-600"
        }`}
      >
        {/* Yükleniyorsa "Gönderiliyor...", değilse "Gönder" yazsın. */}
        {isSubmitting ? "Gönderiliyor..." : "Gönder"}
      </button>

    </form>
  );
}