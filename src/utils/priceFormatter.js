const priceFormatter = (price) => {
  const newFormat = Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

  return newFormat;
};

export default priceFormatter;
