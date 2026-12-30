import Button from "@/shared/ui/button/Button";
import ContactsStore from "./ui/ContactsStore";
import { useState } from "react";
import { buttons } from "@/entities/map/buttons";
import { storeList } from "@/entities/contacts/storeList";
// import ContactsMap from "../map/ContactsMap";
import { ContactsMap } from "../map/ContactsMap";

const ContactsStores = () => {
  const [idActive, setIdActive] = useState(1);
  const [activeMap, setActiveMap] = useState(true);
  const coord = buttons[idActive - 1].coords;

  return (
    <>
      <div>
        <h2 className="text-[36px] leading-[150%] font-bold text-[#414141] mb-[40px]">
          Наши магазины
        </h2>
        <div className="flex gap-[24px] mb-[32px]">
          {buttons.map((btn) => (
            <Button
              key={btn.id}
              clickEvent={() => {
                setIdActive(btn.id);
              }}
              type={btn.type as "text-btn" | "icon-btn"}
              size={btn.size as "s" | "l" | "m"}
              accent={
                btn.id != idActive
                  ? (btn.accent as
                      | "greyscale"
                      | "secondary"
                      | "primary"
                      | "primaryDisabled"
                      | "error"
                      | "default"
                      | "secondaryDisabled")
                  : "secondary"
              }
              className={`${btn.btnClass} `}
            >
              {btn.text}
            </Button>
          ))}
        </div>
        <div className="flex gap-[80px] mb-[32px]">
          {storeList.map((store) => {
            return (
              <ContactsStore
                // member expressions
                key={store.id}
                marketIcon={<store.marketIcon />}
                locationIcon={<store.locationIcon />}
                phoneNumber={store.phoneNumber}
              />
            );
          })}
        </div>
        <div className="h-[354px] w-[100%]">
          {activeMap ? (
            <ContactsMap
              // centerLang={0}
              // centerLat={0}
              // coordLang={0}
              // coordLat={0} //
              centerLang={coord[0]}
              centerLat={coord[1]}
              coordLang={coord[2]}
              coordLat={coord[3]}
            />
          ) : (
            <span>Ошибка загрузки карты</span>
          )}
        </div>
      </div>
    </>
  );
};

export default ContactsStores;
