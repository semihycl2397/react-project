import React from "react";
// 1. ADIM: KÜTÜPHANE
import { Field, ErrorMessage } from "formik";

// 2. ADIM: BİLEŞEN VE PROPS
// type = "text": Bu varsayılan değerdir. 
// Eğer sen bu bileşeni kullanırken tip belirtmezsen, otomatik olarak düz yazı kutusu olur.
// Ama istersen type="password" veya type="email" göndererek kutunun davranışını değiştirebilirsin.
export default function TextInput({ label, name, type = "text" }) {
    return (
        // DIŞ KAPLAYICI
        // Etiket, Kutu ve Hata mesajını alt alta dizmek için flex-col kullanıldı.
        // gap-1: Başlık ile kutu arasına çok az (4px) boşluk koyar.
        <div className="flex flex-col gap-1">

            {/* BAŞLIK (LABEL)
                Kutunun üzerinde ne yazacağını gösterir. (Örn: "Adınız", "Şifreniz")
            */}
            <label className="font-medium">{label}</label>

            {/* AKILLI INPUT (FIELD)
                Formik'in Field bileşeni.
                name: Veritabanındaki anahtar kelime.
                type: Dışarıdan gelen tipe göre şekil alır (yazı, şifre, email vb.).
                className: Kenarlık (border), iç boşluk (p-2) ve yuvarlatılmış köşeler (rounded).
            */}
            <Field
                name={name}
                type={type}
                className="border p-2 rounded"
            />

            {/* HATA MESAJI
                Kullanıcı boş bırakırsa veya yanlış formatta girerse uyarı burada çıkar.
            */}
            <ErrorMessage
                name={name}
                className="text-red-500 text-sm"
                component="div"
            />
            
        </div>
    );
}