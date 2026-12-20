import Button from "@/shared/ui/button/Button";
import { buttons } from "@/entities/map/buttons";
import {
  YMap,
  YMapDefaultFeaturesLayer,
  YMapDefaultSchemeLayer,
  YMapMarker,
} from "@/entities/map/map";
import Title from "@/shared/ui/title";
import { useState } from "react";
import { Map } from "./Map";

const HomeOurStores = () => {
  const [idActive, setIdActive] = useState(1);
  const [activeMap, setActiveMap] = useState(true);
  const [coord, setCoord] = useState([0, 0, 0, 0]);

  function changeMark() {
    setCoord([37.588144, 55.733842, 37.588144, 55.733842]);
  }

  return (
    <>
      <div className="mb-[120px]">
        <Title
          size="m"
          className="mb-[40px] max-[1300px]:mb-[32px] max-[991px]:grid-cols-2 max-[991px]:gap-[40px]"
        >
          Наши магазины
        </Title>
        <div className="flex gap-[24px] mb-[24px] max-[767px]:flex-wrap">
          {buttons.map((button) => {
            return (
              <Button
                key={button.id}
                clickEvent={() => {
                  setIdActive(button.id);
                }}
                type={button.type as "text-btn" | "icon-btn"}
                size={button.size as "s" | "l" | "m"}
                accent={
                  button.id != idActive
                    ? (button.accent as
                        | "greyscale"
                        | "secondary"
                        | "primary"
                        | "primaryDisabled"
                        | "error"
                        | "default"
                        | "secondaryDisabled")
                    : "secondary"
                }
                className={`${button.btnClass} `}
              >
                {button.text}
              </Button>
            );
          })}
        </div>
        <div className="h-[354px] w-[100%]">
          {activeMap ? (
            <Map
              centerLang={coord[0]}
              centerLat={coord[1]}
              coordLang={coord[2]}
              coordLat={coord[3]}
            />
          ) : (
            <span>Ошибка загрузки карты</span>
          )}
          <button onClick={changeMark}>set coord</button>
        </div>
      </div>
    </>
  );
};

export default HomeOurStores;
