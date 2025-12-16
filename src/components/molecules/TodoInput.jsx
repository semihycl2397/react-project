import React, { useState } from "react";
// 1. ADIM: HOOK ÇAĞIRMA (useState)
// React'in hafıza özelliğini (State) içeri alıyoruz.
// Bu sayede yazdığımız yazı kaybolmadan ekranda durabilecek.

// onAdd: Bu bir fonksiyondur. "Ekle" butonuna basınca yapılacak asıl işi
// bu bileşeni çağıran "Baba" (Parent) bileşen belirler. Biz sadece tetikleriz.
export default function TodoInput({ onAdd }) {
    
    // 2. ADIM: YEREL HAFIZA (STATE) OLUŞTURMA
    // text: Kutunun içinde o an yazan yazı.
    // setText: Bu yazıyı değiştirmeye yarayan fonksiyon.
    // (""): Başlangıçta kutu boş olsun.
    const [text, setText] = useState("");

    // 3. ADIM: EKLEME MANTIĞI
    // Butona basıldığında çalışacak fonksiyon.
    const handleAdd = () => {
        // GÜVENLİK KONTROLÜ (VALIDATION):
        // Eğer kutu boşsa (!text), hiçbir şey yapma ve fonksiyondan çık.
        // Boş görev eklemeyi engellemek için.
        if (!text) return;

        // BİLDİRİM:
        // Eğer yazı varsa, yukarıdan gelen "onAdd" fonksiyonunu çalıştır
        // ve içindeki yazıyı ona gönder. (Baba bileşene: "Al bunu listeye ekle" diyoruz).
        onAdd(text);

        // TEMİZLİK:
        // Ekleme yapıldıktan sonra kutunun içini tekrar boşalt.
        setText("");
    };

    return (
        <div>
            {/* YAZI KUTUSU */}
            <input
                type="text"
                
                // A. VERİYİ BAĞLAMA
                // Kutunun içi "text" değişkenine (State) bağlıdır.
                value={text}
                
                // B. DEĞİŞİKLİĞİ KAYDETME
                // Kullanıcı her harfe bastığında (onChange),
                // yeni hali "setText" ile hafızaya kaydediyoruz.
                onChange={(e) => setText(e.target.value)}
                
                placeholder="Görev Gir.."
            />

            {/* EKLEME BUTONU */}
            {/* Tıklanınca yukarıdaki "handleAdd" fonksiyonunu çalıştırır. */}
            <button onClick={handleAdd}>Ekle</button>
        </div>
    );
}