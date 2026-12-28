import { forwardRef } from "react";

import InputBase from "../../lib/InputBase.jsx";

/**
 * Email field. Uses type="email" so mobile keyboards show "@" and the browser
 * can validate the value without any custom JavaScript.
 */
const EmailInput = forwardRef(function EmailInput(props, ref) {
  return (
    <InputBase
      ref={ref}
      type="email"
      inputMode="email"
      autoComplete="email"
      spellCheck={false}
      {...props}
    />
  );
});

export default EmailInput;
