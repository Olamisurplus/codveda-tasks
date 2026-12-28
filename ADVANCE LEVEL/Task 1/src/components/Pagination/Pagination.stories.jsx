import { useState } from "react";

import Pagination from "./Pagination.jsx";

export default {
  title: "Components/Navigation/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Catalogue pagination inside a `<nav aria-label=\"Pagination\">`. The active page uses `aria-current=\"page\"` (not colour alone), every control is a real button, and Previous / Next are disabled at the ends instead of disappearing so the row never shifts.\n\nBelow 560px the Previous / Next words are hidden visually but stay in the accessible name.",
      },
    },
  },
  args: { page: 3, pageCount: 12, siblingCount: 1, showFirstLast: false },
  argTypes: {
    page: { control: { type: "number", min: 1 } },
    pageCount: { control: { type: "number", min: 1 } },
    siblingCount: { control: { type: "number", min: 0, max: 3 } },
    showFirstLast: { control: "boolean" },
    onChange: { action: "page changed" },
  },
};

const Controlled = (args) => {
  const [page, setPage] = useState(args.page);
  return <Pagination {...args} page={page} onChange={setPage} />;
};

export const Default = { render: Controlled };

export const WithFirstLast = { args: { page: 7, pageCount: 24, showFirstLast: true }, render: Controlled };

export const FewPages = { args: { page: 2, pageCount: 4 }, render: Controlled };

export const FirstPage = { args: { page: 1, pageCount: 12 }, render: Controlled };

export const LastPage = { args: { page: 12, pageCount: 12 }, render: Controlled };

export const SiblingCounts = {
  render: () => {
    const [a, setA] = useState(10);
    const [b, setB] = useState(10);
    return (
      <div style={{ display: "grid", gap: 18 }}>
        <Pagination page={a} pageCount={30} siblingCount={0} onChange={setA} label="Pagination, no siblings" />
        <Pagination page={b} pageCount={30} siblingCount={2} onChange={setB} label="Pagination, two siblings" />
      </div>
    );
  },
};
