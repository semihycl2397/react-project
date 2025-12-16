import React from "react";
// 1. ADIM: ATOMU İÇERİ ALMA
// Daha önce yaptığımız genel amaçlı "Checkbox" bileşenini çağırıyoruz.
// (Not: Kodda isim 'Checbox' olarak yazılmış, eğer dosya adın 'Checkbox.jsx' ise buradaki 'h' harfine dikkat et.)
import Checbox from "../atoms/Checkbox";

export default function AgreementCheckboxField() {
    return (
        // 2. ADIM: ÖZELLEŞTİRME (MOLEKÜL OLUŞTURMA)
        // Burada genel "Kutuyu" kullanıyoruz ama içini özel bilgilerle dolduruyoruz.
        <Checbox 
            // label: Kutunun yanında yazacak özel metin.
            label="Kullanım sözleşmesini kabul ediyorum." 
            
            // name: Bu veri form gönderildiğinde hangi isimle gidecek?
            // "agree": true/false olarak kaydedilecek.
            name="agree"
        />
    );
}