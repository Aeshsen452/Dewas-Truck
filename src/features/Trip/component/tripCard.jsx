import { Pencil, CircleCheckBig } from "lucide-react";

const TripTable = ({ data = [], handleSetUpdate, total = 0 }) => {

    const getStatusColor = (status) => {
        const value = status?.toLowerCase();

        if (["early", "complete", "completed", "success"].includes(value)) {
            return "bg-green-100 text-green-700";
        }

        if (["late", "incomplete", "pending", "failed"].includes(value)) {
            return "bg-red-100 text-red-700";
        }
        if(value=="under-maintainence"){
          return "bg-yellow-100 text-gray-700";
        }

        return "bg-[#f9fafb]  text-gray-700";
    };

    const StatusBadge = ({ status }) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(status)}`}>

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
        { label: "Touching Point", key: "touchingPoint" },
        { label: "Unload Time", key: "unloadTime" },
        { label: "Load Time", key: "loadTime" },
        { label: "Load Hour", key: "loadhour" },
        { label: "Load Minute", key: "loadminute" },
        { label: "Remark", key: "remark" },
        // { label: "Refunded Amount", key: "refundedamount" },
        // { label: "Incentive", key: "payroll.incentive" },
        // { label: "Penalty", key: "payroll.penalty" },
        // { label: "Trip Time Difference", key: "payroll.tripTimeDifference" },
        // { label: "Trip Salary", key: "payroll.tripSalary" },
        // { label: "Total Salary", key: "payroll.TotalSalary" },
        { label: "Trip Status", key: "payroll.tripStatus", status: true },
        // { label: "Trip Time Taken", key: "payroll.tripTimeTaken" },
        // { label: "Trip Late Charge", key: "payroll.TripLateCharge" },
        // { label: "Trip Incentive", key: "payroll.TripIncentiveAmount" },
        // { label: "Diesel Used", key: "payroll.DieselUsed" },
        // { label: "Closing Status", key: "closingStatus", status: true },
        // { label: "Load Status", key: "loadStatus", status: true },
        // { label: "Loaded Time Difference", key: "loadedTimeDifference" },
        // { label: "Loaded Time Taken", key: "loadedTimeTaken" },
    ];

    const getValue = (obj, path) => {
        return path.split(".").reduce((acc, key) => acc?.[key], obj);
    };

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
                            <th key={col.key} className="px-4 py-3 whitespace-nowrap">
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {data.length > 0 ? (
                        data.map((item, index) => {



                            return (


                                <tr
                                    key={item._id || index}
                                    className={`border-t border-slate-200 ${getStatusColor(
                                        item?.closingStatus === "complete" ? item?.payroll?.tripStatus ?? "" : ""
                                    )}`}
                                >
                                    <td className="px-4 py-3 flex gap-x-2">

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

                                        return (
                                            <td key={col.key} className="px-4 py-3 whitespace-nowrap">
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










