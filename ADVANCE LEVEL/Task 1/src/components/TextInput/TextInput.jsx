import { forwardRef } from "react";

import InputBase from "../../lib/InputBase.jsx";

/** Single-line text field with label, hint, error and optional leading icon. */
const TextInput = forwardRef(function TextInput(props, ref) {
  return <InputBase ref={ref} type="text" {...props} />;
});

export default TextInput;
