import React from "react";
// 1. ADIM: KÜTÜPHANE ÇAĞIRMA
// Formik kütüphanesinden iki önemli parçayı içeri alıyoruz:
// Field: Bizim HTML'deki <input> etiketimizin "akıllı" halidir.
// ErrorMessage: Hata olduğunda (örn: zorunlu alan boşsa) mesajı gösteren parçadır.
import { Field, ErrorMessage } from "formik";

// 2. ADIM: BİLEŞENİ OLUŞTURMA
// Bu fonksiyona dışarıdan iki bilgi (Props) gönderilecek:
// label: Kutucuğun yanında yazacak yazı (Örn: "Kuralları okudum").
// name: Bu verinin veritabanına giderkenki ismi (Örn: "onayKutusu").
export default function Checkbox({ label, name }) {
    return (
        // DIŞ KAPLAYICI (Wrapper)
        // flex-col: İçindeki elemanları (Kutu+Yazı ve Hata Mesajı) ALT ALTA dizer.
        <div className="flex flex-col">

            {/* ETİKET ALANI (LABEL)
                Burada <label> kullanmamızın sebebi Kullanıcı Deneyimidir (UX).
                Kullanıcı sadece minik kutuya tıklamak zorunda kalmaz,
                yazının üzerine tıkladığında da kutu işaretlenir.
                gap-2: Kutu ile yazı arasına biraz boşluk koyar.
            */}
            <label className="flex items-center gap-2">
                
                {/* AKILLI INPUT (FIELD)
                    Normal <input type="checkbox"> yerine bunu kullanıyoruz.
                    Formik kütüphanesi bu "name" sayesinde kutunun işaretli olup olmadığını
                    otomatik takip eder. Ekstra kod yazmamıza gerek kalmaz.
                */}
                <Field
                    name={name}        // Formik bu ismi kullanarak veriyi saklar.
                    type="checkbox"    // Bunun bir "Tik Kutusu" olduğunu belirtir.
                />

                {/* Kutunun hemen yanındaki yazı (Props'tan gelen) */}
                {label}
            </label>

            {/* HATA MESAJI ALANI
                Bu kısım normalde görünmez. 
                Sadece form gönderildiğinde bir hata varsa (mesela kutu işaretlenmemişse)
                otomatik olarak ortaya çıkar ve hatayı yazar.
            */}
            <ErrorMessage
                name={name}                       // Hangi inputun hatasını göstereceğini bilir.
                className="text-red-500 text-sm"  // Yazıyı kırmızı ve küçük yapar (Tailwind).
                component="div"                   // Hatayı bir <div> etiketi içinde basar.
            />
            
        </div>
    );
}