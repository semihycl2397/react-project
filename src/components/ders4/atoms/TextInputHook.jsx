import React from "react";

export default function TextInputHook({ label, value, onChange, name, error }) {
    return (
        <div className="flex flex-col gap-1">
            <label className="font-medium">{label}</label>
            <input
            name={name}
            value={value}
            onChange={onChange}
            className="border p-2 rounded"
            />
            {error && <span className="text-red-500 text-sm">{error}</span>}
        </div>
    );
}
