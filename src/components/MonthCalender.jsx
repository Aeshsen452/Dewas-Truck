import { CalendarDays } from "lucide-react";
import { useState } from "react";
import { Tooltip } from "antd";
import CustomDateRangePicker from "./CustomDateRangePicker";

const MonthCalender = ({ SelectingCalenderState }) => {

    const [openCalender, setOpenCalender] = useState(false)

    const handleClick = () => {
        setOpenCalender(true)
    };

    return (
        <div className="relative flex w-full items-center justify-end gap-2 pr-3 py-2 text-sm text-gray-600 ">



            <Tooltip placement="topRight" title={"Select Month"}>
                <CalendarDays
                    className="h-4 w-4 cursor-pointer hover:text-blue-600"
                    onClick={handleClick}
                />
            </Tooltip>

            <CustomDateRangePicker
                open={openCalender}
                setOpen={setOpenCalender}
                SelectingCalenderState={SelectingCalenderState} />


        </div>
    );
};

export default MonthCalender;

