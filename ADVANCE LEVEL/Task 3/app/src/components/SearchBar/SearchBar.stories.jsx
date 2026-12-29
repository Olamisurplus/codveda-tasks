import SearchBar from "./SearchBar.jsx";
import { SEARCH_SUGGESTIONS } from "../../data/products.js";

export default {
  title: "Components/Navigation/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Product search with a real `<form role=\"search\">`, so Enter submits without custom key handling. Suggestions are exposed as a labelled list of buttons — simpler than an ARIA combobox, and every option is reachable with Tab.\n\nThe clear button only appears when there is a value, and the submit button is icon-only with a visually hidden label.",
      },
    },
  },
  args: {
    value: "",
    placeholder: "Search phones, laptops, audio…",
    size: "md",
    loading: false,
    disabled: false,
    suggestions: [],
  },
  argTypes: {
    value: { control: "text" },
    onChange: { action: "changed" },
    onSubmit: { action: "submitted" },
    onSuggestionSelect: { action: "suggestion selected" },
    suggestions: { control: "object" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
    label: { control: "text", description: "Accessible name; hidden visually by default." },
  },
};

export const Default = {};

export const WithSuggestions = {
  args: { suggestions: SEARCH_SUGGESTIONS },
  parameters: {
    docs: {
      description: {
        story: "Focus the field to reveal suggestions. Choosing one fills the input and reports the term.",
      },
    },
  },
};

export const WithValue = {
  args: { value: "pulse studio anc" },
  parameters: { docs: { description: { story: "A value reveals the clear button, which empties the field without submitting." } } },
};

export const Sizes = {
  render: (args) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 460 }}>
      <SearchBar {...args} size="sm" placeholder="Small — inside a header" />
      <SearchBar {...args} size="md" placeholder="Medium — default" />
      <SearchBar {...args} size="lg" placeholder="Large — dedicated search page" />
    </div>
  ),
};

export const Loading = {
  args: { value: "nova x9", loading: true },
  parameters: { docs: { description: { story: "`loading` disables the submit button and swaps its icon for a spinner, so a slow search cannot be fired twice." } } },
};

export const Disabled = {
  args: { disabled: true, placeholder: "Search is unavailable right now" },
};
