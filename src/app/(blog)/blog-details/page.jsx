import Wrapper from "@/layout/wrapper";
import { blogData } from "@/data";
import BlogDetailsMain from "@/components/blog-details";

export const metadata = {
  title: "新闻动态 - 北京斯诺瑞格科技有限公司",
};

const BlogDetailsPage = () => {
  const item = blogData[0];
  return (
    <Wrapper>
      <BlogDetailsMain blogItem={item} />
    </Wrapper>
  );
};

export default BlogDetailsPage;
