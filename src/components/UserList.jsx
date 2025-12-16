// 1. ADIM: HOOK'LARI ÇAĞIRMA
// useState: Veriyi hafızada tutmak için.
// useEffect: Sayfa açıldığında "bir kereye mahsus" işlem yapmak için.
import { useEffect, useState } from "react";

function UserList() {
    
    // 2. ADIM: HAFIZA (STATE) OLUŞTURMA
    // Başlangıçta elimizde hiç kullanıcı yok, bu yüzden boş bir liste ([]) veriyoruz.
    // users: Kullanıcı listesi.
    // setUsers: Bu listeyi güncelleyecek fonksiyon.
    const [users, setUsers] = useState([]);

    // 3. ADIM: VERİ ÇEKME (SIDE EFFECT)
    // useEffect, React'e şunu der: "Bileşen ekrana yerleşince bu kodu çalıştır."
    useEffect(() => {
        
        // A. İSTEK GÖNDER (FETCH)
        // Bu adrese internet üzerinden bir istek atıyoruz. (Sahte bir veri servisi)
        fetch("https://jsonplaceholder.typicode.com/users")
            
            // B. CEVABI DÖNÜŞTÜR (JSON)
            // Gelen ham veriyi JavaScript'in anlayacağı formata (JSON) çeviriyoruz.
            .then((response) => response.json())
            
            // C. HAFIZAYI GÜNCELLE (STATE UPDATE)
            // Veri hazır olduğunda "setUsers" diyerek hafızaya kaydediyoruz.
            // Bu işlem olunca React ekranı otomatik olarak yeniler.
            .then((data) => setUsers(data));
            
    }, []); // <--- DİKKAT: Bu sondaki boş dizi ([]), "Bunu sadece İLK açılışta yap" demektir.
            // Eğer bunu koymazsan sonsuz döngüye girip sürekli istek atabilir.

    // 4. ADIM: GÖRÜNTÜLEME
    return (
        <ul>
            {/* LİSTEYİ DÖNME (MAPPING)
                Başlangıçta "users" boştur, ekranda bir şey görünmez.
                Veri gelince React burayı tekrar çalıştırır ve isimleri dizer.
            */}
            {users.map((user) => (
                // Her kullanıcı için benzersiz bir "key" (id) kullanmak zorunludur.
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}

export default UserList;