import Counter from "@/shared/ui/counter/Counter";
import CheckIcon from "@/widgets/icons/CheckIcon";
import cartItem1 from "@images/cart-item.png";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import React from "react";
import { useState } from "react";

// костыльно, переписать
const ShoppingCartOrders = () => {
  const [checked, setChecked] = React.useState([true, false, false]);

  const handleChange1 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked([
      event.target.checked,
      event.target.checked,
      event.target.checked,
    ]);
  };

  const handleChange2 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked([event.target.checked, checked[1], false]);
  };

  const handleChange3 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked([checked[0], event.target.checked]);
  };
  const handleChange4 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked([checked[2]]);
  };

  const children = (
    <div>
      {/* {checked} */}
      <Box sx={{ display: "flex", flexDirection: "column", ml: 3 }}>
        <FormControlLabel
          label="Child 1"
          control={<Checkbox checked={checked[0]} onChange={handleChange2} />}
        />
        <FormControlLabel
          label="Child 2"
          control={<Checkbox checked={checked[1]} onChange={handleChange3} />}
        />
        <FormControlLabel
          label="Child 3"
          control={<Checkbox checked={checked[2]} onChange={handleChange4} />}
        />
      </Box>
    </div>

    // <Box sx={{ display: "flex", flexDirection: "column" }}>
    //   <FormControlLabel
    //     label={
    //       <div className="mb-[24px] hover:shadow-[4px_8px_16px_rgba(255,102,51,0.2)] relative pb-[10px] pr-[8px] cursor-pointer flex w-[100%] bg-[#fff] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)]">
    //         <div className="absolute top-[-8px] left-[8px] border border-[#fff] flex items-center justify-center border-[#fff] w-[24px] h-[24px] p-[4px] rounded-[4px] bg-[#70C05B]">
    //           <CheckIcon fill="#fff" />
    //         </div>
    //         <div className="w-[80px] h-[60px] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)] mr-[8px]">
    //           <img src={cartItem1} alt="order" />
    //         </div>
    //         <div className="mr-[18px] w-[536px]">
    //           <div className="text-[16px] text-[#414141] leading-[150%] mt-[10px] mb-[10px]">
    //             Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»
    //           </div>
    //           <div className="flex items-center gap-[4px]">
    //             <span className="text-[#414141] text-[12px] font-bold leading-[150%]">
    //               44,50 ₽
    //             </span>
    //             <span className="text-[12px] leading-[150%] text-[#606060]">
    //               за шт.
    //             </span>
    //           </div>
    //         </div>
    //         <Counter />
    //         <div className="text-[#414141] text-[18px] leading-[150%] font-bold mt-[8px] grow text-right">
    //           89,00 ₽
    //         </div>
    //       </div>
    //     }
    //     control={<Checkbox checked={checked[0]} onChange={handleChange2} />}
    //   />
    //   <FormControlLabel
    //     label={
    //       <div className="mb-[24px] hover:shadow-[4px_8px_16px_rgba(255,102,51,0.2)] relative pb-[10px] pr-[8px] cursor-pointer flex w-[100%] bg-[#fff] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)]">
    //         <div className="absolute top-[-8px] left-[8px] border border-[#fff] flex items-center justify-center border-[#fff] w-[24px] h-[24px] p-[4px] rounded-[4px] bg-[#70C05B]">
    //           <CheckIcon fill="#fff" />
    //         </div>
    //         <div className="w-[80px] h-[60px] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)] mr-[8px]">
    //           <img src={cartItem1} alt="order" />
    //         </div>
    //         <div className="mr-[18px] w-[536px]">
    //           <div className="text-[16px] text-[#414141] leading-[150%] mt-[10px] mb-[10px]">
    //             Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»
    //           </div>
    //           <div className="flex items-center gap-[4px]">
    //             <span className="flex flex-col mr-[8px]">
    //               <span className="text-[#414141] text-[12px] font-bold leading-[150%]">
    //                 44,50 ₽
    //               </span>
    //               <span className="text-[12px] text-[#BFBFBF] leading-[150%]">
    //                 С картой
    //               </span>
    //             </span>
    //             <span className="mr-[8px]">
    //               <span className="flex flex-col">
    //                 <span className="pl-[6px] text-[12px] leading-[150%] text-[#606060]">
    //                   50,50 ₽ за шт.
    //                 </span>
    //                 <span className="text-[12px] text-[#BFBFBF] leading-[150%]">
    //                   Обычная
    //                 </span>
    //               </span>
    //             </span>
    //             <span className="inline-flex items-start justify-start text-[#fff] bg-[#FF6633] text-[16px] font-normal p-[4px_8px] rounded-[4px]">
    //               <span>-10%</span>
    //             </span>
    //           </div>
    //         </div>
    //         <Counter />
    //         <div className="flex flex-col mt-[8px] grow text-right">
    //           <span className="text-[#414141] text-[18px] leading-[150%] font-bold ">
    //             80,10 ₽
    //           </span>

    //           <span className="text-[16px] leading-[150%] line-through text-[#8F8F8F]">
    //             89,00 ₽
    //           </span>
    //         </div>
    //       </div>
    //     }
    //     control={<Checkbox checked={checked[1]} onChange={handleChange3} />}
    //   />
    //   <FormControlLabel
    //     label={
    //       <div className="mb-[24px] hover:shadow-[4px_8px_16px_rgba(255,102,51,0.2)] relative pb-[10px] pr-[8px] cursor-pointer flex w-[100%] bg-[#fff] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)]">
    //         <div className="absolute top-[-8px] left-[8px] border border-[#fff] flex items-center justify-center border-[#fff] w-[24px] h-[24px] p-[4px] rounded-[4px] bg-[#70C05B]">
    //           <CheckIcon fill="#fff" />
    //         </div>
    //         <div className="w-[80px] h-[60px] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)] mr-[8px]">
    //           <img src={cartItem1} alt="order" />
    //         </div>
    //         <div className="mr-[18px] w-[536px]">
    //           <div className="text-[16px] text-[#414141] leading-[150%] mt-[10px] mb-[10px]">
    //             Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»
    //           </div>
    //           <div className="flex items-center gap-[4px]">
    //             <span className="text-[#414141] text-[12px] font-bold leading-[150%]">
    //               44,50 ₽
    //             </span>
    //             <span className="text-[12px] leading-[150%] text-[#606060]">
    //               за шт.
    //             </span>
    //           </div>
    //         </div>
    //         <Counter />
    //         <div className="text-[#414141] text-[18px] leading-[150%] font-bold mt-[8px] grow text-right">
    //           89,00 ₽
    //         </div>
    //       </div>
    //     }
    //     control={<Checkbox checked={checked[2]} onChange={handleChange4} />}
    //   />
    // </Box>
  );

  return (
    <div>
      <FormControlLabel
        label="Parent"
        control={
          <Checkbox
            checked={checked[0] && checked[1] && checked[2]}
            indeterminate={checked[0] !== checked[1]}
            onChange={handleChange1}
          />
        }
      />
      {children}
      {/* <div>{checked}</div> */}
    </div>
  );
  return (
    <>
      <div>
        {/* <div className="mb-[24px] hover:shadow-[4px_8px_16px_rgba(255,102,51,0.2)] relative pb-[10px] pr-[8px] cursor-pointer flex w-[100%] bg-[#fff] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)]">
          <div className="absolute top-[-8px] left-[8px] border border-[#fff] flex items-center justify-center border-[#fff] w-[24px] h-[24px] p-[4px] rounded-[4px] bg-[#70C05B]">
            <CheckIcon fill="#fff" />
          </div>
          <div className="w-[80px] h-[60px] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)] mr-[8px]">
            <img src={cartItem1} alt="order" />
          </div>
          <div className="mr-[18px] w-[536px]">
            <div className="text-[16px] text-[#414141] leading-[150%] mt-[10px] mb-[10px]">
              Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»
            </div>
            <div className="flex items-center gap-[4px]">
              <span className="text-[#414141] text-[12px] font-bold leading-[150%]">
                44,50 ₽
              </span>
              <span className="text-[12px] leading-[150%] text-[#606060]">
                за шт.
              </span>
            </div>
          </div>
          <Counter />
          <div className="text-[#414141] text-[18px] leading-[150%] font-bold mt-[8px] grow text-right">
            89,00 ₽
          </div>
        </div> */}
        {/* <div className="mb-[24px] hover:shadow-[4px_8px_16px_rgba(255,102,51,0.2)] relative pb-[10px] pr-[8px] cursor-pointer flex w-[100%] bg-[#fff] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)]">
          <div className="absolute top-[-8px] left-[8px] border border-[#fff] flex items-center justify-center border-[#fff] w-[24px] h-[24px] p-[4px] rounded-[4px] bg-[#70C05B]">
            <CheckIcon fill="#fff" />
          </div>
          <div className="w-[80px] h-[60px] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)] mr-[8px]">
            <img src={cartItem1} alt="order" />
          </div>
          <div className="mr-[18px] w-[536px]">
            <div className="text-[16px] text-[#414141] leading-[150%] mt-[10px] mb-[10px]">
              Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»
            </div>
            <div className="flex items-center gap-[4px]">
              <span className="flex flex-col mr-[8px]">
                <span className="text-[#414141] text-[12px] font-bold leading-[150%]">
                  44,50 ₽
                </span>
                <span className="text-[12px] text-[#BFBFBF] leading-[150%]">
                  С картой
                </span>
              </span>
              <span className="mr-[8px]">
                <span className="flex flex-col">
                  <span className="pl-[6px] text-[12px] leading-[150%] text-[#606060]">
                    50,50 ₽ за шт.
                  </span>
                  <span className="text-[12px] text-[#BFBFBF] leading-[150%]">
                    Обычная
                  </span>
                </span>
              </span>
              <span className="inline-flex items-start justify-start text-[#fff] bg-[#FF6633] text-[16px] font-normal p-[4px_8px] rounded-[4px]">
                <span>-10%</span>
              </span>
            </div>
          </div>
          <Counter />
          <div className="flex flex-col mt-[8px] grow text-right">
            <span className="text-[#414141] text-[18px] leading-[150%] font-bold ">
              80,10 ₽
            </span>

            <span className="text-[16px] leading-[150%] line-through text-[#8F8F8F]">
              89,00 ₽
            </span>
          </div>
        </div> */}
        {/* <div className="mb-[24px] hover:shadow-[4px_8px_16px_rgba(255,102,51,0.2)] relative pb-[10px] pr-[8px] cursor-pointer flex w-[100%] bg-[#fff] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)]">
          <div className="absolute top-[-8px] left-[8px] border border-[#fff] flex items-center justify-center border-[#fff] w-[24px] h-[24px] p-[4px] rounded-[4px] bg-[#70C05B]">
            <CheckIcon fill="#fff" />
          </div>
          <div className="w-[80px] h-[60px] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)] mr-[8px]">
            <img src={cartItem1} alt="order" />
          </div>
          <div className="mr-[18px] w-[536px]">
            <div className="text-[16px] text-[#414141] leading-[150%] mt-[10px] mb-[10px]">
              Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»
            </div>
            <div className="flex items-center gap-[4px]">
              <span className="text-[#414141] text-[12px] font-bold leading-[150%]">
                44,50 ₽
              </span>
              <span className="text-[12px] leading-[150%] text-[#606060]">
                за шт.
              </span>
            </div>
          </div>
          <Counter />
          <div className="text-[#414141] text-[18px] leading-[150%] font-bold mt-[8px] grow text-right">
            89,00 ₽
          </div>
        </div> */}
        {/* <div className="opacity-[50%] mb-[24px] hover:shadow-[4px_8px_16px_rgba(255,102,51,0.2)] relative pb-[10px] pr-[8px] cursor-pointer flex w-[100%] bg-[#fff] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)]">
          <div className="absolute top-[-8px] left-[8px] border flex items-center justify-center border-[#BFBFBF] w-[24px] h-[24px] p-[4px] rounded-[4px] bg-[#fff]"></div>
          <div className="w-[80px] h-[60px] rounded-[4px] shadow-[1px_2px_4px_rgba(0,0,0,0.1)] mr-[8px]">
            <img src={cartItem1} alt="order" />
          </div>
          <div className="mr-[18px] w-[536px]">
            <div className="text-[16px] text-[#414141] leading-[150%] mt-[10px] mb-[10px]">
              Комбайн КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ GS12»
            </div>
            <div className="flex items-center gap-[4px]">
              <span className="text-[#414141] text-[12px] font-bold leading-[150%]">
                44,50 ₽
              </span>
              <span className="text-[12px] leading-[150%] text-[#606060]">
                за шт.
              </span>
            </div>
          </div>
          <div className="text-[#414141] text-[16px] leading-[150%] mt-[8px] grow text-right">
            Нет в наличии
          </div>
        </div> */}
      </div>
    </>
  );
};

export default ShoppingCartOrders;
