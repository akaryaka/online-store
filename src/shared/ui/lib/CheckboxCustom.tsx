import Checkbox from "@mui/material/Checkbox";
import CheckIcon from "@/widgets/icons/CheckIcon";
import { grey, pink } from "@mui/material/colors";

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
            // "&.Mui-checked": {
            //   color: pink[600],
            // },
          }}
          // color="green"
          // defaultChecked
        />
      </div>
    </>
  );
};

export default CheckboxCustom;
