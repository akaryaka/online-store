import Card from "@/widgets/card/Card";
import Title from "@/shared/ui/title";
import LinkHome from "../link/LinkHome";
import { salesCards } from "@/entities/salesCards/list";
import { useState } from "react";

const HomeSales = () => {
  const [clientCount, setClientCount] = useState(0);
  return (
    <>
      <div className="ml-[auto] mr-[auto]">
        <header className="flex justify-between items-center mb-[40px] pr-[7px] max-[1300px]:mb-[32px]">
          <Title size="m">Акции</Title>
          <LinkHome title="Все акции" path="/allsales" />
        </header>
        <div className="grid gap-[40px] grid-cols-4 max-[1300px]:grid-cols-3 max-[1300px]:gap-[32px] max-[991px]:grid-cols-2 max-[991px]:gap-[40px] max-[767px]:grid-cols-1">
          {salesCards.map((card) => {
            return (
              <>
                <Card
                  type="sale"
                  clickEvent={() => {
                    setClientCount((c) => c + 1);
                  }}
                  clientCount={clientCount}
                  key={card.id}
                  price={card.price}
                  priceSales={card.priceSales}
                  title={card.title}
                  img={card.img}
                  link={card.link}
                  rating={card.rating}
                  favorites={card.favorites}
                />
              </>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default HomeSales;
