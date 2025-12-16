import React from "react";
// DÜZELTME: Harf Hatası
// Dosyanın adı ve içindeki fonksiyon "SelectBox" olduğu için burada da öyle yazmalısın.
// "../atoms/Selectbox" -> "../atoms/SelectBox"
import SelectBox from "../atoms/SelectBox";

export default function CitySelectField() {
  return (
    // 2. ADIM: MOLEKÜL OLUŞTURMA
    // Genel amaçlı "SelectBox" atomunu çağırıp,
    // ona "Şehir Seçimi"ne özel verileri gönderiyoruz.
    <SelectBox
      label="Şehir"      // Kutunun üzerinde yazacak başlık
      name="city"        // Veritabanına gidecek isim (key)
      
      // 3. ADIM: SEÇENEKLER LİSTESİ
      // Genel atom bizden bir "options" listesi bekliyordu.
      // Şehirleri burada tanımlayıp atoma teslim ediyoruz.
      options={[
        // value: Arka plana giden kod (Örn: istanbul)
        // label: Kullanıcının ekranda gördüğü yazı (Örn: İstanbul)
        { value: "istanbul", label: "İstanbul" },
        { value: "ankara", label: "Ankara" },
        { value: "izmir", label: "İzmir" },
      ]}
    />
  );
}