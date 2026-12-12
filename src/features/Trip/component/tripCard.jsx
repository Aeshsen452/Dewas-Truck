import { Pencil, CircleCheckBig } from "lucide-react";
import SeeMoreBox from "../../../components/Expand";
import { useState } from "react";

const TripTable = ({ data = [], handleSetUpdate, total = 0 }) => {

    const getStatusColor = (status) => {
        const value = status?.toLowerCase();

        if (["early", "complete", "completed", "success"].includes(value)) {
            return " text-green-700";
        }

        if (["late", "incomplete", "pending", "failed"].includes(value)) {
            return " text-red-700";
        }
        if (value == "under-maintainence") {
            return " text-gray-700";
        }

        return " text-gray-700";
    };

    const StatusBadge = ({ status }) => (
        <span className={`px-3 py-1   text-xs font-semibold ${getStatusColor(status)}`}>

            {status || "—"}
        </span>
    );

    const formatValue = (value) => {
        if (value === null || value === undefined || value === "") {
            return "—";
        }
        return value;
    };

    const columns = [
        { label: "Date", key: "date" },
        { label: "RPS", key: "rps" },
        { label: "Driver Name", key: "driverName" },
        { label: "Vehicle No.", key: "vehicleNumber" },
        { label: "Route", key: "route" },
        { label: "Dispatch Time", key: "dispatchTime" },
        { label: "In Time", key: "inTime" },
        { label: "Given Hour", key: "givenHour" },
        { label: "Given Minutes", key: "givenMinutes" },

        // These are all Touching  points 

        { label: "Touching Point", key: "touchingPoint" },
        { label: "Unload Time", key: "unloadTime" },
        { label: "Load Time", key: "loadTime" },
        { label: "Load Hour", key: "loadhour" },
        { label: "Load Minute", key: "loadminute" },
        { label: "Load Status", key: "loadStatus", status: true },
        { label: "Loaded Time Difference", key: "loadedTimeDifference" },
        { label: "Loaded Time Taken", key: "loadedTimeTaken" },




        { label: "Remark", key: "remark" },
        { label: "Refunded Amount", key: "refundedamount" },
        { label: "Incentive", key: "payroll.incentive" },
        { label: "Penalty", key: "payroll.penalty" },
        { label: "Trip Time Difference", key: "payroll.tripTimeDifference" },
        { label: "Trip Salary", key: "payroll.tripSalary" },
        { label: "Total Salary", key: "payroll.TotalSalary" },
        { label: "Trip Status", key: "payroll.tripStatus", status: true },
        { label: "Trip Time Taken", key: "payroll.tripTimeTaken" },
        { label: "Trip Late Charge", key: "payroll.TripLateCharge" },
        { label: "Trip Incentive", key: "payroll.TripIncentiveAmount" },
        { label: "Diesel Used", key: "DieselUsed" },
        { label: "Closing Status", key: "closingStatus", status: true },



    ];

    const getValue = (obj, path) => {

        return path.split(".").reduce((acc, key) => acc?.[key], obj);
    };

    const [isSelected, setIsSelected] = useState([]);



    return (
        <div className="w-full overflow-scroll rounded-xl border border-gray-200 py-8"
            onClick={(e) => e.stopPropagation()}
        >
            <table className="min-w-max w-full text-sm text-left">
                <caption className="caption-top text-left px-2">
                    <span className="w-28 h-full text-green-700 font-bold p-2 rounded">
                        Total Entry : {total}
                    </span>
                </caption>
                <thead className=" text-gray-700">
                    <tr>
                        <th className="px-4 py-3">Action</th>
                        {columns.map((col) => (
                            <th key={col.key} className={`px-4 py-3 text-center whitespace-nowrap ${["Touching Point", "Unload Time", "Load Time", "Load Hour", "Load Minute", "Load Status", "Loaded Time Difference",
                                "Loaded Time Taken"
                            ].includes(col.label)
                                ? "border-2 border-amber-600"
                                : ""
                                }`}>
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {data.length > 0 ? (
                        data.map((item, index) => {



                            return (


                                // <tr
                                //     key={item._id || index}
                                //     className={`border-t border-slate-200
                                //         hover:bg-gray-300
                                //         cursor-pointer
                                //         ${getStatusColor(
                                //         item?.closingStatus === "complete" ? item?.payroll?.tripStatus ?? "" : ""
                                //     )}`}

                                // >


                                <tr
                                    key={item._id || index
                                    }
                                    className={`group border-t border-slate-200
                                            hover:bg-gray-200
                                            ${isSelected.includes(item._id) ? "bg-gray-300" : ""}
                                             cursor-pointer
                                         not-visited:  ${getStatusColor(
                                        item?.closingStatus === "complete" ? item?.payroll?.tripStatus ?? "" : ""
                                    )}`}
                                    onClick={() => {
                                        if (isSelected.includes(item._id)) {
                                            setIsSelected(isSelected.filter((id) => id !== item._id));
                                        } else {
                                            setIsSelected([...isSelected, item._id]);
                                        }
                                    }}
                                >

                                    <td className="px-4 py-3 flex gap-x-2 text-center ">




                                    



                                        {
                                            item?.closingStatus === "complete" &&
                                            <span>
                                                <CircleCheckBig size={16} className="text-green-700" />
                                            </span>
                                        }

                                        <button
                                            onClick={() => handleSetUpdate(item)}

                                            className="flex  items-center justify-center gap-2 cursor-pointer "
                                        >
                                            <Pencil size={16} />

                                        </button>


                                    </td>

                                    {columns.map((col) => {
                                        const value = getValue(item, col.key);
                                        if (col.label === "Remark") {
                                            return <td
                                                key={col.key}
                                                className={`text-center  px-4 py-3 whitespace-nowrap`}

                                            >
                                                {
                                                    formatValue(value) === "—" ?
                                                        "—" : <SeeMoreBox>  {formatValue(value)} </SeeMoreBox>
                                                }

                                            </td>



                                        }

                                        return (
                                            <td
                                                key={col.key}
                                                className={`text-center  px-4 py-3 whitespace-nowrap ${["Touching Point", "Unload Time", "Load Time", "Load Hour", "Load Minute", "Load Status", "Loaded Time Difference",
                                                    "Loaded Time Taken"
                                                ].includes(col.label)
                                                    ? "border-2 border-amber-600"
                                                    : ""
                                                    }`}
                                            >
                                                {col.status ? (
                                                    <StatusBadge status={value} />
                                                ) : (
                                                    formatValue(value)
                                                )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            )
                        }
                        )
                    ) : (
                        <tr>
                            <td colSpan={columns.length + 1} className="text-center py-8 text-gray-500">
                                No trip records found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div >
    );
};

export default TripTable;










