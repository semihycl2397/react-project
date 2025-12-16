import React from "react";
// 1. ADIM: KÜTÜPHANE ÇAĞIRMA
import { Field, ErrorMessage } from "formik";

// 2. ADIM: BİLEŞEN VE PARAMETRELER (PROPS)
// Bu bileşen dışarıdan 3 bilgi bekliyor:
// label: Sorunun başlığı (Örn: "Cinsiyetiniz").
// name: Veritabanındaki adı (Örn: "gender").
// options: Seçeneklerin listesi. Bu bir dizidir (Array). 
//          Örn: [{label: "Erkek", value: "male"}, {label: "Kadın", value: "female"}]
export default function RadioGroup({ label, name, options }) {
    return (
        // DIŞ KAPLAYICI
        // Seçenekleri alt alta dizmek için flex-col kullanılmış.
        <div className="flex flex-col gap-1">

            {/* SORU BAŞLIĞI 
                Örn: "Cinsiyet Seçiniz" yazısı burada görünür.
                font-medium: Yazıyı biraz kalın yapar.
            */}
            <p className="font-medium">{label}</p>

            {/* 3. ADIM: SEÇENEKLERİ ÇOĞALTMA (MAPPING)
                Burada "options" listesindeki her bir seçenek için ekrana bir buton çiziyoruz.
                Elle tek tek yazmak yerine "map" döngüsü ile listeyi dönüyoruz.
            */}
            {options.map((opt) => (
                
                // Her seçenek için tıklanabilir bir alan oluşturuyoruz.
                // key={opt.value}: React'in listeyi karıştırmaması için her satıra eşsiz bir kimlik veriyoruz.
                <label key={opt.value} className="flex items-center gap-2">
                    
                    {/* RADYO BUTONU
                        type="radio": Bunun yuvarlak seçim butonu olduğunu belirtir.
                        name={name}: HEPSİNİN İSMİ AYNIDIR. Bu çok önemli! 
                                     İsimleri aynı olduğu için sadece BİR tanesini seçebilirsin.
                        value={opt.value}: Seçilince arka plana ne gönderilecek? (Örn: "male")
                    */}
                    <Field type="radio" name={name} value={opt.value} />
                    
                    {/* Ekranda görünen seçenek yazısı (Örn: "Erkek") */}
                    {opt.label}
                </label>    
            ))}

            {/* HATA MESAJI
                Kullanıcı hiçbirini seçmeden geçerse uyarı burada çıkar.
            */}
            <ErrorMessage
                name={name}
                className="text-red-500 text-sm"
                component="div"
            />

        </div>
    );
}