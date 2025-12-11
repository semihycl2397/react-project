import React from "react";
import {Field, ErrorMessage} from "formik";

export default function Checkbox({label, name}) {
    return (
        <div className="flex flex-col">

            <label className="flex items-center gap-2">
                <Field
                name={name}
                type="checkbox" />
                {label}
            </label>
                 <ErrorMessage
                            name= {name}
                            className = "text-red-500 text-sm"
                            component= "div"
                            />
        </div>
    );
}