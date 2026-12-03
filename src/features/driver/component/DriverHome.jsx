import DataNotFound from "../../../components/NotFound";
import DriverCard from "./Card";
import useDriverHook from "../hooks/driver.hooks"
import DataFetchingSpinner from "../../../components/Loader/DataFetchingSpinner";
import { useAddDriver, useGetDriver, useDeleteDriver, useUpdateDriver, useBulkAddDriver, useBulkExport } from "../hooks/api.hooks";
import FileUploadPopup from "../../../components/FileUploadBox";
import driverExcelSample from "../../../../public/driverExcelSample.PNG"
import FileUploading from "../../../components/FileuploadingLoader";
import ErrorComponent from "../../../components/ErrorMessage";
import { Pagination } from "antd";
import Subnavbar from "../../../components/Subnavbar";


const DriverHome = () => {

    // calling the state and functions from custom hooks 

    const {

        // Rhf fn and state 
        register, handleSubmit, errors,
        openFilePopup, openFileBox, closeFileBox,
        //    update or add form and functions 
        open, OpenForm, CloseForm,
        // actions button function 
        SetUpdatedData, updatedId,

    } = useDriverHook();

    const { data, isPending, isError, search, setSearch, currentPage, setCurrentPage, itemPerPage } = useGetDriver();
    const { deleteMuate, deletePending, deleteId } = useDeleteDriver();
    const { updateMutate, updatePending } = useUpdateDriver();
    const { CreateMuate, createPending } = useAddDriver();
    const { mutate: bulkAddDriver, isPending: bulkPending, progress, excelFile } = useBulkAddDriver();
    const { ExportData, ExportPending } = useBulkExport();


    if (isError) {
        return <div className="p-20">
            <ErrorComponent />
        </div>
    }




    return (
        < div className="flex flex-col relative min-h-full items-center justify-center bg-[#f9fafb] p-6 " >


            {/* Header portion  */}

            < div className=" w-full" >
                <Subnavbar
                    search={search}
                    setSearch={setSearch}
                    ExportPending={ExportPending}
                    openFileBox={openFileBox}
                    ExportData={ExportData}
                    OpenForm={OpenForm}
                    updateId={updatedId}
                    name="Driver"

                />




                {/* Add and Update driver Form  */}
                {
                    open &&
                    <form className="bg-white transition py-5 "
                        onSubmit=
                        {handleSubmit

                            (updatedId ? (data) => {
                                updateMutate(data, {
                                    onSuccess: () => {
                                        CloseForm()
                                    }
                                })
                            } : (data) => {
                                CreateMuate(data, {
                                    onSuccess: () => {
                                        CloseForm()
                                    }
                                })
                            }

                            )

                        }
                    >



                        <div className=" grid grid-cols-2 pt-2 px-5 gap-5 rounded">

                            {/* Enter Driver Name  */}

                            <div className="" >

                                <input
                                    {...register("driverName", {
                                        required: "* Driver Name  is Required",
                                        maxLength: {
                                            value: 30,
                                            message: "* Maximum Length is 30"
                                        },
                                        minLength: {
                                            value: 3,
                                            message: "* Minimum Lenght is 3"
                                        }
                                    })}
                                    type="text"

                                    placeholder="Enter Driver Name"
                                    className="border border-gray-400 p-3 outline-none rounded w-full " />

                                {
                                    errors.driverName &&
                                    <p className="text-red-700 text-sm">  {errors.driverName.message} </p>
                                }

                            </div>


                            {/* Enter Driver Number  */}

                            <div className="" >

                                <input
                                    {...register("driverNumber", {
                                        required: "* Driver Number  is Required",
                                        maxLength: {
                                            value: 10,
                                            message: "* Maximum Length is 10"
                                        },
                                        minLength: {
                                            value: 10,
                                            message: "* Minimum Length is 10"
                                        }
                                    })}
                                    type="number"

                                    placeholder="Enter Driver Mobile Number"
                                    className="border border-gray-400 p-3 outline-none rounded w-full " />

                                {
                                    errors.driverNumber &&
                                    <p className="text-red-700 text-sm">  {errors.driverNumber.message} </p>
                                }

                            </div>


                        </div>

                        <div className="flex justify-end px-5 ">
                            <div className="flex gap-x-5 py-5">
                                <button type="button" className="px-3 py-1 rounded  text-white font-semibold cursor-pointer bg-red-700"
                                    onClick={CloseForm}
                                >Cancel</button>
                                <button type="submit" className="px-3 py-1 rounded  text-white font-semibold cursor-pointer bg-green-700">

                                    {updatedId ? "Save" : "Submit"}




                                </button>
                            </div>
                        </div>

                    </form>
                }




            </div>













            {/* data display portion  */}
            <div div className=" w-full h-full" >

                {
                    isPending ? <div className="w-full h-[80vh] flex justify-center items-center">
                        <DataFetchingSpinner />
                    </div> :

                        (data && data.data.length > 0) ?





                            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm py-2">
                                <table className="w-full text-left border-collapse mb-3">
                                    <thead className=" text-gray-700 text-xs uppercase tracking-wider border-b border-gray-200">
                                        <tr>
                                            <th className="px-4 py-3">sr no.</th>
                                            <th className="px-4 py-3">Driver Name</th>
                                            <th className="px-4 py-3">Phone Number</th>
                                            <th className="px-4 py-3 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.data?.map((v, index) => (
                                            <DriverCard v={v} key={v._id}
                                                index={index}
                                                handleDeleteDriver={deleteMuate}
                                                update={SetUpdatedData}
                                                deleteId={deleteId}
                                                deletePending={deletePending}
                                            />

                                        ))}
                                    </tbody>





                                </table>
                                <Pagination align="center" defaultCurrent={currentPage}
                                    total={data.total} pageSize={itemPerPage}
                                    showSizeChanger={false}
                                    onChange={(key) => setCurrentPage(key)} />
                            </div>










                            // when no data found  
                            :
                            <DataNotFound />

                }



            </div >


            {bulkPending && (
                <div className="absolute  z-50 opacity-90  w-full min-h-full flex justify-center py-5 ">
                    <FileUploading file={excelFile} progress={progress} />
                </div>
            )}

            {openFilePopup && (
                <div className="absolute  z-50 opacity-90  w-full min-h-full flex justify-center py-5 ">
                    <FileUploadPopup onClose={closeFileBox} filesrc={driverExcelSample} onUpload={(file) => bulkAddDriver({ file })} />
                </div>
            )}



        </div >
    )
}

export default DriverHome





