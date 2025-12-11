import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";

import NameField from "../molecules/NameField";
import GenderRadioField from "../molecules/GenderRadioField";
import AgreementCheckboxField from "../molecules/AgreementCheckboxField";
import CitySelectField from "../molecules/CitySelectField";

const validationSchema = Yup.object({
  name: Yup.string().required("İsim zorunludur."),
  gender: Yup.string().required("Cinsiyet seçilmelidir."),
  city: Yup.string().required("Şehir seçmelisiniz."),
  agree: Yup.boolean().oneOf([true], "Sözleşmeyi kabul etmelisiniz."),
});

export default function ExampleForm() {
  return (
    <Formik
      initialValues={{
        name: "",
        gender: "",
        city: "",
        agree: false,
      }}
      validationSchema={validationSchema}
      onSubmit={async (values, { resetForm, setSubmitting }) => {
        console.log("Gönderilen:", values);

        // API loading simülasyonu
        await new Promise((res) => setTimeout(res, 5000));

        // Form reset
        resetForm();
        setSubmitting(false);
      }}
    >
      {({ isSubmitting }) => (
        <Form className="flex flex-col gap-4 p-4 border rounded max-w-sm">
          <NameField />
          <GenderRadioField />
          <CitySelectField />
          <AgreementCheckboxField />

          <button
            type="submit"
            disabled={isSubmitting}
            className={`p-2 text-white rounded ${
              isSubmitting ? "bg-gray-400" : "bg-blue-600"
            }`}
          >
            {isSubmitting ? "Gönderiliyor..." : "Gönder"}
          </button>
        </Form>
      )}
    </Formik>
  );
}
