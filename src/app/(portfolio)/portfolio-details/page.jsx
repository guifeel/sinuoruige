import Wrapper from "@/layout/wrapper";
import { galleryData } from "@/data";
import PortfolioDetailsMain from "@/components/portfolio-details";

export const metadata = {
  title: "案例展示页 - 消防与电力工程服务",
};

const PortfolioDetailsPage = async () => {
  const galleryItem = galleryData[0];
  return (
    <Wrapper>
      <PortfolioDetailsMain portfolioItem={galleryItem} />
    </Wrapper>
  );
};

export default PortfolioDetailsPage;
