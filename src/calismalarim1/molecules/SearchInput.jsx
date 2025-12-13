import React from "react";
import { useState } from "react";
export default function SearchInput({onMissionAdd}){
    const [arama, setArama] = useState("")

    const onSearch = () =>{
        if(!arama) return

        onMissionAdd(arama)
        setArama("")
    }
    return(
        <div className="search">
            <input 
                type="text"
                value={arama}
                onChange={(e)=> setArama(e.target.value)}
                placeholder="Görev Girin..."
            />
            <button onClick={onSearch}>Görev Ekle</button>
        </div>
    )
}