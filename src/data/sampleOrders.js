import { picturedColor, products } from "./products";

const line = (id, size, quantity = 1) => {
  const product = products.find((item) => item.id === id);
  return {
    id,
    name: product.name,
    price: product.price,
    image: product.image,
    color: picturedColor(product),
    size,
    quantity,
  };
};

const order = (id, date, status, items) => ({
  id,
  date,
  status,
  items,
  total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  sample: true,
});

// Shown until the first real order is placed. Delete once there is a back end.
export const sampleOrders = [
  order("73905828", "24 March 2026", "Pending", [line(105, "M"), line(101, "M")]),
  order("73905829", "20 March 2026", "Shipped", [line(3, "L", 2)]),
  order("73905830", "14 March 2026", "Delivered", [line(117, "S")]),
];
