import React from "react";

// 1. ADIM: BİLEŞEN VE PROPS
// Bu kutu "Aptal" (Stateless) bir bileşendir. Yani hafızası yoktur.
// Hafıza, onu çağıran "Patron" bileşendedir (Parent Component).
// value: "Kutunun içinde şu an ne yazıyor?" (Patrondan gelen bilgi)
// onChange: "Biri tuşa basınca ne yapayım?" (Patrona haber verme fonksiyonu)
export default function SearchInput({ value, onChange }) {
    return (
        // SAF HTML INPUT
        // Herhangi bir div içine sarılmamış, direkt input dönüyor.
        <input
            // A. VERİYİ GÖSTERME (CONTROLLED COMPONENT)
            // Kutunun içindeki yazı tamamen yukarıdan gelen "value" değişkenine bağlıdır.
            // React dünyasında buna "Kontrollü Bileşen" denir.
            value={value}

            // B. DEĞİŞİKLİĞİ YAKALAMA VE İLETME
            // Burası biraz farklı ve önemli!
            // (e) => ... : Bu bir olay (event) yakalayıcıdır.
            // e.target.value : Kullanıcının o an yazdığı harftir.
            // onChange(...) : Biz sadece harfi alıp yukarıya (Patrona) gönderiyoruz.
            // Yani yukarıdaki fonksiyon bütün "event" nesnesini değil, sadece "yazıyı" alacak.
            onChange={(e) => onChange(e.target.value)}

            // C. İPUCU YAZISI
            // Kutu boşken içinde silik şekilde "Search..." yazar.
            placeholder="Search..."
        />
    );
}