export const money = (amount) => `GH₵${Number(amount).toFixed(2)}`;

// Custom designs carry their picture inline; everything else is in /public.
export const imageUrl = (image) =>
  image.startsWith("data:") ? image : `/${image}`;
