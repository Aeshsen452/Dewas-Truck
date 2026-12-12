
import DriverSelectCard from "./DriverSelectCard";
import MonthCalender from "../../../components/MonthCalender";
import { useGetDashBoardData, useGetMonthlySalary } from "../hooks/TanStakApi.hook";
import DataFetchingSpinner from "../../../components/Loader/DataFetchingSpinner";
import DriverTree from "./Tree";
import NoDriverSelected from "./NoDriverSelected";
import Summary from "./Summary";
import DriverCard from "./DriverCards";
import DataNotFound from "../../../components/NotFound";
import { useSelector } from "react-redux";
import SearchBar from "../../../components/SearchBar";
import { Pagination, Tooltip } from "antd";
import { FileDown } from "lucide-react"
import { SelectingCalender } from "../state/dash.Slice";
import Subnavbar from "../../../components/Subnavbar";


export default function DriverDashboard() {


    const { selectedDriver, calender } = useSelector((state) => state.dash);
    const { data, isPending, error, setSearch, search, currentPage,
        setCurrentPage,
        itemPerPage
    } = useGetDashBoardData();

    const { ExportData, ExportPending } = useGetMonthlySalary()



    // if (isPending) {
    //     return <Preloader />
    // }

    return (
        <div className=" bg-gray-50 p-3">
            {/* Header */}

            <Subnavbar
                search={search}
                setSearch={setSearch}
                showcalender="true"
                SelectingCalender={SelectingCalender}
                DownloadSheet={!selectedDriver && calender && data && data.data.length > 0}
                ExportData={ExportData}
                ExportPending={ExportPending}
                showSearch={!selectedDriver && data && data.data.length > 0}
            />


            <main className="flex flex-col lg:flex-row items-start justify-start gap-4 px-3 py-2 w-full relative">
                {/* Sidebar */}
                <aside className="w-full lg:w-3/12 space-y-5">
                    <DriverSelectCard />
                    {selectedDriver && data?.data?.length > 0 && (
                        <Summary data={data.data} />
                    )}
                </aside>

                {/* Main Content */}
                <section className="w-full lg:w-9/12 max-h-screen overflow-y-auto">



                    {
                        isPending ?
                            <div className="w-full h-[50vh] flex justify-center items-center">

                                <DataFetchingSpinner />
                            </div>

                            :

                            selectedDriver && data && data.data.length > 0 ?
                                <>
                                    <h1 className='p-2 font-medium text-center text-base'>{selectedDriver}</h1>
                                    <div className="flex flex-col gap-3">
                                        {
                                            data.data.map((driver, index) => (
                                                <DriverTree key={index} data={driver} />
                                            ))
                                        }

                                    </div>
                                </>
                                :
                                data && data?.data?.length > 0 ?

                                    <>

                                        <div className="grid gap-5 my-3">

                                            {
                                                data.data.map((d, index) => (
                                                    <DriverCard key={index} data={d} />
                                                ))
                                            }

                                        </div>

                                        {data.total > itemPerPage &&
                                            <Pagination
                                                pageSize={itemPerPage}
                                                total={data.total}
                                                defaultCurrent={currentPage}
                                                showSizeChanger={false}
                                                align="center"
                                                onChange={(key) => setCurrentPage(key)}

                                            />
                                        }
                                    </>

                                    : <DataNotFound />

                    }
                </section>
            </main>







        </div>
    );
}







