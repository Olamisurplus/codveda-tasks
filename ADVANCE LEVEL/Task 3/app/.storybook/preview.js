import "../src/styles/tokens.css";
import "./storybook.css";

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    controls: {
      expanded: true,
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    backgrounds: {
      default: "storefront",
      values: [
        { name: "storefront", value: "#F8FAFC" },
        { name: "white", value: "#FFFFFF" },
        { name: "navy", value: "#172554" },
      ],
    },
    docs: { toc: true },
    options: {
      storySort: {
        order: ["Introduction", "Design tokens", "Components", ["Navigation", "Product", "Shopping", "Forms & feedback"]],
      },
    },
  },
  tags: ["autodocs"],
};

export default preview;
