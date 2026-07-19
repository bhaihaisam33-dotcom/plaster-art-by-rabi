const formatPKR = (value) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);

const PriceTag = ({ price, discountPrice, size = "text-lg" }) => {
  const hasDiscount = discountPrice > 0 && discountPrice < price;
  return (
    <div className={`flex items-center gap-2 ${size}`}>
      <span className="font-display font-semibold text-mold">
        {formatPKR(hasDiscount ? discountPrice : price)}
      </span>
      {hasDiscount && (
        <span className="font-mono text-xs text-clay-muted line-through">
          {formatPKR(price)}
        </span>
      )}
    </div>
  );
};

export { formatPKR };
export default PriceTag;
