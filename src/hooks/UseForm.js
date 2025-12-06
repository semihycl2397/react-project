import { useState } from "react";

export default function useForm(initialValues, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;

    setValues({
        ...values,
        [name]: type === "checkbox" ? checked : value,
    });
    };

    const validate = () => {
        let tempErrors = {};

        if (!values.name) {
            tempErrors.name = "Name is required.";
        }
        if (!values.email) {
            tempErrors.email = "Email is required.";
        }
        if (!values.agree) { 
            tempErrors.agree = "You must accept the agreement.";
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validate()) return;

        setIsSubmitting(true);
        await onSubmit(values);
        setIsSubmitting(false);
    };

    return {
        values,
        errors,
        isSubmitting, 
        handleChange,
        handleSubmit,
    };
}   