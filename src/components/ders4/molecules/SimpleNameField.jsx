// 1. ADIM: ATOMU ÇAĞIRMA
// "TextInputHook" bileşenini çağırıyoruz. (Hani şu içinde "value" ve "onChange" olan manuel kutu).
import TextInputHook from '../atoms/TextInputHook';

// DİKKAT: Aşağıdaki satır GEREKSİZ.
// Üsttekiyle aynı dosyayı çağırıyor ve aşağıda hiç kullanılmamış. Silebilirsin.
// import TextHook from '../atoms/TextInputHook'; 

// 2. ADIM: BİLEŞEN VE PROPS
// Bu bileşen "Aptal" (Stateless) bir bileşendir. Hafızası yoktur.
// Bütün veriyi ve emirleri yukarıdan (Parent/Form sayfasından) alır.
// values: Formdaki bütün verilerin olduğu paket.
// errors: Hata mesajlarının olduğu paket.
// handleChange: Yazı yazınca çalışacak fonksiyon.
export default function SimpleNameField({ values, errors, handleChange }) {
    return (
        // 3. ADIM: MANUEL BAĞLAMA
        <TextInputHook
            label="İsim"        // Kutunun başlığı (Kodda "label" kalmış, "İsim" yaptım)
            name="name"         // Inputun kimliği
            
            // VERİYİ BAĞLAMA:
            // "Values paketinin içindeki 'name' bilgisini al, kutuya yaz."
            value={values.name}
            
            // FONKSİYONU BAĞLAMA:
            // "Biri bir şey yazarsa, yukarıdan gelen handleChange fonksiyonunu çalıştır."
            onChange={handleChange}
            
            // HATAYI BAĞLAMA:
            // "Errors paketinde 'name' ile ilgili bir hata varsa göster."
            error={errors.name}
        />
    );
}