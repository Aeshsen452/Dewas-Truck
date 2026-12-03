import SearchBar from "./SearchBar"
import MonthCalender from "./MonthCalender"
import ActionLoader from "./Loader/ActionLoader"
import ExcelDropDown from "./DropDown"

const Subnavbar = ({
    search,
    setSearch,
    ExportPending,
    openFileBox,
    ExportData,
    OpenForm,
    updateId,
    calender = false,
    name
}) => {
    return (
        <div className="flex flex-col lg:flex-row justify-between items-center  gap-x-5 ">

            <div className="lg:flex-1 w-full">
                <SearchBar search={search} setSearch={setSearch} />
            </div>

            <div className="flex-1 flex justify-end items-center py-2 gap-x-5">
                {
                    calender && <div>
                        <MonthCalender calender={calender} SelectingCalender={SelectingCalender} type="date" />
                    </div>
                }




                {ExportPending ?
                    <ActionLoader /> :
                    <ExcelDropDown fn1={openFileBox} fn2={ExportData} />
                }

                <div>
                    <button
                        onClick={OpenForm}
                        className="bg-blue-700 p-2 rounded-lg text-white cursor-pointer font-bold">
                        {updateId ? `Update ${name}` : `Add ${name}`}
                    </button>

                </div>

            </div>
        </div>
    )
}

export default Subnavbar
