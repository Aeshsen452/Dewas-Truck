
// import { useState } from "react";
// import { Download, Trash, FilePenLine } from "lucide-react"
// import ActionLoader from "../../../components/Loader/ActionLoader";

// export default function TripCard({ data, handleDelete, deletePending, deleteId, handleSetUpdate }) {
//     const [showPayroll, setShowPayroll] = useState(false);

//     const deleting = deletePending && deleteId === data._id


//     const formatDateTime = (value) => {
//         const date = new Date(value);
//         return date.toLocaleString("en-IN", {
//             day: "2-digit",
//             month: "short",
//             hour: "2-digit",
//             minute: "2-digit",
//             hour12: true,
//         });
//     };

//     const [DelayHour, DelayMinute] = data.payroll.tripTimeDifference.split(":");
//     const number = parseInt(DelayHour.match(/\d+/)[0]);



//     const DelayByhour = number !== 0;



//     return (
//         <div
//             onClick={(e) => e.stopPropagation()}
//             className="w-full overflow-hidden lg:px-2  ">
//             {/* Header */}
//             <div className="border-b border-gray-100">
//                 <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//                     <div>
//                         <p className=" font-medium uppercase tracking-wider text-gray-500">
//                             Trip Date
//                         </p>
//                         <h2 className="mt-1  font-bold text-gray-900">
//                             {data.date}
//                         </h2>
//                     </div>

//                     <div>
//                         {
//                             data.payroll.tripStatus === "Late" ?
//                                 <p className="text-red-500 font-bold text-center">


//                                     {
//                                         DelayByhour ? `Delay By ${data.payroll.tripTimeDifference}` :
//                                             `Delay By ${DelayMinute}`
//                                     }

//                                 </p> : data.payroll.tripStatus === "Early" ?
//                                     <p className="text-green-500 font-bold text-center">

//                                         {
//                                             DelayByhour ? `Early By ${data.payroll.tripTimeDifference}` :
//                                                 `Early By ${DelayMinute}`
//                                         }

//                                     </p> :
//                                     <p className="text-green-500 font-bold text-center"> On Time</p>
//                         }
//                     </div>

//                     <div className="flex flex-wrap gap-2">
//                         <span className="rounded-full bg-blue-50 lg:px-3 py-1  font-semibold text-blue-700">
//                             RPS: {data.rps}
//                         </span>


//                         {data.loadStatus &&

//                             <span
//                                 className={`rounded-full px-3 py-1  font-semibold ${data.loadStatus === "Early"
//                                     ? "bg-green-50 text-green-700"
//                                     : "bg-red-50 text-red-700"
//                                     }`}
//                             >
//                                 Loading Status : {data.loadStatus}
//                             </span>

//                         }

//                         <span
//                             className={`rounded-full px-3 py-1  font-semibold ${data.payroll.tripStatus === "Late"
//                                 ? "bg-red-50 text-red-700"
//                                 : "bg-green-50 text-green-700"
//                                 }`}
//                         >
//                             Trip Status : {data.payroll.tripStatus}
//                         </span>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Details */}
//             <div className="my-2">
//                 {/* Vehicle / Driver */}
//                 <div className="grid grid-cols-3 py-4 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//                     <InfoItem label="Driver" value={data.driverName} />
//                     <InfoItem label="Vehicle Number" value={data.vehicleNumber} />
//                     {data.touchingPoint && <InfoItem label="Touching Point" value={data.touchingPoint} />}

//                     <InfoItem label="Route" value={data.route} full />
//                 </div>

//                 {/* Timeline */}
//                 <div className="lg:my-6 my-2 border-t border-gray-100" />

//                 <h3 className="mb-4  font-semibold text-gray-900">
//                     Trip Timeline
//                 </h3>

//                 <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//                     <TimeItem
//                         label="Dispatch Time"
//                         value={formatDateTime(data.dispatchTime)}
//                     />

//                     <TimeItem
//                         label="In Time"
//                         value={formatDateTime(data.inTime)}
//                     />

//                     {data.touchingPoint &&

//                         <TimeItem
//                             label="Unload Time"
//                             value={formatDateTime(data.unloadTime)}
//                         />

//                     }

//                     {data.touchingPoint &&

//                         <TimeItem
//                             label="Load Time"
//                             value={formatDateTime(data.loadTime)}
//                         />
//                     }

//                 </div>

//                 {/* Time Stats */}
//                 <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
//                     <StatBox
//                         label="Given Time"
//                         value={`${data.givenHour}h ${data.givenMinutes}m`}
//                     />


//                     {data.touchingPoint &&
//                         <StatBox
//                             label="Given Load Time"
//                             value={`${data.loadhour}h ${data.loadminute}m`}
//                         />

//                     } {data.touchingPoint &&
//                         <StatBox
//                             label="Loaded Time Taken"
//                             value={data.loadedTimeTaken}
//                         />

//                     } {data.touchingPoint &&

//                         <StatBox
//                             label=" Load-Unload Time Difference"
//                             value={data.loadedTimeDifference}
//                             color="green"
//                         />
//                     }
//                 </div>

//                 {/* Payroll Toggle */}
//                 <button
//                     onClick={() => setShowPayroll(!showPayroll)}
//                     className="mt-6 flex w-full items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-left transition hover:bg-gray-100"
//                 >
//                     <div>
//                         <p className=" font-semibold text-gray-900">Payroll</p>
//                         <p className=" text-gray-500">
//                             Salary, penalty and incentive details
//                         </p>
//                     </div>

