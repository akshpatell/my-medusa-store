import { defineWidgetConfig } from "@medusajs/admin-sdk";
import ProductOptionImagesWidget from "../product-option-images/product-option-images";
import { AdminProduct, DetailWidgetProps } from "@medusajs/framework/types";

export const ProductOptionImage = ({
  data: product,
}: DetailWidgetProps<AdminProduct>) => {
  return <ProductOptionImagesWidget data={product} />
}

// The widget's configurations
export const config = defineWidgetConfig({
  zone: "product.details.after",
});

export default ProductOptionImage;
