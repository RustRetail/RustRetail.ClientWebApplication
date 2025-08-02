import type { ProductCardProps } from "./ProductCard";
import ProductCard from "./ProductCard";

type Props = {
  title: string;
  products: ProductCardProps[];
};

const PromotionProducts = ({ title, products }: Props) => {
  const listProducts = products.map((product) => (
    <ProductCard
      imgUrl={product.imgUrl}
      name={product.name}
      category={product.category}
      price={product.price}
    />
  ));

  return (
    <section className="container mx-auto px-4">
      <h2 className="text-2xl font-bold mb-3 px-4 mt-2">{title}</h2>
      <div className="flex flex-wrap">{listProducts}</div>
    </section>
  );
};

export default PromotionProducts;
