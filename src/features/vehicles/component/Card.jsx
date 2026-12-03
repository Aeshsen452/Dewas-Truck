// import { Trash, SquarePen } from "lucide-react";
// import ActionLoader from "../../../components/Loader/ActionLoader";

// const VehicleCard = ({ v, handleDeleteVehicle, update, deletePending, deleteId }) => {

//     const deleting = deletePending && deleteId === v._id
//     return (
//         <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-md p-4 border border-gray-200 flex flex-col items-center gap-y-3">
//             <h3 className="text-base font-semibold text-gray-800 w-full text-center">
//                 {v.vehicleNumber}
//             </h3>


//             {deleting ?
//                 <div className="flex justify-center items-center py-2 ">
//                     <ActionLoader />
//                 </div> :

//                 <div className='flex justify-center items-center gap-x-3 '>
//                     <button disabled={deletePending} className="text-green-700"
//                         style={{
//                             cursor: deletePending ? "not-allowed" : "pointer"
//                         }}
//                         onClick={() => update(v)}>
//                         <SquarePen size={18} />
//                     </button>
//                     <button disabled={deletePending} className="text-red-700 "
//                         style={{
//                             cursor: deletePending ? "not-allowed" : "pointer"
//                         }}
//                         onClick={() => handleDeleteVehicle(v._id)}>
//                         <Trash size={18} />
//                     </button>

//                 </div>
//             }

//         </div>
//     );
// };

// export default VehicleCard;





import { Trash, SquarePen, Truck } from "lucide-react";
import ActionLoader from "../../../components/Loader/ActionLoader";

const VehicleCard = ({ v, index, handleDeleteVehicle, update, deletePending, deleteId }) => {
    const deleting = deletePending && deleteId === v._id;

    return (
        <tr
            onClick={(e) => e.stopPropagation()}
            className=" border-b border-gray-200  transition-colors"
        >
            {typeof index === "number" && (
                <td className="px-4 py-3 text-sm font-medium text-gray-500">
                    {index + 1}
                </td>
            )}

            <td className="px-4 py-3 text-sm font-semibold text-gray-800 uppercase whitespace-nowrap">
                <div className="flex items-center gap-2">
                    <Truck size={18} className="text-green-600 shrink-0" />
                    <span>{v.vehicleNumber}</span>
                </div>
            </td>

            <td className="px-4 py-3 text-sm whitespace-nowrap">
                {deleting ? (
                    <div className="flex justify-center items-center py-1">
                        <ActionLoader />
                    </div>
                ) : (
                    <div className="flex justify-center items-center gap-2">
                        <button
                            type="button"
                            disabled={deletePending}
                            title="Edit Vehicle"
                            onClick={() => update(v)}
                            className="p-2 rounded-lg text-green-700 hover:bg-green-50 transition-colors disabled:opacity-50"
                            style={{ cursor: deletePending ? "not-allowed" : "pointer" }}
                        >
                            <SquarePen size={18} />
                        </button>

                        <button
                            type="button"
                            disabled={deletePending}
                            title="Delete Vehicle"
                            onClick={() => handleDeleteVehicle(v._id)}
                            className="p-2 rounded-lg text-red-700 hover:bg-red-50 transition-colors disabled:opacity-50"
                            style={{ cursor: deletePending ? "not-allowed" : "pointer" }}
                        >
                            <Trash size={18} />
                        </button>
                    </div>
                )}
            </td>
        </tr>
    );
};

export default VehicleCard;



