import SearchBar from "./SearchBar"
import MonthCalender from "./MonthCalender"
import ActionLoader from "./Loader/ActionLoader"
import ExcelDropDown from "./DropDown"
import { Button, Tooltip } from "antd"
import { Plus, Pencil, FileDown } from "lucide-react"

const Subnavbar = ({
    search,
    setSearch,
    ExportPending,
    openFileBox,
    ExportData,
    OpenForm,
    updateId,
    showcalender = false,
    SelectingCalender,
    name = "",
    DownloadSheet = false,
    showSearch = true
}) => {
    return (
        <div className="flex flex-col lg:flex-row justify-between items-center gap-x-5">

            <div className="w-full">
                {
                    showSearch && <SearchBar search={search} setSearch={setSearch} />
                }

            </div>

            <div className=" flex justify-end items-center py-2 gap-x-3">
                {
                    showcalender &&
                    <MonthCalender SelectingCalenderState={SelectingCalender} DownloadSheet={DownloadSheet} ExportData={ExportData} ExportPending={ExportPending} />
                }


                {name &&

                    <>

                        {ExportPending ?
                            <ActionLoader /> :
                            <ExcelDropDown fn1={openFileBox} fn2={ExportData} />
                        }

                        <div>
                            <Tooltip placement="topRight" title={updateId ? `Update ${name}` : `Add ${name}`}>
                                <Button
                                    type="primary"
                                    onClick={OpenForm}
                                    className="bg-blue-700 p-2 rounded-lg text-white cursor-pointer font-bold">
                                    {updateId ?
                                        <Pencil size={15} />
                                        :
                                        <Plus size={15} />
                                    }



                                </Button>
                            </Tooltip>


                        </div>
                    </>
                }




            </div>
        </div>
    )
}

export default Subnavbar
