import MarketIcon1 from "@/widgets/icons/contactsPage/MarketIcon1";
import MarketIcon2 from "@/widgets/icons/contactsPage/MarketIcon2";
import MarketIcon3 from "@/widgets/icons/contactsPage/MarketIcon3";
import MarketIcon4 from "@/widgets/icons/contactsPage/MarketIcon4";
import LocationIcon from "@/widgets/icons/contacts/LocationIcon";
import Button from "@/shared/ui/button/Button";
import ContactsStore from "./ui/ContactsStore";
import { useState } from "react";
import { buttons } from "@/pages/home/ui/ourStores/models/buttons";

const storeList = [
  {
    id: 1,
    marketIcon: <MarketIcon1 />,
    locationIcon: <LocationIcon />,
    phoneNumber: "+7 904 271 35 90",
  },
  {
    id: 2,
    marketIcon: <MarketIcon2 />,
    locationIcon: <LocationIcon />,
    phoneNumber: "+7 82140 91330",
  },
  {
    id: 3,
    marketIcon: <MarketIcon3 />,
    locationIcon: <LocationIcon />,
    phoneNumber: "+7 82140 91101",
  },
  {
    id: 4,
    marketIcon: <MarketIcon4 />,
    locationIcon: <LocationIcon />,
    phoneNumber: "+7 82140 91300",
  },
];

const ContactsStores = () => {
  const [idActive, setIdActive] = useState(1);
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
          {/* <Button
            size="m"
            type="text-btn"
            accent="secondary"
            className="items-center p-[8px_16px]"
          >
            п.Щельяюр
          </Button> */}
          {/* <Button
            size="m"
            type="text-btn"
            accent="greyscale"
            className="items-center p-[8px_16px]"
          >
            д.Вертеп
          </Button>
          <Button
            size="m"
            type="text-btn"
            accent="greyscale"
            className="items-center p-[8px_16px]"
          >
            с.Краснобор
          </Button>
          <Button
            size="m"
            type="text-btn"
            accent="greyscale"
            className="items-center p-[8px_16px]"
          >
            д.Диюр
          </Button> */}
        </div>
        <div className="flex gap-[80px] mb-[32px]">
          {storeList.map((store) => {
            return (
              <ContactsStore
                marketIcon={store.marketIcon}
                locationIcon={store.locationIcon}
                phoneNumber={store.phoneNumber}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default ContactsStores;
