import MinusIcon from "@/widgets/icons/MinusIcon";
import Button from "@/shared/ui/button/Button";
import { Box, Slider, Switch } from "@mui/material";
import TextField from "@/shared/ui/textField";
// import React from "react";
import { useState } from "react";

const FavoritesSidebar = () => {
  const minDistance = 10;
  const [value1, setValue1] = useState<number[]>([1, 100]);
  // const [value1, setValue1] = useState<number[]>([1, 100]);

  const handleChange1 = (
    event: Event,
    newValue: number[],
    activeThumb: number,
  ) => {
    if (activeThumb === 0) {
      setValue1([Math.min(newValue[0], value1[1] - minDistance), value1[1]]);
    } else {
      setValue1([value1[0], Math.max(newValue[1], value1[0] + minDistance)]);
    }
  };

  const clearPriceFilter = () => {
    setValue1([1, 100]);
  };

  return (
    <>
      <div className="sidebar w-[272px]">
        <div className="text-[#606060] p-[10px] bg-[#F3F2F1] text-left w-[100%] mb-[40px]">
          <span className="font-bold text-[16px] leading-[150%] text-[#414141]">
            Фильтр
          </span>
        </div>
        <div className="flex justify-between items-center mb-[13px]">
          <div className="text-[16px] leading-[150%]">Цена</div>
          <Button
            type="text-btn"
            clickEvent={clearPriceFilter}
            accent="greyscale"
            size="s"
            className="items-center p-[8px_16px]"
          >
            Очистить
          </Button>
        </div>
        <div className="flex items-center mb-[40px]">
          <TextField className="w-[124px]" value={value1[0]} />
          <MinusIcon fill="#414141" />
          <TextField className="w-[124px]" value={value1[1]} />
        </div>
        <Box sx={{ width: "100%" }}>
          <Slider
            getAriaLabel={() => "Minimum distance"}
            value={value1}
            onChange={handleChange1}
            valueLabelDisplay="auto"
            disableSwap
          />
        </Box>
        <ul className="mb-[40px]">
          <li className="mb-[10px] p-[10px] text-[#414141] text-[16px] leading-[150%]">
            <span>Молоко</span>
            <span>| место для чекбокса</span>
          </li>
          <li className="mb-[10px] p-[10px] text-[#414141] text-[16px] leading-[150%]">
            <span>Сливки</span>
            <span>| место для чекбокса</span>
          </li>
          <li className="mb-[10px] p-[10px] text-[#414141] text-[16px] leading-[150%]">
            <span>Яйцо</span>
            <span>| место для чекбокса</span>
          </li>
        </ul>
        <div className="flex items-center gap-[10px] mb-[40px]">
          <Switch />
          <span className="text-[16px] leading-[150%] text-[#414141]">
            В наличии
          </span>
        </div>
        <Button
          type="text-btn"
          size="m"
          accent="primary"
          className="w-[100%] justify-center p-[8px]"
        >
          Применить
        </Button>
      </div>
    </>
  );
};

export default FavoritesSidebar;
