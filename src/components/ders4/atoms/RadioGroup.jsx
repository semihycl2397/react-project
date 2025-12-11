import React from "react";
import {Field, ErrorMessage} from "formik";

export default function RadioGroup({label, name, options}) {
    return (
        <div className="flex flex-col gap-1">
            <p className="font-medium">{label}</p>
            {options.map((opt) => (
                <label key={opt.value} className="flex items-center gap-2">
                    <Field type="radio" name={name} value={opt.value} />
                    {opt.label}
                </label>    
            ))}
             <ErrorMessage
                        name= {name}
                        className = "text-red-500 text-sm"
                        component= "div"
                        />

        </div>
    );
}