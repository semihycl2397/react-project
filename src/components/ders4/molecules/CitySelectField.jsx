import React from "react";
import Selectbox from "../atoms/Selectbox";

export default function CitySelectField() {
  return (
    <Selectbox
      label="Şehir"
      name="city"
      options={[
        {value: "istanbul", label: "İstanbul"},
        {value: "ankara", label: "Ankara"},
        {value: "izmir", label: "İzmir"},
      ]}
    />
  );
}  