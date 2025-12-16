// 1. ADIM: BİLEŞEN (FONKSİYON) TANIMLAMA
// React'te her şey bir JavaScript fonksiyonudur.
// Tek kural: Fonksiyon ismi Büyük Harfle başlamalıdır (Hello).
function Hello() {
  
  // 2. ADIM: GÖRÜNTÜYÜ DÖNDÜRME (RETURN)
  // Bu fonksiyonun tek bir görevi var: Ekrana HTML'e benzeyen bu kodu (JSX) basmak.
  // Burada ne State (hafıza) var, ne Props (dışarıdan veri alma) var.
  // Sadece statik, değişmeyen bir yazı var.
  return <h1>Hello, World!</h1>;
}

// 3. ADIM: DIŞARI AÇMA (EXPORT)
// Bu "Hello" parçasını paketleyip dışarı gönderiyoruz.
// Böylece App.jsx dosyası bunu "import" edip kullanabilir.
export default Hello;