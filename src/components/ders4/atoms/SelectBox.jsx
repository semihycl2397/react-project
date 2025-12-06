import React from "react";
import {Field, ErrorMessage} from "formik";

export default function SelectBox({label, name, options}) {
    return (
        <div className="flex flex-col gap-1">
            <label className="font-medium">{label}</label>
            <Field as="select" name={name} className="border p-2 rounded">
                <option value="">--Seçiniz--</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </Field>
            <ErrorMessage
            name= {name}
            className = "text-red-500 text-sm"
            component= "div"
            />
        </div>
    );
}