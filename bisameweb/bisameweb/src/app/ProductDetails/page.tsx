import ProductDetail from '@/app/components/ProductDetails/ProductDetail';
import ProductInformation from '@/app/components/ProductDetails/ProductInformation';
import RelatedProducts from '@/app/components/ProductDetails/RelatedProducts/RelatedProducts';

const ProductPage = () => {
  return (
    <>
      <ProductDetail />
      <ProductInformation />
      <RelatedProducts />
    </>
  );
};

export default ProductPage;
