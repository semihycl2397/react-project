import React from "react";
// 1. ADIM: ATOMU ÇAĞIRMA
// Daha önce yazdığımız genel amaçlı "Yazı Kutusu"nu (TextInput) çağırıyoruz.
import TextInput from "../atoms/TextInput";

export default function NameField() {

    return (
        // 2. ADIM: ÖZELLEŞTİRME
        // Genel kutuyu alıyoruz ve "İsim" girmek için ayarlıyoruz.
        // label="İsim": Kutunun üstünde İsim yazacak.
        // name="name": Veritabanına "name" olarak kaydedilecek.
        <TextInput label="İsim" name="name" />
    );
}