import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const Rating = ({ value = 0, count, size = "text-sm" }) => {
  const stars = [1, 2, 3, 4, 5].map((i) => {
    if (value >= i) return <FaStar key={i} />;
    if (value >= i - 0.5) return <FaStarHalfAlt key={i} />;
    return <FaRegStar key={i} />;
  });

  return (
    <div className={`flex items-center gap-1.5 ${size}`}>
      <span className="flex items-center gap-0.5 text-bronze">{stars}</span>
      {typeof count !== "undefined" && (
        <span className="font-mono text-[11px] text-clay-muted">({count})</span>
      )}
    </div>
  );
};

export default Rating;
