import { Link } from "react-router";
import { menu } from "@/entities/header/menu";
import { useLocation } from "react-router";

const HeaderMenu = () => {
  const location = useLocation();

  return (
    <>
      <ul className="flex items-center gap-[24px] max-[1300px]:gap-[16px] mr-[24px] max-[1300px]:mr-[16px] max-[991px]:mr-[10px] max-[767px]:hidden">
        {menu.map((item) => (
          <>
            <li key={item.id}>
              <Link
                className="text-[12px] hover:text-primary transition-all"
                style={{}}
                to={item.link}
              >
                {location.pathname === item.link ? (
                  <div className="flex  text-primary flex-col gap-[8px] items-center">
                    <item.icon fill="currentColor" width="24px" height="24px" />
                    <span className="text-primary">{item.title}</span>
                  </div>
                ) : (
                  <div className="flex flex-col gap-[8px] items-center">
                    <item.icon fill="currentColor" width="24px" height="24px" />
                    <span>{item.title}</span>
                  </div>
                )}
              </Link>
            </li>
          </>
        ))}
      </ul>
    </>
  );
};

export default HeaderMenu;
