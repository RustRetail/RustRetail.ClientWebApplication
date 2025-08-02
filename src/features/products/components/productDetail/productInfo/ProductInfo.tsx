import ProductDetail from "./ProductDetail";
import type { Props } from "./ProductImages";
import ProductImages from "./ProductImages";

const ProductImagesUrl: Props = {
  mainImageUrl: "/images/products/product-1.jpg",
  imageUrls: [
    "/images/products/product-1.jpg",
    "/images/products/product-2.jpg",
    "/images/products/product-3.jpg",
    "/images/products/product-4.jpg",
    "/images/products/product-5.jpg",
  ],
};

const ProductInfo = () => {
  return (
    <section className="container mx-auto">
      <div className="flex flex-col lg:flex-row gap-6 py-6">
        {/* Product images */}
        <ProductImages
          mainImageUrl={ProductImagesUrl.mainImageUrl}
          imageUrls={ProductImagesUrl.imageUrls}
        />
        {/* Product info */}
        <ProductDetail
          name={"Product 1"}
          description={
            "This is a premium quality t-shirt perfect for casual wear. Made with high-quality fabric to ensure comfort and durability."
          }
          price={100}
          code={"PD1"}
          availability={true}
          brand={"B1"}
        />
      </div>
    </section>
  );
};

export default ProductInfo;
