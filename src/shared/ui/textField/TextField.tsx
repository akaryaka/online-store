import cn from "classnames";
import type { Props } from "./Text.props";

const TextField = ({
  placeholder,
  children,
  value,
  type,
  onChange,
  className,
  ...props
}: Props) => {
  return (
    <>
      <div
        className={cn(
          "pr-[8px] focus-within:border-[#70C05B] focus-within:shadow-[4px_8px_16px_rgba(112,192,91,0.2)] h-[40px] bg-[#fff] flex items-center border border-[#BFBFBF] rounded-[4px]",
          className,
          { ...props },
        )}
      >
        <input
          className="p-[8px_16px] outline-none w-[100%]"
          type={type}
          onChange={onChange}
          value={value}
          placeholder={placeholder}
        />
        <div>{children}</div>
      </div>
    </>
  );
};

export default TextField;
