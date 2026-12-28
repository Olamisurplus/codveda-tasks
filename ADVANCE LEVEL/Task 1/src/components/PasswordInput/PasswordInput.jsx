import { forwardRef } from "react";

import InputBase from "../../lib/InputBase.jsx";

/**
 * Password field with a reveal toggle. The toggle is a real button
 * (aria-pressed) so it is reachable and announced; the input keeps
 * autoComplete="current-password" for password managers.
 */
const PasswordInput = forwardRef(function PasswordInput(props, ref) {
  return (
    <InputBase
      ref={ref}
      type="password"
      autoComplete="current-password"
      revealable
      {...props}
    />
  );
});

export default PasswordInput;
