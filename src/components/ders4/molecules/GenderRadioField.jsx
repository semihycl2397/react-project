import React from "react";
import RadioGroup from "../atoms/RadioGroup";

export default function GenderRadioField() {
    return (
        <RadioGroup
            name="gender"
            label = "Cinsiyet"
            options={[
                {value: "male", label: "Erkek"},
                {value: "female", label: "Kadın"},

            ]}
        />
    );
}   