import { newProducts } from "@/entities/newProducts/list";
import Card from "@/widgets/card/Card";
import Title from "@/shared/ui/title";
import LinkHome from "../link/LinkHome";
import { useState } from "react";

const HomeNewProducts = () => {
  const [clientCount, setClientCount] = useState(0);
  return (
    <>
      <div className="pt-[80px] max-[767px]:pt-[40px] ml-[auto] mr-[auto]">
        <header className="flex justify-between items-center mb-[60px] max-[1300px]:mb-[32px]">
          <Title size="m">Новинки</Title>
          <LinkHome title="Все новинки" path="/allnewproducts" />
        </header>
        <div className="grid gap-[40px] grid-cols-4 max-[1300px]:grid-cols-3 max-[991px]:grid-cols-2 max-[991px]:gap-[40px] max-[767px]:grid-cols-1">
          {newProducts.map((card) => {
            return (
              <Card
                type="product"
                clickEvent={() => {
                  setClientCount((c) => c + 1);
                }}
                clientCount={clientCount}
                price={card.price}
                img={card.img}
                favorites={card.favorites}
                rating={card.rating}
                key={card.id}
                title={card.title}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default HomeNewProducts;
