import { forwardRef } from "react";

import ButtonBase from "../../lib/ButtonBase.jsx";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner.jsx";
import "./FormButton.css";

/**
 * Submit button for forms. Defaults to type="submit" so pressing Enter in a
 * field submits the form, and shows a spinner with aria-busy while saving.
 */
const FormButton = forwardRef(function FormButton(
  { children, type = "submit", loading = false, loadingLabel = "Saving", ...rest },
  ref
) {
  return (
    <ButtonBase
      ref={ref}
      type={type}
      loading={loading}
      spinner={<LoadingSpinner size="sm" tone="inherit" label={null} />}
      {...rest}
    >
      {loading ? loadingLabel : children}
    </ButtonBase>
  );
});

export default FormButton;
