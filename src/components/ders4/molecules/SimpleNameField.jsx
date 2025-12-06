import TextInputHook from '../atoms/TextInputHook';
import TextHook from '../atoms/TextInputHook';

export default function SimpleNameField({ values, errors, handleChange }) {
    return (
        <TextInputHook
        label="label"
        name="name"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
        />
    );
}   