//                     <svg
//                         className={`h-5 w-5 text-gray-500 transition-transform duration-200 ${showPayroll ? "rotate-180" : ""
//                             }`}
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         viewBox="0 0 24 24"
//                     >
//                         <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             d="m6 9 6 6 6-6"
//                         />
//                     </svg>
//                 </button>

//                 {/* Payroll Details */}
//                 {showPayroll && (
//                     <div className="mt-3 rounded-xl border border-gray-200 bg-white p-4">
//                         <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
//                             <PayrollItem
//                                 label="Incentive"
//                                 value={`₹${data.payroll.incentive}`}
//                                 color="green"
//                             />

//                             <PayrollItem
//                                 label="Penalty"
//                                 value={`₹${data.payroll.penalty}`}
//                                 color="red"
//                             />

//                             <PayrollItem
//                                 label="Trip Time Taken"
//                                 value={data.payroll.tripTimeTaken}
//                             />

//                             <PayrollItem
//                                 label="Time Difference"
//                                 value={data.payroll.tripTimeDifference}
//                             />

//                             <PayrollItem
//                                 label="Trip Salary"
//                                 value={`₹${data.payroll.tripSalary}`}
//                             />

//                             <PayrollItem
//                                 label="Trip Status"
//                                 value={data.payroll.tripStatus}
//                                 color={data.payroll.tripStatus === "Late" ? "red" : "green"}
//                             />


//                             {data.refundedamount &&
//                                 <PayrollItem
//                                     label="Refunded Amount"
//                                     value={data.refundedamount}
//                                     color="green"
//                                 />
//                             }


//                             {data.remark &&
//                                 <div className="col-span-2 rounded-xl  p-4 md:col-span-2 border border-slate-200">
//                                     <span className="text-red-600 font-bold">remark : </span>
//                                     {
//                                         data.remark
//                                     }

//                                 </div>

//                             }

//                             <div className="col-span-2 rounded-xl bg-gray-900 p-4 md:col-span-2">
//                                 <p className="text-xs font-medium text-gray-400">
//                                     Total Salary
//                                 </p>
//                                 <p className="mt-1 text-2xl font-bold text-white">
//                                     ₹{data.payroll.TotalSalary}
//                                 </p>
//                             </div>










//                         </div>
//                     </div>
//                 )}
//             </div>





//         </div>
//     );
// }

// /* ---------- Reusable Components ---------- */

// function InfoItem({ label, value, full }) {
//     return (
//         <div className={full ? "sm:col-span-2 lg:col-span-1" : ""}>
//             <p className="text-xs font-medium text-gray-500">{label}</p>
//             <p className="mt-1 truncate text-sm font-semibold text-gray-900">
//                 {value}
//             </p>
//         </div>
//     );
// }

// function TimeItem({ label, value }) {
//     return (
//         <div className="relative rounded-xl border border-gray-100 bg-gray-50 p-3">
//             <div className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-blue-500" />
//             <p className="text-xs font-medium text-gray-500">{label}</p>
//             <p className="mt-1 text-sm font-semibold text-gray-900">{value}</p>
//         </div>
//     );
// }

// function StatBox({ label, value, color = "blue" }) {
//     const colors = {
//         blue: "bg-blue-50 text-blue-700",
//         green: "bg-green-50 text-green-700",
//     };

//     return (
//         <div className={`rounded-xl p-3 ${colors[color]}`}>
//             <p className="text-xs font-medium opacity-70">{label}</p>
//             <p className="mt-1 text-sm font-bold">{value}</p>
//         </div>
//     );
// }

// function PayrollItem({ label, value, color = "default" }) {
//     const textColors = {
//         default: "text-gray-900",
//         green: "text-green-600",
//         red: "text-red-600",
//     };

//     return (
//         <div>
//             <p className="text-xs font-medium text-gray-500">{label}</p>
//             <p className={`mt-1 text-sm font-bold ${textColors[color]}`}>
//                 {value}
//             </p>
//         </div>
//     );
// }





import React from "react";
import { Pencil, CircleCheckBig } from "lucide-react";

const TripTable = ({ data = [], handleSetUpdate }) => {

    const getStatusColor = (status) => {
        const value = status?.toLowerCase();

        if (["early", "complete", "completed", "success"].includes(value)) {
            return "bg-green-100 text-green-700";
        }

        if (["late", "incomplete", "pending", "failed"].includes(value)) {
            return "bg-red-100 text-red-700";
        }

        return "bg-gray-100 text-gray-700";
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
        // { label: "Trip Status", key: "payroll.tripStatus", status: true },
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
                <thead className="bg-gray-100 text-gray-700">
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
                                    className={`border-t ${getStatusColor(
                                        item?.closingStatus === "complete" ? item?.payroll?.tripStatus ?? "" : ""
                                    )}`}
                                >
                                    <td className="px-4 py-3">


                                        {
                                            item?.closingStatus === "complete" ?
                                                <span>

                                                    <CircleCheckBig size={16} className="text-green-700" />
                                                </span> :

                                                <button
                                                    onClick={() => handleSetUpdate(item)}

                                                    className="flex  items-center justify-center gap-2 cursor-pointer "
                                                >
                                                    <Pencil size={16} />

                                                </button>

                                        }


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










