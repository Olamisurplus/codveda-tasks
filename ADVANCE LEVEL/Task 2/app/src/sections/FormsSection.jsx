import { memo } from "react";

import Alert from "../components/Alert/Alert.jsx";
import Checkbox from "../components/Checkbox/Checkbox.jsx";
import FormButton from "../components/FormButton/FormButton.jsx";
import InputField from "../components/InputField/InputField.jsx";
import SelectField from "../components/SelectField/SelectField.jsx";
import { Package } from "../lib/icons.jsx";
import { SectionHeading, Panel } from "./SectionKit.jsx";

function FormsSection({ form, setForm, errors, setErrors, saving, saved, submitForm }) {
  return (
    <>
    <SectionHeading
      id="forms"
      eyebrow="Forms"
      title="Account, delivery & payment fields"
      description="Every field has a real label, hints and errors are wired through aria-describedby, and invalid inputs announce themselves."
    />

    <div className="demo-grid demo-grid--form">
      <Panel title="Delivery details" note="Submit empty to see validation; submit filled to see the success path.">
        <form className="demo-form" onSubmit={submitForm} noValidate>
          <InputField
            label="Email address"
            type="email"
            placeholder="you@example.com"
            hint="For the order receipt and delivery updates."
            value={form.email}
            onChange={(event) => {
              setForm({ ...form, email: event.target.value });
              setErrors({ ...errors, email: undefined });
            }}
            error={errors.email}
            required
            autoComplete="email"
          />

          <InputField
            label="Full name"
            placeholder="Adeola Balogun"
            value={form.name}
            onChange={(event) => {
              setForm({ ...form, name: event.target.value });
              setErrors({ ...errors, name: undefined });
            }}
            error={errors.name}
            required
            autoComplete="name"
          />

          <InputField
            label="Street address"
            placeholder="14 Admiralty Way, Lekki Phase 1"
            value={form.address}
            onChange={(event) => {
              setForm({ ...form, address: event.target.value });
              setErrors({ ...errors, address: undefined });
            }}
            error={errors.address}
            required
            autoComplete="street-address"
          />

          <div className="demo-form__row">
            <SelectField
              label="Delivery speed"
              value={form.delivery}
              onChange={(event) => setForm({ ...form, delivery: event.target.value })}
              options={[
                { value: "standard", label: "Standard — 3–5 days (free over $500)" },
                { value: "express", label: "Express — next day ($19)" },
                { value: "pickup", label: "Collect in store" },
              ]}
              hint="Express orders placed before 4pm ship the same day."
            />
            <InputField
              label="City"
              placeholder="Lagos"
              value={form.city}
              onChange={(event) => setForm({ ...form, city: event.target.value })}
              autoComplete="address-level2"
              optional
            />
          </div>

          <fieldset className="demo-fieldset">
            <legend className="demo-legend">Preferences</legend>
            <Checkbox
              label="Email me order updates"
              description="Delivery windows, delays and receipts."
              checked={form.updates}
              onChange={(event) => setForm({ ...form, updates: event.target.checked })}
            />
            <Checkbox
              label="Save these details for next time"
              checked={form.terms}
              onChange={(event) => setForm({ ...form, terms: event.target.checked })}
            />
            <Checkbox label="Gift wrap (+$8)" description="Unavailable for pre-orders." disabled />
          </fieldset>

          <div className="demo-form__actions">
            <FormButton loading={saving} loadingLabel="Saving details">
              Save delivery details
            </FormButton>
            <FormButton type="button" variant="ghost" onClick={() => setForm({ email: "", name: "", address: "", city: "", delivery: "express", updates: true, terms: false })}>
              Clear
            </FormButton>
          </div>

          {saved ? (
            <Alert variant="success" title="Delivery details saved" dismissible>
              These will be used for your next surplus Gd order.
            </Alert>
          ) : null}
        </form>
      </Panel>

      <div className="demo-stack">
        <Panel title="Field states">
          <div className="demo-stack demo-stack--tight">
            <InputField label="Small field" size="sm" placeholder="size=sm" />
            <InputField label="With leading icon" placeholder="Search orders" leadingIcon={<Package size={16} />} />
            <InputField label="Error" value="not-an-email" readOnly error="Enter a valid email address." />
            <InputField label="Success hint" value="ada@surplusgd.com" readOnly hint="Verified — order updates are on." />
            <InputField label="Password" type="password" revealable defaultValue="gadget2026" hint="Use the eye button to check it." />
            <InputField label="Disabled" value="Locked by your account" disabled />
          </div>
        </Panel>

        <Panel title="Select fields">
          <div className="demo-stack demo-stack--tight">
            <SelectField
              label="Storage"
              placeholder="Choose storage"
              options={[
                { value: "256", label: "256GB" },
                { value: "512", label: "512GB" },
                { value: "1024", label: "1TB — +$200" },
              ]}
            />
            <SelectField label="Error state" placeholder="Choose a colour" error="Pick a colour to continue." />
            <SelectField
              label="Out of stock option"
              defaultValue="black"
              options={[
                { value: "black", label: "Midnight Black" },
                { value: "silver", label: "Silver — sold out", disabled: true },
              ]}
            />
          </div>
        </Panel>

        <Panel title="Checkboxes">
          <div className="demo-stack demo-stack--tight">
            <Checkbox label="In stock only" defaultChecked />
            <Checkbox label="On sale" />
            <Checkbox label="Some brands selected" indeterminate />
            <Checkbox label="Include pre-orders" description="Ships in 2–3 weeks." />
            <Checkbox label="Discontinued items" disabled />
          </div>
        </Panel>
      </div>
    </div>
    </>
  );
}

export default memo(FormsSection);
