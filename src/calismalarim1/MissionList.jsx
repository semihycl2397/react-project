import React, { useReducer,useState, useEffect } from "react";
import ToDoList from "./organisms/ToDoList";
import Loading from "./atoms/Loading";
import ErrorText from "./atoms/ErrorText";

const INITIAL_STATE = {
  gorevler: [],
  yukleniyor: false,
  hata: null,
  aramaMetni: ""
}
const reducer = (state, action) =>{
  if(!action) return
  switch (action.type) {
    case "VERİ_CEKME_BASLADI":
      return{
        ...state,
        yukleniyor:true,
        hata:null
      }
    case "VERİ_CEKME_BASARILI":
      return{
        ...state,
        yukleniyor: false,
        gorevler: action.payload //gelen veriyi kaydet
      }
    case "VERİ_CEKME_HATASI":
      return{
        ...state,
        yukleniyor:false,
        hata: action.payload
      }
    case "GOREV_EKLE":
        const yeniGorev = {
          id: Date.now(),
          title: action.payload,
          complated: false
        }
        return{
          ...state,
          gorevler: [yeniGorev, ...state.gorevler]//Yeni gorevi başa ekliyoruz
        }
      case "GOREV_SIL":
        return{
          ...state,
          gorevler: state.gorevler.filter((g) => g.id !== action.payload)
        }
      case "ARAMA_YAP":
        return{
          ...state,
          aramaMetni: action.payload
        }
        default:
      return state;
  }
}
export default function MissionList() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE)  
  const aramaYap = (metin) =>{
    dispatch({
      type: "ARAMA_YAP",
      payload: metin
    })
  }
  const filtrelenmisGorevler = state.gorevler.filter(gorev => 
    gorev.title.toLowerCase().includes(state.aramaMetni.toLowerCase())
  );
  const gorevEkle = (yeniBaslik) =>{
    dispatch({
      type: "GOREV_EKLE",
      payload: yeniBaslik
    })
  }
  const gorevSil = (silinecekId) =>{
    dispatch({
      type: "GOREV_SIL",
      payload: silinecekId
    })
  }

  useEffect(()=>{
    const veriCek = async () => {
        dispatch({type:"VERİ_CEKME_BASLADI"})
        try{
          const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
          if(!response.ok) throw new Error("Veri Çekilemedi")
          const data = await response.json()
          setTimeout(()=>{
            dispatch({type:"VERİ_CEKME_BASARILI", payload:data})
          },2000)
        }catch(err){
          dispatch({type:"VERİ_CEKME_HATASI", payload: err.message})
        }
    }
    veriCek()
  },[])
  return (
    <div>
      <h1>Görev Yönetim Paneli</h1>
      
      {state.hata && <ErrorText message={state.hata} />}
      
      {state.yukleniyor ? (
        <Loading />
      ) : (
        <ToDoList
          items={filtrelenmisGorevler}
          onAdd={gorevEkle}
          onDelete={gorevSil}
          onSearch={aramaYap}
        />
      )}
    </div>
  );
}

//useState kullanımı
  // const [gorevler, setGorevler] = useState([]);
  // const [yukleniyor, setYukleniyor] = useState(false);
  // const [hata, setHata] = useState(null);
  // const [aramaMetni, setAramaMetni] = useState("");

  // useEffect(() => {
  //   const veriCek = async () => {
  //     setYukleniyor(true);
  //     try {
  //       const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
  //       if (!response.ok) throw new Error("Veri çekilemedi!");
        
  //       const data = await response.json();
  //       setGorevler(data); 
  //     } catch (err) {
  //       setHata(err.message);
  //     } finally {
  //       setYukleniyor(false);
  //     }
  //   };

  //   veriCek();
  // }, []);

  // const gorevEkle = (yeniBaslik) => {
  //   const yeniGorev = {
  //     id: Date.now(),
  //     title: yeniBaslik,
  //     completed: false
  //   };
  //   setGorevler([yeniGorev, ...gorevler]);
  // };

  // const gorevSil = (silinecekId) => {
  //   const guncelListe = gorevler.filter((gorev) => gorev.id !== silinecekId);
  //   setGorevler(guncelListe);
  // };

  // const filtrelenmisGorevler = gorevler.filter(gorev => 
  //   gorev.title.toLowerCase().includes(aramaMetni.toLowerCase())
  // );