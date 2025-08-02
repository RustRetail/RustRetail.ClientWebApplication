import { useState } from "react";
import Button from "../../../../../components/utils/Button";
import { formatPrice } from "../../../../../utils/priceUtil";

type Props = {
  name: string;
  description: string;
  brand: string;
  price: number;
  code: string;
  availability: boolean;
};
const ProductDetail = (data: Props) => {
  const [amount, setAmount] = useState(1);
  const onIncreaseClick = () => {
    if (amount < 99) {
      setAmount(amount + 1);
    }
  };
  const onDecreaseClick = () => {
    if (amount > 1) {
      setAmount(amount - 1);
    }
  };

  return (
    <div className="w-full lg:w-1/2 flex flex-col justify-between">
      <div className="pb-8">
        <div className="mb-4 border-b border-gray-300">
          <h1 className="text-3xl mb-2">{data.name}</h1>
          {/* Rating */}
          <div className="flex item-center mb-2">
            <span>★★★★★</span>
            <span className="ml-2">0 Reviews</span>
            <a
              href="#"
              className="ml-2 text-palette-1 font-semibold hover:text-palette-2 transition duration-200"
            >
              Write a review
            </a>
          </div>
          <div className="pb-2">
            <p className="mb-2">
              Brand:{" "}
              <strong>
                <a
                  className="text-palette-1 hover:text-palette-2 transition duration-200"
                  href="#"
                >
                  {data.brand}
                </a>
              </strong>
            </p>
            <p className="mb-2">
              Product code:{" "}
              <strong>
                <a
                  className="text-palette-1 hover:text-palette-2 transition duration-200"
                  href="#"
                >
                  {data.code}
                </a>
              </strong>
            </p>
            <p className="mb-2">
              Availability:{" "}
              {data.availability ? (
                <strong className="text-palette-1">In Stock</strong>
              ) : (
                <strong className="text-red-500">Out of Stock</strong>
              )}
            </p>
          </div>
        </div>
        <div className="mb-4 pb-4 border-b border-gray-300">
          <div className="text-2xl font-semibold mb-2">
            ${formatPrice(data.price)}
          </div>
          {/* Amount Selection */}
          <div className="flex item-center mb-4">
            <Button
              variant="primary"
              label="-"
              onClick={onDecreaseClick}
              type="button"
              customClass={"h-11 w-11"}
            />
            <input
              className="w-16 py-2 text-center focus:outline-0 font-semibold"
              type="number"
              value={amount}
              readOnly
            />
            <Button
              variant="primary"
              label="+"
              onClick={onIncreaseClick}
              type="button"
              customClass={"h-11 w-11"}
            />
          </div>
          {/* Add to Cart */}
          <Button variant="primary" label="Add to Cart" />
        </div>
        <div className="mb-4 pb-4">
          {/* Product Description */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Product Description</h3>
            <p>{data.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
