import Layout from "@/app/layout";
import Container from "@/widgets/container";
import ProductSales from "./ui/sales/ProductSales";
import ProductStatsReviews from "./ui/reviews/ProductStatsReviews";
import ProductCrumbs from "./ui/crumbs/ProductCrumbs";
import ProductReviewsList from "./ui/reviews/ProductReviewsList";
import ProductInfo from "./ui/info/ProductInfo";
import ProductPurchases from "./ui/purchases/ProductPurchases";
import { useParams } from "react-router";
import product1 from "@images/product1.png";
import product2 from "@images/product2.png";
import product3 from "@images/product3.png";
import product4 from "@images/product4.png";

const Product = () => {
  const { productId } = useParams();

  const salesCards = [
    {
      id: 1,
      price: "50,50",
      priceSales: "44,50",
      title: "Г/Ц Блинчики с мясом вес, Россия",
      img: product1,
      link: "product1",
      rating: 2,
      favorites: false,
    },
    {
      id: 2,
      img: product2,
      link: "product2",
      price: "50,50",
      priceSales: "44,50",
      title: "Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное...",
      rating: 3,
      favorites: false,
    },
    {
      id: 3,
      price: "50,50",
      priceSales: "44,50",
      title: "Колбаса сырокопченая МЯСНАЯ ИСТОРИЯ Сальчичон и Тоскан...",
      img: product3,
      link: "product3",
      rating: 5,
      favorites: false,
    },
    {
      id: 4,
      price: "50,50",
      priceSales: "44,50",
      title: "Сосиски вареные МЯСНАЯ ИСТОРИЯ Молочные и С сыро...",
      img: product4,
      link: "product4",
      rating: 4,
      favorites: false,
    },
  ];

  // 2. Ищем товар в нашей "базе", совпадающий с параметрами
  const product = salesCards.find((p: any) => p.link === productId);
  return (
    <>
      <Layout title="Товар">
        <div className="pt-[24px] pb-[80px]">
          <Container>
            <div className="mb-[24px]">
              <ProductCrumbs />
            </div>
            {product ? product.link : "not found"}
            <ProductInfo />
            <ProductPurchases />
            <div className="reviews mb-[120px]">
              <header className="flex justify-between items-center mb-[40px] pr-[7px]">
                <h2 className="text-[36px] font-bold">Отзывы</h2>
              </header>
              <div className="flex">
                <ProductStatsReviews />
                <ProductReviewsList />
              </div>
            </div>
            <ProductSales />
          </Container>
        </div>
      </Layout>
    </>
  );
};

export default Product;
