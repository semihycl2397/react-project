// 1. ADIM: HOOK ÇAĞIRMA
// React'in "Hafıza" özelliğini (useState) kütüphaneden içeri alıyoruz.
import { useState } from "react";

// 2. ADIM: BİLEŞEN TANIMI
function Counter() {
    
    // 3. ADIM: HAFIZA (STATE) OLUŞTURMA
    // Burası React'in kalbidir.
    // count: Şu anki sayı (Değişken).
    // setCount: Bu sayıyı değiştirecek olan "Kumanda" (Fonksiyon).
    // useState(0): Başlangıç değeri 0 olsun.
    const [count, setCount] = useState(0);

    return (
        // GÖRÜNÜM KISMI (JSX)
        <div>
            
            {/* SAYIYI GÖSTERME
                Süslü parantez { } içine değişken adını yazarak
                hafızadaki sayıyı ekrana yazdırıyoruz.
            */}
            <h2>Counter: {count}</h2>

            {/* ARTIRMA BUTONU
                onClick: Tıklanınca ne olsun?
                setCount(count + 1): "Hafızadaki sayıyı al, 1 ekle ve yeni değeri kaydet."
                NOT: React'te asla "count = count + 1" yazamayız. 
                Mutlaka "setCount" kullanmalıyız ki ekran yenilensin.
            */}
            <button onClick={() => setCount(count + 1)}>Increment</button>

            {/* AZALTMA BUTONU
                Tıklanınca hafızadaki sayıyı 1 eksiltip günceller.
            */}
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            
        </div>
    );
}

// Bileşeni dışarı açıyoruz ki App.jsx içinde kullanılabilsin.
export default Counter;