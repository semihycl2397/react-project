import React from "react";
import useForm from "../../../hooks/useForm";
import SimpleNameField from "../molecules/SimpleNameField";
import TextInputHook from "../atoms/TextInputHook";

export default function CustomHookForm() {
  const {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
  } = useForm(
    {
      name: "",
      email: "",
      agree: false,
    },
    async (vals) => {
      console.log("Custom Hook Form Values:", vals);
      await new Promise((res) => setTimeout(res, 5000));
    }
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-4 border rounded max-w-sm"
    >
      <SimpleNameField
        values={values}
        errors={errors}
        handleChange={handleChange}
      />

      <TextInputHook
        label="Email"
        name="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="agree"
          checked={values.agree}
          onChange={handleChange}
        />
        Sözleşmeyi kabul ediyorum
      </label>
      {errors.agree && (
        <span className="text-red-500 text-sm">{errors.agree}</span>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={`p-2 text-white rounded ${
          isSubmitting ? "bg-gray-400" : "bg-blue-600"
        }`}
      >
        {isSubmitting ? "Gönderiliyor..." : "Gönder"}
      </button>
    </form>
  );
}
