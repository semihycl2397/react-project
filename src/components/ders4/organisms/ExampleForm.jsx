import React from "react";
// 1. ADIM: PROFESYONEL ARAÇLAR
// Formik: Form yönetim kütüphanesi (Motor).
// Form: Formik'in özel <form> etiketi.
import { Formik, Form } from "formik";

// Yup: Doğrulama (Validation) kütüphanesi.
// "İsim en az 3 harf olsun", "Email geçerli olsun" gibi kuralları yazarız.
import * as Yup from "yup";

// 2. ADIM: MOLEKÜLLERİ ÇAĞIRMA
// Hazırladığımız özel parçaları buraya çağırıyoruz.
import NameField from "../molecules/NameField";
import GenderRadioField from "../molecules/GenderRadioField";
import AgreementCheckboxField from "../molecules/AgreementCheckboxField";
import CitySelectField from "../molecules/CitySelectField";

// 3. ADIM: KURALLAR KİTABI (SCHEMA)
// Yup kütüphanesi ile formun kurallarını belirliyoruz.
const validationSchema = Yup.object({
  // name: Bir yazı (string) olmalı ve boş bırakılamaz (required).
  name: Yup.string().required("İsim zorunludur."),
  
  // gender: Mutlaka seçilmeli.
  gender: Yup.string().required("Cinsiyet seçilmelidir."),
  
  // city: Mutlaka seçilmeli.
  city: Yup.string().required("Şehir seçmelisiniz."),
  
  // agree: Boolean (True/False) olmalı ve değeri "true" olmalı.
  agree: Yup.boolean().oneOf([true], "Sözleşmeyi kabul etmelisiniz."),
});

export default function ExampleForm() {
  return (
    // 4. ADIM: FORMİK MOTORUNU BAŞLATMA
    <Formik
      // A. BAŞLANGIÇ DEĞERLERİ
      // Buradaki isimler (name, gender vb.) Moleküllerdeki "name" prop'u ile AYNI olmalı!
      initialValues={{
        name: "",
        gender: "",
        city: "",
        agree: false,
      }}
      
      // B. KURALLARI TANIMLAMA
      // Yukarıda yazdığımız kuralları motora veriyoruz.
      validationSchema={validationSchema}
      
      // C. GÖNDERME İŞLEMİ (ON SUBMIT)
      // Form hatasızsa ve butona basıldıysa burası çalışır.
      // values: Formdaki veriler.
      // actions: Formu sıfırlama, yükleniyor durumunu yönetme araçları.
      onSubmit={async (values, { resetForm, setSubmitting }) => {
        console.log("Gönderilen Veriler:", values);

        // API Loading Simülasyonu (5 saniye bekle)
        await new Promise((res) => setTimeout(res, 5000));

        // İşlem bitince formu temizle ve yükleniyor animasyonunu durdur.
        resetForm();
        setSubmitting(false);
      }}
    >
      {/* 5. ADIM: GÖRÜNÜM (RENDER PROPS)
          Formik bize içeride kullanmamız için bazı değişkenler verir.
          isSubmitting: "Şu an gönderiliyor mu?" bilgisi.
      */}
      {({ isSubmitting }) => (
        
        // <Form>: Formik'in özel etiketi. "onSubmit" yazmana gerek yok, otomatik bağlıdır.
        <Form className="flex flex-col gap-4 p-4 border rounded max-w-sm">
          
          {/* İŞTE BÜYÜ! 🎩
              Dikkat et, hiçbirine "value" veya "onChange" göndermiyoruz.
              Çünkü hepsi Formik'e otomatik bağlı.
              NameField'in içinde <Field name="name" /> var, o gelip buradaki
              initialValues.name ile eşleşiyor.
          */}
          <NameField />
          <GenderRadioField />
          <CitySelectField />
          <AgreementCheckboxField />

          {/* BUTON
              isSubmitting (Yükleniyor) durumuna göre şekil değiştiriyor.
          */}
          <button
            type="submit"
            disabled={isSubmitting} // Yüklenirken tıklanmasın.
            className={`p-2 text-white rounded ${
              isSubmitting ? "bg-gray-400" : "bg-blue-600"
            }`}
          >
            {isSubmitting ? "Gönderiliyor..." : "Gönder"}
          </button>
        </Form>
      )}
    </Formik>
  );
}