import "../src/styles/tokens.css";
import "./storybook.css";

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "app",
      values: [
        { name: "app", value: "#F7F8FC" },
        { name: "white", value: "#FFFFFF" },
        { name: "navy", value: "#101B35" },
      ],
    },
    docs: {
      toc: true,
    },
    options: {
      storySort: {
        order: ["Introduction", "Design tokens", "Components"],
      },
    },
  },
  tags: ["autodocs"],
};

export default preview;
