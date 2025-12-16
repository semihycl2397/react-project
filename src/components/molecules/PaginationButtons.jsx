import React from "react";

// 1. ADIM: BİLEŞEN VE PROPS (GELEN VERİLER)
// Bu bileşen çalışmak için "Patron"dan (Parent Component) 3 emir bekler:
// page: "Şu an kaçıncı sayfadayız?" (Sayı)
// onPrev: "Geri butonuna basılınca ne yapayım?" (Fonksiyon)
// onNext: "İleri butonuna basılınca ne yapayım?" (Fonksiyon)
export default function PaginationButtons({ page, onPrev, onNext }) {
    return (
        // DIŞ KAPLAYICI KUTU
        // style={{marginTop: 20}}: React'te CSS'i doğrudan etiketin içine yazarken
        // iki süslü parantez {{ }} kullanılır ve camelCase (marginTop) yazılır.
        // Bu kutuyu yukarıdan 20 piksel aşağı iter.
        <div style={{ marginTop: 20 }}>
            
            {/* ÖNCEKİ (PREVIOUS) BUTONU */}
            <button 
                onClick={onPrev}       // Tıklanınca sayfayı bir azaltan fonksiyonu çalıştırır.
                
                // MANTIK: Eğer şu an 1. sayfadaysak (page === 1), daha geriye gidemeyiz.
                // Bu yüzden buton "disabled" (pasif/tıklanamaz) olsun.
                disabled={page === 1}  
            >
                Previous
            </button>

            {/* SONRAKİ (NEXT) BUTONU */}
            <button 
                onClick={onNext}       // Tıklanınca sayfayı bir artıran fonksiyonu çalıştırır.
                style={{ marginLeft: 10 }} // Sol taraftaki butona yapışmasın, 10px boşluk olsun.
            >
                Next
            </button>
            
        </div>
    );
}