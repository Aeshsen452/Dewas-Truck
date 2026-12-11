import { CalendarDays, Download } from "lucide-react";
import { useState } from "react";
import { Button, Tooltip } from "antd";
import CustomDateRangePicker from "./CustomDateRangePicker";
import { FileDown } from "lucide-react";
import ActionLoader from "./Loader/ActionLoader";

const MonthCalender = ({ SelectingCalenderState, DownloadSheet = false, ExportData, ExportPending }) => {

    const [openCalender, setOpenCalender] = useState(false)

    const handleClick = () => {
        setOpenCalender(true)
    };

    return (
        <div className="relative flex w-full items-center justify-end  ">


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

            </Tooltip>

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

