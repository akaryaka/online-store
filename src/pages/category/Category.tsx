import Container from "@/widgets/container";
import Title from "@/shared/ui/title";
import Layout from "@app/layout";
import CategoryCrumbs from "./ui/crumbs/CategoryCrumbs";
import CategoryTags from "./ui/tags/CategoryTags";
import CategorySidebar from "./ui/sidebar/CategorySidebar";
import CategoryCardList from "./ui/cardList/CategoryCardList";
import { useParams } from "react-router";
import { catalogList } from "@/entities/categories/catalogList";

const Category = () => {
  const { categoryId } = useParams();
  const categotyItem = catalogList.find((c: any) => c.link === categoryId);

  return (
    <>
      <Layout title="Каталог | Молоко, сыр, яйцо">
        {categotyItem ? (
          <span>
            {categotyItem.id}, {categotyItem.title}
          </span>
        ) : (
          "not found"
        )}
        <div className="pt-[24px] pb-[80px]">
          <div className="mb-[27px]">
            <Container>
              <CategoryCrumbs />
            </Container>
          </div>
          <div>
            <Container>
              <Title size="l" className="mb-[60px]">
                Молоко, сыр, яйцо
              </Title>
              <CategoryTags />
              <div className="flex gap-[40px] justify-between">
                <CategorySidebar />
                <CategoryCardList />
              </div>
            </Container>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Category;
