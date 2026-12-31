import { departments } from "./departments";
import { products } from "./products";

// The shelves on the home page: computing first, then every department.
export const shelves = [
  {
    id: "computing",
    name: "Computing",
    line: "Compiled, tested, mostly working.",
    shirts: products.slice(0, 8),
    shopLink: "/dashboard?department=computing",
  },
  ...departments.map((department) => ({
    id: department.id,
    name: department.name,
    line: department.line,
    shirts: products.filter((item) => item.department === department.id),
    shopLink: `/dashboard?department=${department.id}`,
  })),
];
