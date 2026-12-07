import SearchBar from "./SearchBar"
import MonthCalender from "./MonthCalender"
import ActionLoader from "./Loader/ActionLoader"
import ExcelDropDown from "./DropDown"
import { Button, Tooltip } from "antd"
import { Plus, Pencil } from "lucide-react"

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
    name,
}) => {
    return (
        <div className="flex flex-col lg:flex-row justify-between items-center  gap-x-5">

            <div className="lg:flex-1 w-full">
                <SearchBar search={search} setSearch={setSearch} />
            </div>

            <div className="flex-1 flex justify-end items-center py-2 gap-x-3">
                {
                    showcalender &&
                    <div>
                        <MonthCalender SelectingCalenderState={SelectingCalender} />
                    </div>
                }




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

            </div>
        </div>
    )
}

export default Subnavbar
