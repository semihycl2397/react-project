import { useState } from "react";

// 1. ADIM: HOOK TANIMI
// Bu fonksiyon dışarıdan iki şey alır:
// initialValues: Başlangıç verileri (Boş isim, boş email vb.)
// onSubmit: "Her şey tammamsa ve gönderilirse ne yapayım?" fonksiyonu.
export default function useForm(initialValues, onSubmit) {
    
    // 2. ADIM: HAFIZA (STATE) YÖNETİMİ
    // values: Formdaki verilerin anlık hali.
    const [values, setValues] = useState(initialValues);
    
    // errors: Hata mesajlarının tutulduğu obje (Örn: {name: "İsim zorunlu"}).
    const [errors, setErrors] = useState({});
    
    // isSubmitting: "Şu an sunucuyla konuşuyor muyum?" (Yükleniyor durumu).
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 3. ADIM: DEĞİŞİKLİĞİ YAKALAMA (HANDLE CHANGE)
    // Kullanıcı herhangi bir tuşa bastığında bu çalışır.
    const handleChange = (e) => {
        // e.target: Olayın olduğu kutu (Input).
        // name: Kutunun ismi (örn: "email"), type: Tipi, value: Yazılan yazı, checked: Tikli mi?
        const { name, type, value, checked } = e.target;

        setValues({
            ...values, // Eskiden var olan diğer verileri koru (Spread Operator).
            
            // DİKKAT: "Dinamik Key" kullanımı ([name]).
            // Eğer kutu "checkbox" ise "checked" değerini, değilse "value" değerini al.
            [name]: type === "checkbox" ? checked : value,
        });
    };

    // 4. ADIM: KONTROL MEKANİZMASI (VALIDATION)
    // Kuralları burada belirliyoruz.
    const validate = () => {
        let tempErrors = {}; // Geçici hata torbası.

        // Eğer isim boşsa torbaya hata at.
        if (!values.name) {
            tempErrors.name = "Name is required.";
        }
        // Eğer email boşsa hata at.
        if (!values.email) {
            tempErrors.email = "Email is required.";
        }
        // Eğer sözleşme (agree) true değilse hata at.
        if (!values.agree) { 
            tempErrors.agree = "You must accept the agreement.";
        }

        setErrors(tempErrors); // Hataları ana hafızaya kaydet.
        
        // Eğer torba boşsa (hata yoksa) "true" döndür, yoksa "false".
        return Object.keys(tempErrors).length === 0;
    };

    // 5. ADIM: GÖNDERME İŞLEMİ (SUBMIT)
    const handleSubmit = async (e) => {
        e.preventDefault(); // Sayfanın yenilenmesini engelle (Standart HTML davranışını durdur).
        
        // Önce kontrol et. Eğer hata varsa (validate false dönerse) işlemi durdur.
        if (!validate()) return;

        // Hata yoksa yükleniyor moduna geç (Buton grileşsin).
        setIsSubmitting(true);
        
        // Dışarıdan gelen asıl gönderme fonksiyonunu çalıştır ve bitmesini bekle (await).
        await onSubmit(values);
        
        // İşlem bitince yükleniyor modundan çık.
        setIsSubmitting(false);
    };

    // 6. ADIM: DIŞARIYA SERVİS ETME (RETURN)
    // Bu hook'u kullanan sayfaya (CustomHookForm.jsx) bu araçları veriyoruz.
    return {
        values,         // Veriler
        errors,         // Hatalar
        isSubmitting,   // Yükleniyor durumu
        handleChange,   // Değişim fonksiyonu
        handleSubmit,   // Gönderme fonksiyonu
    };
}