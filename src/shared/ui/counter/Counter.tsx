import MinusIcon from "@/widgets/icons/MinusIcon";
import PlusIcon from "@/widgets/icons/PlusIcon";
import { type DetailedHTMLProps, type HtmlHTMLAttributes } from "react";
import cn from "classnames";

interface CounterProps extends DetailedHTMLProps<
  HtmlHTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> {
  value: number;
  width?: string;
  increment?: any;
  decrement?: any;
}

const Counter = ({
  value,
  increment,
  decrement,
  width = "100px",
  className,
  ...props
}: CounterProps) => {
  return (
    <>
      <div
        className={cn(
          `bg-[#70C05B] mt-[10px] mr-[16px] cursor-pointer flex gap-[8px] justify-center items-center rounded-[4px] w-[${width}] h-[40px]`,
          className,
          { ...props },
        )}
      >
        <button onClick={decrement} className="cursor-pointer">
          <MinusIcon fill="#fff" />
        </button>
        <span className="text-[#fff]">{value}</span>
        <button onClick={increment} className="cursor-pointer">
          <PlusIcon fill="#fff" />
        </button>
      </div>
    </>
  );
};

export default Counter;
