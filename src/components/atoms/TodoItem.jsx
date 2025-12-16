import React from "react";

// 1. ADIM: BİLEŞEN VE PROPS
// text: Ekranda görünecek görev yazısı (Örn: "Süt al").
// onDelete: "Sil" butonuna basılınca çalışacak olan fonksiyon.
// (Bu fonksiyon yukarıdan, yani TodoList bileşeninden gelir).
export default function TodoItem({ text, onDelete }) {
    return (
        // 2. ADIM: SATIR YAPISI (LİST ITEM)
        // style={{...}}: Burada satır içi stil (Inline Style) kullanılmış.
        // display: "flex": İçindeki elemanları (Yazı ve Buton) yan yana dizer.
        // justifyContent: "space-between": Yazıyı en sola, butonu en sağa iter.
        <li style={{ display: "flex", justifyContent: "space-between" }}>
            
            {/* Görevin yazısı */}
            {text}

            {/* SİLME BUTONU
                onClick={onDelete}: Tıklanınca yukarıdan gelen silme emrini tetikler.
            */}
            <button onClick={onDelete}>Sil</button> 
            
        </li>
    );
}