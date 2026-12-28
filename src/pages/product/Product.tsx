import Layout from "@/app/layout";
import Container from "@/widgets/container";
import ProductSales from "./ui/sales/ProductSales";
import ProductStatsReviews from "./ui/reviews/ProductStatsReviews";
import ProductCrumbs from "./ui/crumbs/ProductCrumbs";
import ProductReviewsList from "./ui/reviews/ProductReviewsList";
import ProductInfo from "./ui/info/ProductInfo";
import ProductPurchases from "./ui/purchases/ProductPurchases";
import { useParams } from "react-router";
import { salesCards } from "@/entities/salesCards/list";
import MyGallery from "@/widgets/gallery/Gallery";

const Product = () => {
  const { productId } = useParams();

  // 2. Ищем товар в нашей "базе", совпадающий с параметрами
  const product = salesCards.find((p: any) => p.link === productId);
  return (
    <>
      <Layout title={`Товар | ${product?.title}`}>
        <div className="pt-[24px] pb-[80px]">
          <Container>
            <div className="mb-[24px]">
              <ProductCrumbs
                categoryText={product?.category}
                categoryLink={product?.categoryLink}
                linkText={product?.title}
              />
            </div>
            <ProductInfo
              title={product?.title}
              img={product?.img}
              articul={product?.articul}
              price={product?.price}
              priceSales={product?.priceSales}
              brand={product?.brand}
              country={product?.country}
              weight={product?.weight}
            />
            <ProductPurchases />
            <div id="reviews" className="reviews mb-[120px]">
              <header className="flex justify-between items-center mb-[40px] pr-[7px]">
                <h2 className="text-[36px] font-bold">Отзывы</h2>
              </header>
              <div className="flex">
                <ProductStatsReviews />
                <ProductReviewsList />
              </div>
            </div>
            <ProductSales />
            <div className="h-[100vh]">
              <MyGallery />
            </div>
          </Container>
        </div>
      </Layout>
    </>
  );
};

export default Product;
