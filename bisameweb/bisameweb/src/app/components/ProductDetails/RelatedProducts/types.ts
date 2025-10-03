export interface ProductImage {
  image_link: string;
}

export interface Product {
  _id: {
    $oid: string; 
  };
  pageid: string;
  title: string;
  category: string;
  subcategory: string;
  description: string;
  price: string;
  promoted: string;
  location: string;
  image: ProductImage[];
  pageview?: number;
  info: {
    name: string;
    date: string;
  };
}

export interface RelatedProductsProps {
  selectedProduct?: Product;
}
