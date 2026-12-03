import useRoute from "../hooks/Route";
import TripCard from "./TripCard";
import DataNotFound from "../../../components/NotFound";
import DataFetchingSpinner from "../../../components/Loader/DataFetchingSpinner";
import { useGetRoute, useAddRoute, useDeleteRoute, useUpdateRoute, useBulkAddRoute, useBulkGetRoute } from "../hooks/route.hooks";
import FileUploadPopup from "../../../components/FileUploadBox";
import routeExcelSample from "../../../../public/routeExcelSample.PNG";
import FileUploading from "../../../components/FileuploadingLoader";
import { Pagination } from "antd";
import Subnavbar from "../../../components/Subnavbar";

const TripHome = () => {

  const { register, errors, handleSubmit,
    openAddingBox, setOpenBox, Closing,
    updateId, setUpData,
    openFileBox,
    closeFileBox,
    openFilePopup,
    OpenForm
  } = useRoute();


  const { data, isPending, error, search, setSearch, currentPage, setCurrentPage, itemPerPage } = useGetRoute();
  const { createMutate, createPending } = useAddRoute();
  const { updateMutate, updatePending } = useUpdateRoute();
  const { deleteMutate, deletePending, deleteId } = useDeleteRoute();
  const { bulkMutate, bulkPending, excelFile, progress } = useBulkAddRoute();
  const { ExportData, ExportPending, ExportError } = useBulkGetRoute();



  // if (error) {
  //   return <div className="p-20">
  //     <ErrorComponent />
  //   </div>
  // }



  return (
    < div className="flex flex-col relative min-h-full items-center justify-center bg-[#f9fafb]  p-6 " >

      {/* header portion  */}

      <div className=" w-full">

        <Subnavbar
          search={search}
          setSearch={setSearch}
          ExportPending={ExportPending}
          openFileBox={openFileBox}
          ExportData={ExportData}
          OpenForm={OpenForm}
          updateId={updateId}
          name="Route"

        />




        {
          openAddingBox &&

          <form className="bg-white transition"
            onSubmit={handleSubmit(updateId ?
              (data) => updateMutate(data, { onSuccess: () => Closing() }) : (data) => createMutate(data, { onSuccess: () => Closing() })


            )}>

            <h1 className="px-5 font-bold text-2xl py-5">
              {updateId ? "Updating Route" : "Adding Route"}

            </h1>

            <div className=" grid grid-cols-7 pt-2 px-5 gap-5 rounded">

              {/* Enter Route  */}

              <div className="col-span-3" >


                <input
                  {...register("route", {
                    required: "* Route is Required",
                    maxLength: {
                      value: 50,
                      message: "* Maximum Length is 50"
                    },
                    minLength: {
                      value: 5,
                      message: "* Minimum Lenght is 5"
                    }
                  })}
                  type="text"

                  placeholder="Enter Route (for ex:Indore-Pithampur)"
                  className="border border-gray-400 p-3 outline-none rounded w-full " />

                {
                  errors.route &&
                  <p className="text-red-700 text-sm">  {errors.route.message} </p>
                }

              </div>

              {/* Enter Diesel */}

              <div>

                <input
                  type="number"
                  {...register("diesel", {
                    required: "* Diesel is required",
                    maxLength: {
                      value: 4,
                      message: "* Maximuum Diesel Length is 4"
                    }
                  })}

                  placeholder="Diesel"
                  className="border border-gray-400 p-3 outline-none rounded w-full"
                />

                {
                  errors.diesel &&
                  <p className="text-red-700 text-sm"> {errors.diesel.message} </p>
                }


              </div>



              {/* Enter Salary  */}


              <div>

                <input
                  type="number"
                  {
                  ...register("salary", {
                    required: "* Salary is Required",
                    maxLength: {
                      value: 5,
                      message: "Salary is too high please check"
                    }
                  })
                  }
                  placeholder="Salary"
                  className="border border-gray-400 p-3 outline-none rounded w-full " />

                {
                  errors.salary &&
                  <p className="text-red-700 text-sm"> {errors.salary.message} </p>
                }

              </div>



              {/* Enter Incentive  */}

              <div>

                <input type="number"

                  {...register("incentive", {
                    required: "* please provide incentive",
                    maxLength: {
                      value: 4,
                      message: "* please check incentive amount is too high"
                    }
                  })}

                  placeholder="Incentive" className="w-full border border-gray-400 p-3 outline-none rounded" />

                {
                  errors.incentive &&
                  <p className="text-red-700 text-sm"> {errors.incentive.message} </p>
                }
              </div>


              {/* Enter LateCharge  */}

              <div>

                <input
                  {...register("latecharge", {
                    required: "* Enter LateCharge",
                    maxLength: {
                      value: 4,
                      message: "* please check late charge is too much deducted"
                    }
                  })
                  }
                  type="number" placeholder="LateCharge"
                  className="border border-gray-400 p-3 outline-none w-full
              rounded" />

                {
                  errors.latecharge
                  &&
                  <p className="text-red-700 text-sm"> {errors.latecharge.message} </p>
                }


              </div>

            </div>

            <div className="flex justify-end px-5 ">
              <div className="flex gap-x-5 py-5">

                <button type="button" className="px-3 py-1 rounded  text-white font-semibold  bg-red-700" onClick={Closing}
                  disabled={createPending || updatePending || deletePending}
                  style={{
                    cursor: (createPending || updatePending || deletePending) ? "not-allowed" : "pointer"
                  }}

                >Cancel</button>


                <button type="submit" className="px-3 py-1 rounded  text-white font-semibold  bg-green-700" disabled={createPending || updatePending || deletePending}
                  style={{
                    cursor: (createPending || updatePending) ? "progress" : deletePending ? "not-allowed" : "pointer"
                  }}
                >

                  {(createPending || updatePending) ? "please wait" : updateId ? "Save" : "Submit"}
                </button>


              </div>
            </div>

          </form>

        }



      </div>



      <div className=" w-full">

        {
          isPending ? <div className="w-full h-96 flex justify-center items-center">
            <DataFetchingSpinner />
          </div>

            :
            (data && data.data.length > 0) ?

              <div className="overflow-x-auto rounded-2xl border border-slate-200  shadow-sm py-2">
                <table className="w-full text-left border-collapse mb-3">
                  <thead className="text-xs uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3">Sr no.</th>
                      <th className="px-4 py-3">Route</th>
                      <th className="px-4 py-3">Diesel</th>
                      <th className="px-4 py-3">Salary</th>
                      <th className="px-4 py-3">Incentive</th>
                      <th className="px-4 py-3">Late Charge</th>
                      <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.data?.map((r, index) => (
                      <TripCard key={r.id}
                        trip={r}
                        index={index}
                        handleDelete={deleteMutate}
                        update={setUpData}
                        updatePending={updatePending}
                        createPending={createPending}
                        deletePending={deletePending}
                        deleteId={deleteId}
                      />
                    ))}
                  </tbody>
                </table>

                <Pagination align="center" defaultCurrent={currentPage} pageSize={itemPerPage}
                  total={data?.total}
                  showSizeChanger={false}
                  onChange={(key) => setCurrentPage(key)}

                />


              </div>

              // <div className="flex flex-col gap-y-5">

              //   <div className="py-5 grid grid-cols-1 lg:grid-cols-4 gap-3  w-full">
              //     {
              //       data.data.map(r => (
              //         <TripCard key={r.id}
              //           trip={r}
              //           handleDelete={deleteMutate}
              //           update={setUpData}
              //           updatePending={updatePending}
              //           createPending={createPending}
              //           deletePending={deletePending}
              //           deleteId={deleteId}
              //         />

              //       ))
              //     }

              //   </div>

              //   {/* <Pagination /> */}









              // </div>
              :
              <DataNotFound />

        }

      </div>


      {bulkPending && (
        <div className="absolute  z-50 opacity-90  w-full min-h-full flex justify-center py-5 ">
          <FileUploading file={excelFile} progress={progress} />
        </div>
      )}

      {openFilePopup && (
        <div className="absolute  z-50 opacity-90  w-full min-h-full flex justify-center py-5 ">
          <FileUploadPopup onClose={closeFileBox} filesrc={routeExcelSample}
            onUpload={bulkMutate}
          />
        </div>
      )}


    </div>

  );
}


export default TripHome
























