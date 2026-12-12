import { CalendarDays, Download } from "lucide-react";
import { useState } from "react";
import { Button, Tooltip } from "antd";
import CustomDateRangePicker from "./CustomDateRangePicker";
import { FileDown } from "lucide-react";
import ActionLoader from "./Loader/ActionLoader";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router"
import { useEffect } from "react";

const MonthCalender = ({ SelectingCalenderState, DownloadSheet = false, ExportData, ExportPending }) => {

    const [openCalender, setOpenCalender] = useState(false)
    const dispatch = useDispatch();
    const [showCalender, setShowCalender] = useState(false);

    const location = useLocation();

    console.log("location", location.pathname.includes("/trip"));

    useEffect(() => {
        if (location.pathname.includes("/trip")) {
            setShowCalender(true)
        } else {
            setShowCalender(false)
        }
    }, [location.pathname])


    const handleClick = () => {
        setOpenCalender(true)
    };

    return (
        <div className="relative flex w-full items-center justify-end  ">





            {
                showCalender ?
                    <Tooltip placement="topRight" title={"Select Month"}>
                        <Button
                            color="default"
                            variant="text"
                            onClick={handleClick}
                        >
                            <CalendarDays
                                size={18}
                            />

                        </Button>

                    </Tooltip> :
                    <input
                        type="month"
                        onChange={(e) => { dispatch(SelectingCalenderState(e.target.value)) }}
                        className="text-sm text-gray-500 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
            }



            {
                DownloadSheet &&

                <>
                    {
                        ExportPending ?
                            <ActionLoader />
                            :
                            <Tooltip title="Download report" >

                                <Button
                                    color="default" variant="text"
                                    onClick={ExportData}
                                >
                                    <FileDown size={18} />
                                </Button>
                            </Tooltip>

                    }


                </>



            }








            <CustomDateRangePicker
                open={openCalender}
                setOpen={setOpenCalender}
                SelectingCalenderState={SelectingCalenderState} />




        </div>
    );
};

export default MonthCalender;

