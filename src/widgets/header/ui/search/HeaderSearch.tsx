import SearchIcon from "@/widgets/icons/SearchIcon";
import TextField from "@/shared/ui/textField/TextField";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { list } from "@/entities/cards/list";

const filterRes = (text: any, list: any) => {
  if (!text) {
    return list;
  }
  return list.filter(({ title }: any) =>
    title.toLowerCase().includes(text.toLowerCase()),
  );
};

const HeaderSearch = () => {
  const [resArr, setResArr] = useState(list);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const Debounce = setTimeout(() => {
      const filteredArr = filterRes(searchTerm, list);
      setResArr(filteredArr);
    }, 300);

    return () => clearTimeout(Debounce);
  }, [searchTerm]);

  return (
    <>
      <div className="relative  w-[435px]">
        <TextField
          value={searchTerm}
          className="mr-[40px] max-[1300px]:mr-[20px] max-[1300px]:w-[336px] w-[100%] max-[991px]:mr-[10px] max-[767px]:w-[257px] max-[767px]:mr-[0] max-[375px]:w-[230px]"
          placeholder="Найти товар"
          onChange={(e) => setSearchTerm(e.target.value)}
        >
          <Link to="/search" className="cursor-pointer flex items-center">
            <SearchIcon />
          </Link>
        </TextField>
        {searchTerm && (
          <ul className="absolute top-[40px] left-[0] w-[100%] p-[8px] bg-[#fff]">
            {resArr.map((item) => (
              <li>{item.title}</li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default HeaderSearch;
