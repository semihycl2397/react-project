export default function LoadingText() {
  // Bu bileşen, veri henüz yüklenmediyse kullanıcıya beklemesi gerektiğini söyler.
  // Genellikle veri çekme (fetch) işlemi bitene kadar ekranda bu yazı gösterilir.
  return (
    <p>Yükleniyor...</p>
  );
}