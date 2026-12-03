import { CalendarDays } from "lucide-react";
import { useRef, useState } from "react";
import { handleMonthYear } from "../utils/FormatYearMonth";
import { useDispatch } from "react-redux";

const MonthCalender = ({ calender, SelectingCalender,type="month" }) => {
    const calenderRef = useRef(null);
    const dispatch = useDispatch();

    const handleClick = () => {
        calenderRef.current?.showPicker();
    };

    return (
        <div className="relative flex w-full items-center justify-end gap-2 pr-3 py-2 text-sm text-gray-600 ">

            <CalendarDays
                className="h-4 w-4 cursor-pointer hover:text-blue-600"
                onClick={handleClick}
            />

            <span>
                {handleMonthYear(calender) || "Select Month"}
            </span>

            {/* Invisible but NOT hidden */}
            <input
                ref={calenderRef}
                type={type}
                value={calender}
                onChange={(e) => { dispatch(SelectingCalender(e.target.value));console.log(e.target.value) }}
                className="pointer-events-none absolute right-5 top-5 h-1 w-1 opacity-0"
            />
        </div>
    );
};

export default MonthCalender;

