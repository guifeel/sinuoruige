import FooterTwo from "@/layout/footers/footer-2";
import HeaderThree from "@/layout/headers/header-3";
import Breadcrumb from "../../breadcrumb/breadcrumb";
import BackToTopCom from "../../common/back-to-top-com";
import BlogArea from "./blog-area";

export default function BlogMain() {
  return (
    <div className='page-wrapper'>
      <HeaderThree />
      <Breadcrumb title={'新闻动态'} subtitle={'新闻动态'} />
      <BlogArea />
      <FooterTwo />
      <BackToTopCom />
    </div>
  )
}
