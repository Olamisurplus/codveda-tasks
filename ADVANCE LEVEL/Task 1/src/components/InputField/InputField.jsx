import { forwardRef } from "react";

import InputBase from "../../lib/InputBase.jsx";
import "./InputField.css";

/**
 * Labelled text input for storefront forms — search, account, address and
 * checkout fields. Hints and errors are attached with aria-describedby, and
 * invalid fields set aria-invalid. Pass `revealable` for password fields.
 */
const InputField = forwardRef(function InputField(props, ref) {
  return <InputBase ref={ref} {...props} />;
});

export default InputField;
