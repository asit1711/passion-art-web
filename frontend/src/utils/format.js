const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

export const formatPrice = (value) => currencyFormatter.format(Number(value || 0));

export const resolveImageUrl = (value) => {
  if (!value) {
    return "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80";
  }

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  const backendOrigin = import.meta.env.VITE_BACKEND_ORIGIN || "http://localhost:5000";
  return `${backendOrigin}${value}`;
};
