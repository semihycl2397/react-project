import React from "react";
// DİKKAT: Burada "import ... from 'formik'" YOK.
// Çünkü bu bileşen, Formik kütüphanesine bağımlı değil.
// Tamamen saf HTML ve React mantığıyla çalışıyor.

export default function TextInputHook({ label, value, onChange, name, error }) {
    return (
        // DIŞ KAPLAYICI
        <div className="flex flex-col gap-1">

            {/* BAŞLIK (LABEL) */}
            <label className="font-medium">{label}</label>

            {/* SAF HTML INPUT
                Burada <Field> yerine bildiğimiz <input> var.
                Ama bu input "Kontrollü" bir inputtur.
            */}
            <input
                name={name}          // Inputun ismi.
                
                // 1. VERİYİ GÖSTERME (value)
                // Formik'te bu otomatikti. Burada ise kutunun içinde ne yazacağını
                // yukarıdan (Parent componentten) gelen "value" belirler.
                value={value}
                
                // 2. DEĞİŞİKLİĞİ BİLDİRME (onChange)
                // Kullanıcı klavyeye bastığında, bu değişiklik yukarıya bildirilir.
                // "Ben değiştim, yeni değerim bu" der.
                onChange={onChange}
                
                className="border p-2 rounded"
            />

            {/* MANUEL HATA KONTROLÜ (CONDITIONAL RENDERING)
                Formik'teki <ErrorMessage> yerine burada JavaScript mantığı kullanıyoruz.
                Mantık şu: "Eğer (&&) 'error' doluysa, sağ taraftaki <span>'ı ekrana çiz."
                Eğer hata yoksa (error boşsa), bu satır hiç çalışmaz.
            */}
            {error && <span className="text-red-500 text-sm">{error}</span>}
            
        </div>
    );
}