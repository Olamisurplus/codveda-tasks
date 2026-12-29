import DesignTokens from "./DesignTokens.jsx";

export default {
  title: "Design tokens",
  component: DesignTokens,
  parameters: {
    layout: "padded",
    controls: { disable: true },
    docs: { canvas: { sourceState: "none" } },
  },
};

export const Tokens = {
  render: () => <DesignTokens />,
};
