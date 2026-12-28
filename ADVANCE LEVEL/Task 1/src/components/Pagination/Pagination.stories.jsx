import { useState } from "react";

import Pagination from "./Pagination.jsx";

export default {
  title: "Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Page navigation inside a `<nav>` landmark. The current page is marked with `aria-current=\"page\"` (not colour alone), every control is a real button, and the Previous / Next buttons disable at the ends instead of disappearing.\n\nOn narrow viewports the Previous / Next words are hidden visually but stay available to screen readers.",
      },
    },
  },
  args: { page: 3, pageCount: 12, siblingCount: 1, showFirstLast: false },
  argTypes: {
    page: { control: { type: "number", min: 1 } },
    pageCount: { control: { type: "number", min: 1 } },
    siblingCount: { control: { type: "number", min: 0, max: 3 }, description: "How many pages to show either side of the current one." },
    showFirstLast: { control: "boolean" },
    onChange: { action: "page changed" },
  },
};

export const Default = {
  render: (args) => {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} page={page} onChange={setPage} />;
  },
};

export const WithFirstLast = {
  args: { page: 6, pageCount: 24, showFirstLast: true },
  render: (args) => {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} page={page} onChange={setPage} />;
  },
};

export const FewPages = {
  args: { page: 2, pageCount: 4 },
  render: (args) => {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} page={page} onChange={setPage} />;
  },
  parameters: { docs: { description: { story: "With five or fewer pages there is no ellipsis — every page is shown." } } },
};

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

export const FirstPage = {
  args: { page: 1, pageCount: 12 },
  render: (args) => {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} page={page} onChange={setPage} />;
  },
  parameters: { docs: { description: { story: "On page 1 the Previous control is disabled, not hidden — the layout does not shift." } } },
};

export const LastPage = {
  args: { page: 12, pageCount: 12 },
  render: (args) => {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} page={page} onChange={setPage} />;
  },
};

export const Interactive = {
  args: { page: 1, pageCount: 8 },
  render: (args) => {
    const [page, setPage] = useState(1);
    return (
      <div style={{ display: "grid", gap: 12, fontFamily: "Inter, sans-serif" }}>
        <Pagination {...args} page={page} onChange={setPage} />
        <p style={{ margin: 0, fontSize: 13, color: "var(--dn-muted-strong)" }}>Now showing page {page} of {args.pageCount}</p>
      </div>
    );
  },
  parameters: { docs: { description: { story: "Each control is keyboard reachable; the disabled ends are skipped by Tab." } } },
};
