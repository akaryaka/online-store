import { Link } from "react-router";
import ArrowIcon from "@/widgets/icons/ArrowIcon";

interface CrumbsProps {
  linkText?: string;
  categoryText?: string;
  categoryLink?: string;
}

const ProductCrumbs = ({
  linkText,
  categoryText,
  categoryLink,
}: CrumbsProps) => {
  return (
    <>
      <div className="flex items-center gap-[10px]">
        <Link className="leading-[150%] text-[12px] text-[#414141]" to="/">
          Главная
        </Link>
        <ArrowIcon />
        <Link
          className="leading-[150%] text-[12px] text-[#414141]"
          to="/catalog"
        >
          Каталог
        </Link>
        <ArrowIcon />
        <Link
          className="leading-[150%] text-[12px] text-[#414141]"
          to={categoryLink as string}
          target="_blank"
        >
          {categoryText}
        </Link>
        <ArrowIcon />
        <Link className="leading-[150%] text-[12px] text-[#8F8F8F]" to="#">
          {linkText}
        </Link>
      </div>
    </>
  );
};

export default ProductCrumbs;
