import { useState } from "react";

export type Props = {
  mainImageUrl: string;
  imageUrls: string[];
};

const ProductImages = ({ mainImageUrl, imageUrls }: Props) => {
  const [mainUrl, setMainUrl] = useState(mainImageUrl);
  const productImages = imageUrls.map((url, index) => (
    <div key={index}>
      <img
        src={url}
        alt={"Product image "}
        className="object-cover object-center w-full h-full rounded-lg cursor-pointer"
        onClick={() => setMainUrl(url)}
      />
    </div>
  ));

  return (
    <div className="w-full lg:w-1/2">
      <div className="grid gap-4">
        {/* Main image */}
        <div>
          <img
            src={mainUrl}
            alt="Main product image"
            className="h-96 w-full max-w-full rounded-lg object-cover object-center"
          />
        </div>
        {/* Images */}
        <div className="grid grid-cols-5 gap-4">{productImages}</div>
      </div>
    </div>
  );
};

export default ProductImages;
