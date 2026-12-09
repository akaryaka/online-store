import LogInIcon from "@/widgets/icons/LogInIcon";
import Button from "@/shared/ui/button/Button";
import Modal from "./modal/Modal";
import { useState } from "react";

const LoginBtn = () => {
  const [modalDisplay, setModalDisplay] = useState("hidden");

  function modalOpen() {
    setModalDisplay("block");
  }

  return (
    <>
      <Button
        clickEvent={modalOpen}
        accent="primary"
        size="m"
        rightIcon={<LogInIcon />}
        type="text-btn"
        className="max-[1300px]:w-[40px] w-[157px] items-center justify-end p-[8px] gap-[38px] max-[767px]:hidden"
      >
        <span className="max-[1300px]:hidden">Вход</span>
      </Button>
      <Modal
        display={modalDisplay}
        modalHidden={() => setModalDisplay("hidden")}
      />
    </>
  );
};

export default LoginBtn;
