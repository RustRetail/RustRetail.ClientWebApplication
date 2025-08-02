import { type ProductCardProps } from "../features/products/components/productDisplay/ProductCard";
import PromotionProducts from "../features/products/components/productDisplay/PromotionProducts";

const popularProducts: ProductCardProps[] = [
  {
    imgUrl: "/images/products/product-1.jpg",
    name: "Golden Retriever",
    category: "Dog",
    price: 149.99,
  },
  {
    imgUrl: "/images/products/product-2.jpg",
    name: "Corgi",
    category: "Dog",
    price: 199.49,
  },
  {
    imgUrl: "/images/products/product-3.jpg",
    name: "Dachshund",
    category: "Dog",
    price: 120.0,
  },
  {
    imgUrl: "/images/products/product-4.jpg",
    name: "Beagle",
    category: "Dog",
    price: 189.29,
  },
];

const Home = () => {
  return (
    <div>
      <PromotionProducts title="Popular Products" products={popularProducts} />
      <PromotionProducts title="Latest Products" products={popularProducts} />
    </div>
  );
};

export default Home;
