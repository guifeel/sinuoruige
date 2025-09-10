import Wrapper from "@/layout/wrapper";
import { products } from "@/data";
import ShopDetailsMain from "@/components/shop-details";

export const metadata = {
  title: "产品详情页 - 斯诺瑞格",
};

const ShopDetailsPage = async ({ params }) => {
  const { id } = await params;
  const product = products.find((p) => Number(p.id) === Number(id));
  return (
    <Wrapper>
      {product ? (
        <ShopDetailsMain product={product} />
      ) : (
        <h3 className="text-center mt-100">未找到对应的产品，ID: {id}</h3>
      )}
    </Wrapper>
  );
};

export default ShopDetailsPage;
