import Link from "next/link";
import Wrapper from "@/layout/wrapper";
import FooterTwo from "@/layout/footers/footer-2";
import Breadcrumb from "@/components/breadcrumb/breadcrumb";
import HeaderThree from "@/layout/headers/header-3";

export const metadata = {
  title: "抱歉！页面未找到",
};

const NotFound = () => {
  return (
    <Wrapper>
      <div className="page-wrapper">

        {/* header area start */}
        <HeaderThree />
        {/* header area end */}

        {/* breadcrumb area start */}
        <Breadcrumb title={"页面未找到"} subtitle={"404 错误"} />
        {/* breadcrumb area end */}

        {/* error area start*/}
        <section className="error-page text-center py-120 rpy-100">
          <div className="container">
            <div className="error-content">
              <img src="/assets/images/404.png" alt="404 错误" />
              <h2>哎呀！页面未找到。</h2>
              <p>
                抱歉，您访问的页面不存在或者已被删除。请检查链接是否正确，或者返回首页继续浏览。
              </p>
              <Link href="/" className="theme-btn mt-30">
                返回首页
              </Link>
            </div>
          </div>
        </section>
        {/* error area end*/}
        <FooterTwo />
      </div>
    </Wrapper>
  );
};

export default NotFound;
