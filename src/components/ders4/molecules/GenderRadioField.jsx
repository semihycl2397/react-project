import React from "react";
// 1. ADIM: ATOMU ÇAĞIRMA
// Daha önce yaptığımız, çok seçenekli yuvarlak buton grubunu içeri alıyoruz.
import RadioGroup from "../atoms/RadioGroup";

export default function GenderRadioField() {
    return (
        // 2. ADIM: MOLEKÜL OLUŞTURMA (ÖZELLEŞTİRME)
        // Genel "RadioGroup" atomunu kullanıyoruz ama
        // ona sadece "Cinsiyet" ile ilgili verileri veriyoruz.
        <RadioGroup
            name="gender"       // Veritabanına "gender" ismiyle kaydedilecek.
            label="Cinsiyet"    // Kullanıcı ekranda "Cinsiyet" yazısı görecek.
            
            // 3. ADIM: SEÇENEKLERİ SABİTLEME
            // Bu bileşen her zaman Kadın/Erkek seçeneklerini sunacak.
            // Ana formda tekrar tekrar bu listeyi yazmaya gerek kalmayacak.
            options={[
                { value: "male", label: "Erkek" },
                { value: "female", label: "Kadın" },
            ]}
        />
    );
}