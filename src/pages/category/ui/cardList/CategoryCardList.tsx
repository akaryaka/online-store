import ChevronDoubleIcon from "@/widgets/icons/ChevronDoubleIcon";
import ChevronDownIcon from "@/widgets/icons/ChevronDownIcon";
import ResetIcon from "@/widgets/icons/resetIcon/ResetIcon";
import Button from "@/shared/ui/button/Button";
import Card from "@/widgets/card/Card";
import product1 from "@images/product1.png";
import CategoryPagination from "../pagination/CategoryPagination";
import Text from "@/shared/ui/text";
import { useState } from "react";

const CategoryCardList = () => {
  const [tagsFavorites, setTagsFavorites] = useState([
    { id: 1, text: "Фильтр 4", visible: true },
    { id: 2, text: "Цена от 99 до 2599", visible: true },
  ]);

  const clearTags = () => {
    setTagsFavorites([]);
  };
  return (
    <>
      <div className="content grow">
        <div className="flex gap-[24px] mb-[40px]">
          {tagsFavorites.map(
            (tag) =>
              tag.visible && (
                <Button
                  key={tag.id}
                  clickEvent={() => alert(tag.id)}
                  type="text-btn"
                  size="m"
                  accent="secondary"
                  rightIcon={<ResetIcon fill="#fff" />}
                  className="p-[8px_16px] flex items-center gap-[8px]"
                >
                  {tag.text}
                </Button>
              ),
          )}
          {tagsFavorites.length > 0 && (
            <Button
              clickEvent={clearTags}
              type="text-btn"
              size="s"
              accent="greyscale"
              rightIcon={<ResetIcon fill="#414141" />}
              className="p-[8px_16px] flex items-center gap-[8px]"
            >
              <Text size="s">Очистить</Text>
            </Button>
          )}
        </div>
        <div className="cards grid grid-cols-3 grid-rows-2 gap-[40px] mb-[40px]">
          <Card
            type="product"
            title="Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»"
            favorites={false}
            price="139,99"
            img={product1}
            rating={2}
          />
          <Card
            type="sale"
            title="Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное ..."
            favorites={false}
            price="140,50"
            priceSales="69,99"
            img={product1}
            rating={2}
          />
          <Card
            type="sale"
            title="Молоко ПРОСТОКВАШИНО паст. питьевое цельное отборное ..."
            favorites={false}
            price="140,50"
            priceSales="69,99"
            img={product1}
            rating={2}
          />
          <Card
            type="product"
            title="Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»"
            favorites={false}
            price="139,99"
            img={product1}
            rating={2}
          />
          <Card
            type="product"
            title="Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»"
            favorites={false}
            price="139,99"
            img={product1}
            rating={2}
          />
          <Card
            type="product"
            title="Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»"
            favorites={false}
            price="139,99"
            img={product1}
            rating={2}
          />
        </div>
        <div className="flex justify-center mb-[40px]">
          <Button
            type="text-btn"
            accent="greyscale"
            size="m"
            className="p-[8px] w-[157px] justify-center items-center"
          >
            <Text size="s"> Показать ещё</Text>
          </Button>
        </div>
        <div className="flex justify-center">
          <button className="cursor-pointer p-[8px]">
            <ChevronDoubleIcon />
          </button>
          <button className="cursor-pointer p-[8px] ">
            <ChevronDownIcon fill="#414141" rotateValue="90deg" />
          </button>
          <CategoryPagination />
          <button className="cursor-pointer p-[8px]">
            <ChevronDownIcon fill="#414141" rotateValue="-90deg" />
          </button>
          <button className="cursor-pointer p-[8px]">
            <ChevronDoubleIcon rotateValue="-180deg" />
          </button>
        </div>
      </div>
    </>
  );
};

export default CategoryCardList;
