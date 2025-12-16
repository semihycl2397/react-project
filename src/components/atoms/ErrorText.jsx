// 1. ADIM: BİLEŞEN VE PROPS
// Bu fonksiyon dışarıdan tek bir bilgi bekliyor: message (Mesaj)
// Örn: "Şifre en az 6 karakter olmalı"
export default function ErrorText({ message }) {
    
    return (
        // 2. ADIM: STİL VE GÖRÜNTÜLEME
        // style={{ color: 'red' }}: 
        // Burada Tailwind (className) yerine "Inline Style" (Satır içi stil) kullanılmış.
        // React'te stil objesi {{ çift parantez }} ile yazılır.
        <p style={{ color: 'red' }}>
            
            {/* Burada sabit bir "Hata:" yazısı var.
               Yanına da dışarıdan gelen dinamik mesaj ekleniyor.
               Çıktı şöyle olur: "Hata: Şifre çok kısa"
            */}
            Hata:{message}
            
        </p>
    );
}