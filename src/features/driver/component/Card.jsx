
import { SquarePen, Trash, PhoneCall, UserStar } from "lucide-react"
import ActionLoader from "../../../components/Loader/ActionLoader"

const DriverCard = ({ v, index, handleDeleteDriver, update, deletePending, deleteId }) => {
    const deleting = deletePending && deleteId === v._id

    return (
        <tr
            onClick={(e) => e.stopPropagation()}
            className="border-b border-slate-200  transition-colors"
        >
            {typeof index === "number" && (
                <td className="px-4 py-3 text-sm font-medium text-gray-500">
                    {index + 1}
                </td>
            )}

            <td className="px-4 py-1 text-sm font-semibold text-gray-800">
                <div className="flex items-center gap-2">
                    <UserStar size={18} className="text-green-600 shrink-0" />
                    <span>{v.driverName}</span>
                </div>
            </td>

            <td className="px-4 py-1 text-sm font-medium text-gray-700">
                <div className="flex items-center gap-2">
                    <PhoneCall size={18} className="text-green-600 shrink-0" />
                    <span>{v.driverNumber}</span>
                </div>
            </td>

            <td className="px-4 py-1 text-sm">
                {deleting ? (
                    <div className="flex justify-center items-center py-1">
                        <ActionLoader />
                    </div>
                ) : (
                    <div className="flex justify-center items-center gap-2">
                        <button
                            type="button"
                            disabled={deletePending}
                            title="Edit Driver"
                            onClick={() => update(v)}
                            className="p-2 rounded-lg text-green-700 hover:bg-green-50 transition-colors disabled:opacity-50"
                            style={{ cursor: deletePending ? "not-allowed" : "pointer" }}
                        >
                            <SquarePen size={18} />
                        </button>

                        <button
                            type="button"
                            disabled={deletePending}
                            title="Delete Driver"
                            onClick={() => handleDeleteDriver(v._id)}
                            className="p-2 rounded-lg text-red-700 hover:bg-red-50 transition-colors disabled:opacity-50"
                            style={{ cursor: deletePending ? "not-allowed" : "pointer" }}
                        >
                            <Trash size={18} />
                        </button>
                    </div>
                )}
            </td>
        </tr>
    )
}

export default DriverCard