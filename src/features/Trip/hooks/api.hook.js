import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getTripApi, addTripApi, deleteTripApi, updateTripApi, bulkTripApi, bulkExportTripApi } from "../api/trip.api"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { useSelector } from "react-redux"


export const useGetTrip = () => {
    const [search, setSearch] = useState("")
    const [debounce, setDebounce] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemPerPage = 20;
    const { calender } = useSelector((state) => state.trip)

    useEffect(() => {
        let Timer = setTimeout(() => {
            setCurrentPage(1)
            setDebounce(search)
        }, 1000)

        return () => clearTimeout(Timer)
    }, [search])

    const url = debounce.trim() || currentPage || calender ? `/trip?search=${debounce}&&skip=${itemPerPage * (currentPage - 1)}&&limit=${itemPerPage}&&calender=${calender}` : `/trip`
    const { data, isPending, error } = useQuery({
        queryKey: ["trip", debounce, currentPage, calender],
        queryFn: () => getTripApi(url),
        staleTime: 50000
    })

    return {
        data, isPending, error, search, setSearch, itemPerPage, currentPage, setCurrentPage
    }

}

export const useAddTrip = () => {
    const queryClient = useQueryClient();
    const { mutate, isPending } = useMutation({
        mutationFn: addTripApi,
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries({
                queryKey: ["trip"]
            })
        },
        onError: (error) => {
            toast.error(error?.response?.data.message || "Something went wrong");
        }
    })

    return {
        createMutate: mutate,
        createPending: isPending
    }
}

export const useDeletTrip = () => {
    const queryClient = useQueryClient();
    const [deleteId, setDeleteId] = useState(null);

    const { mutate, isPending } = useMutation({
        mutationFn: deleteTripApi,
        onMutate: (id) => setDeleteId(id),
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries({
                queryKey: ["trip"]
            })
        },
        onError: (error) => {
            toast.error(error?.response?.data?.message || "something went wrong");
        },
        onSettled: () => setDeleteId(null)
    })

    return {
        deleteMutate: mutate,
        deletePending: isPending,
        deleteId
    }


}

export const useUpdateTrip = () => {
    const queryClient = useQueryClient();
    const { mutate, isPending } = useMutation({
        mutationFn: updateTripApi,
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries({
                queryKey: ["trip"]
            })
        },
        onError: (error) => {
            toast.error(error?.response?.data?.message || "something went wrong")
        }
    })

    return {
        updateMutate: mutate,
        updatePending: isPending
    }
}

export const useBulkAddTrip = () => {
    const queryClient = useQueryClient();
    const [progress, setProgress] = useState(0);
    const [excelFile, setExcelFile] = useState(null);

    const { mutate, isPending, error } = useMutation({
        mutationFn: (file) => bulkTripApi(file, setProgress),
        onMutate: (file) => setExcelFile(file),
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries({
                queryKey: ["trip"]
            })
        },
        onError: (error) => {
            toast.error(error?.response?.data?.message || "something went wrong");
        },
        onSettled: () => {
            setExcelFile(null);
            setProgress(0)
        }
    })

    return {
        bulkAddTrip: mutate,
        bulkPending: isPending,
        bulkError: error,
        progress,
        excelFile,
    }

}

export const useExportBulkTrip = () => {
    const { calender } = useSelector((state) => state.trip)
    const { mutate, isPending } = useMutation({
        mutationFn: () => bulkExportTripApi(`/trip/bulk?calender=${calender}`),
        onSuccess: (blob) => {
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "Trip.xlsx";
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
            toast.success("Excel file downloaded successfully!")
        },
        onError: (error) => {
            toast.error(error.response?.data.message || "Failed to downold excel file");
        },

    })

    return {
        ExportData: mutate,
        ExportPending: isPending,
    }
}