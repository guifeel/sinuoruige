import Wrapper from "@/layout/wrapper";
import { services } from "@/data";
import ServiceDetailsMain from "@/components/service-details";

export const metadata = {
  title: "服务项目 - 消防与电力工程服务",
};

const ServicesDetailsPage = () => {
  const service = services[0];
  return (
    <Wrapper>
      <ServiceDetailsMain serviceItem={service} />
    </Wrapper>
  );
};

export default ServicesDetailsPage;
