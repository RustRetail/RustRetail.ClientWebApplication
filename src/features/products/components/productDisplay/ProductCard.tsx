import Button from "../../../../components/utils/Button";
import { formatPrice } from "../../../../utils/priceUtil";

export type ProductCardProps = {
  imgUrl: string | null;
  name: string;
  category: string | null;
  price: number;
};

const ProductCard = ({
  imgUrl,
  name: name,
  category: category,
  price,
}: ProductCardProps) => {
  return (
    <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-8">
      <div className="bg-palette-3 rounded-lg shadow-lg p-3 flex flex-col">
        <div className="w-full h-48 mb-4">
          <img
            src={imgUrl ?? "src/assets/images/products/product-1.jpg"}
            className="w-full h-full object-cover mb-4 rounded-lg"
            alt={name}
          />
        </div>
        <a href="#" className="text-lg font-semibold">
          {name}
        </a>
        <p className="my-1">{category}</p>
        <span className="text-lg font-semibold mb-1">
          ${formatPrice(price)}
        </span>
        <Button type="button" label="Add to Cart" />
      </div>
    </div>
  );
};

export default ProductCard;
