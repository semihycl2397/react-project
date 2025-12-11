import React from "react";
import {Field, ErrorMessage} from "formik";

export default function TextInput({label, name, type = "text"}) {
    return (
        <div className="flex flex-col gap-1">
            <label className="font-medium">{label}</label>
            <Field
            name={name}
            type={type}
            className = "border p-2 rounded"
            />
            <ErrorMessage
            name= {name}
            className = "text-red-500 text-sm"
            component= "div"
            />
        </div>
    );
}