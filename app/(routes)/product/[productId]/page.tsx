import { notFound } from "next/navigation";

import ProductList from "@/components/product-list";
import Gallery from "@/components/gallery";
import Info from "@/components/info";
import { getProduct, getProducts } from "@/lib/content";
import Container from "@/components/ui/container";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts().map((product) => ({ productId: product.id }));
}

interface ProductPageProps {
  params: {
    productId: string;
  };
}

const ProductPage: React.FC<ProductPageProps> = ({ params }) => {
  const product = getProduct(params.productId);
  if (!product) {
    notFound();
  }

  const suggestedProducts = getProducts().filter(
    (item) => item.id !== product.id
  );

  return (
    <Container>
      <div className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8">
          <Gallery images={product.images} />
          <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
            <Info data={product} />
          </div>
        </div>
        <hr className="my-10" />
        <ProductList title="Other Donations" items={suggestedProducts} />
      </div>
    </Container>
  );
};

export default ProductPage;
