import CheckoutMain from "@/components/checkout";
import Wrapper from "@/layout/wrapper";

export const metadata = {
  title: "结算 - 消防与电力工程服务",
};

const CheckoutPage = () => {
  return (
    <Wrapper>
      <CheckoutMain />
    </Wrapper>
  );
};

export default CheckoutPage;
