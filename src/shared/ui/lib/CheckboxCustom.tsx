import Checkbox from "@mui/material/Checkbox";
import CheckIcon from "@/widgets/icons/CheckIcon";
import { grey } from "@mui/material/colors";

const CheckboxCustom = () => {
  const label = { slotProps: { input: { "aria-label": "Checkbox demo" } } };

  return (
    <>
      <div>
        <Checkbox
          {...label}
          checkedIcon={<CheckIcon fill="red" />}
          sx={{
            color: grey,
            background: grey,
          }}
        />
      </div>
    </>
  );
};

export default CheckboxCustom;
