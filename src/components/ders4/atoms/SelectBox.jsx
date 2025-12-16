import React from "react";
// 1. ADIM: KÜTÜPHANE
import { Field, ErrorMessage } from "formik";

// 2. ADIM: BİLEŞEN VE PROPS
// options: Bu çok önemli. Buraya şehirler listesi gibi bir dizi (Array) gelecek.
// Örn: [{label: "İstanbul", value: "34"}, {label: "Ankara", value: "06"}]
export default function SelectBox({ label, name, options }) {
    return (
        // DIŞ KAPLAYICI
        <div className="flex flex-col gap-1">

            {/* BAŞLIK (LABEL)
                Örn: "Şehriniz" yazısı kutunun üzerinde durur.
            */}
            <label className="font-medium">{label}</label>

            {/* 3. ADIM: AÇILIR KUTU (SELECT)
                Buradaki sihirli kelime: as="select"
                Normalde <Field /> düz bir yazı kutusudur. 
                Ama as="select" dersen Formik bunu bir <select> (açılır liste) haline getirir.
                className: Kenarlık (border), iç boşluk (p-2) ve oval köşeler (rounded) ekler.
            */}
            <Field as="select" name={name} className="border p-2 rounded">
                
                {/* VARSAYILAN SEÇENEK (BOŞ)
                   Kullanıcı henüz bir şey seçmediğinde görünen yazı.
                   value="" (boş) olduğu için, eğer kullanıcı bunu seçili bırakırsa
                   form "boş bırakıldı" hatası verebilir. Bu istediğimiz bir şey.
                */}
                <option value="">--Seçiniz--</option>

                {/* 4. ADIM: LİSTEYİ DÖNMEK (MAPPING)
                    RadioGroup'ta yaptığımızın aynısı.
                    Dışarıdan gelen "options" listesini tek tek <option> etiketine çeviriyoruz.
                */}
                {options.map((opt) => (
                    // value: Veritabanına gidecek kod (Örn: 34)
                    // {opt.label}: Ekranda görünen yazı (Örn: İstanbul)
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}

            </Field>

            {/* HATA MESAJI 
                Eğer kullanıcı "--Seçiniz--" kısmında bırakıp geçerse
                "Bu alan zorunludur" gibi bir hata burada çıkar.
            */}
            <ErrorMessage
                name={name}
                className="text-red-500 text-sm"
                component="div"
            />

        </div>
    );
}