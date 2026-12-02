import useTripHook from "../hooks/triphooks"
import { Menu, Search, Upload, Download, ArrowBigUpDash } from "lucide-react";
import DataNotFound from "../../../components/NotFound";
import DataFetchingSpinner from "../../../components/Loader/DataFetchingSpinner";
import TripCard from "./tripCard";
import SearchBar from "../../../components/SearchBar";
import { useGetTrip, useAddTrip, useDeletTrip, useUpdateTrip, useBulkAddTrip, useExportBulkTrip } from "../hooks/api.hook";
import { useGetDriver } from "../../driver/hooks/api.hooks";
import { useGetVehicle } from "../../vehicles/hooks/api.hooks";
import { useGetRoute } from "../../triproute/hooks/route.hooks";
import DataSpinner from "../../../components/Loader/DataSpinner";
import FileUploading from "../../../components/FileuploadingLoader";
import FileUploadPopup from "../../../components/FileUploadBox";
import tripExcelSample from "../../../../public/tripExcelSample.PNG";
import Scroll from "../../../components/Scoll";
import ErrorComponent from "../../../components/ErrorMessage";
import VehicleCard from "./tripShortCard";
import useModal from "../../../components/Modal/Modal";
import { Pagination } from "antd";
import ActionLoader from "../../../components/Loader/ActionLoader";
import ErrorResult from "../../../components/ResultMessageBox/ErrorResult";
import { useEffect } from "react";
import TripTable from "./tripCard";
import MonthCalender from "../../../components/MonthCalender";
import { SelectingCalender } from "../state/trip.state";
import { useSelector } from "react-redux";


const TripHome = () => {

  const {
    open,
    OpenForm,
    CloseForm,
    handleSubmit,
    errors,
    register,
    closeExcelBox,
    OpenExcelBox,
    ExcelDataBox,
    closeFileBox,
    openFileBox,
    openFilePopup,
    handleSetUpdate,
    updateId,
    enableTouching,
    setViewData,
    viewData,
    watch
  } = useTripHook();

  //  Trip fetching data  
  const { data, isPending, error, setSearch, search, itemPerPage, currentPage, setCurrentPage } = useGetTrip();

  const { createMutate, createPending } = useAddTrip();
  const { deleteMutate, deletePending, deleteId } = useDeletTrip();
  const { updateMutate, updatePending } = useUpdateTrip();

  // Driver fetching data 
  const { data: driverData, isPending: driverPending, error: driverError, setSearch: DriverSetSearch } = useGetDriver(100)

  // vehicleNumber fetching data

  const { data: vehicleData, isPending: vehiclePending, error: vehicleError, setSearch: VehicleSetSearch } = useGetVehicle(100);

  // Route fetching data 

  const { data: routeData, isPending: routePending, error: routeError, setSearch: RouteSetSearch } = useGetRoute(100);

  const { bulkAddTrip, bulkPending, bulkError, progress, excelFile } = useBulkAddTrip();

  const { contextHolder, handleClick } = useModal();

  const { ExportData, ExportPending } = useExportBulkTrip();

  const { calender } = useSelector((state) => state.trip)


  const driverNamePlaced = watch("driverName");
  const VehiclesNamePlaced = watch("vehicleNumber")
  const routeNamePlaced = watch("route")

  useEffect(() => {
    if (driverNamePlaced) {
      DriverSetSearch(driverNamePlaced);
    }
  }, [driverNamePlaced]);

  useEffect(() => {
    if (VehiclesNamePlaced) {
      VehicleSetSearch(VehiclesNamePlaced);
    }
  }, [VehiclesNamePlaced]);

  useEffect(() => {
    if (routeNamePlaced) {
      RouteSetSearch(routeNamePlaced);
    }
  }, [routeNamePlaced]);



  if (error) {
    return <div className="p-20">
      <ErrorComponent />
    </div>
  }



  // main 

  return (
    < div className="flex flex-col relative min-h-full items-center justify-center bg-slate-100 p-6 " >

      {contextHolder}

      {/* header portion  */}
      <div className=" w-full" onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-col lg:flex-row justify-between items-center  gap-x-5  relative">

          <div className="lg:flex-1 w-full">
            <SearchBar search={search} setSearch={setSearch} />
          </div>

          <div className="flex-1 lg:flex justify-end items-center p-3 gap-x-5 hidden  relative">


            <div className='relative w-20 flex justify-end  h-16 '
              onMouseEnter={OpenExcelBox}
              onMouseLeave={closeExcelBox}
            >


              <button className='cursor-pointer'>
                <Menu size={20} className='text-gray-500' />
              </button>



              {ExcelDataBox &&

                <div className='w-24 h-20 bg-white border border-gray-400 flex flex-col gap-y-2 justify-center items-center absolute top-5 right-7 rounded-b-xl rounded-tl-3xl p-5'
                >
                  <button className='hover:font-bold text-sm  hover:border-b-2 hover:border-blue-700 cursor-pointer flex justify-center items-center gap-x-2' onClick={openFileBox}>Import <Upload size={15} /></button>

                  <button className='hover:font-bold text-sm  hover:border-b-2 hover:border-blue-700 cursor-pointer flex justify-center items-center gap-x-2' onClick={ExportData}>

                    {ExportPending ? <ActionLoader /> :
                      <>  Export <Download size={15} />    </>

                    }

                  </button>


                </div>
              }

            </div>



            <div>
              <button
                onClick={OpenForm}
                className="bg-blue-700 p-2 rounded-lg text-white cursor-pointer font-bold">

                {updateId ? "Update Trip" : " Add Trip"}

              </button>



            </div>




          </div>


        </div>



        {
          open &&
          <form
            onClick={(e) => e.stopPropagation()}

            className="bg-white transition"
            onSubmit={handleSubmit(updateId ?
              (data) => updateMutate(data, {
                onSuccess: () => CloseForm()
              }) :
              (data) => createMutate(data, {
                onSuccess: () => CloseForm()
              })
            )}
          >


            {/* RPS DRIVER , VEHICLE ,  */}

            <h1 className="px-5 font-bold  py-5">

              Trip
            </h1>

            <div className=" grid grid-cols-3 pt-2 px-5 gap-5 rounded">


              {/* Date  */}

              <div className="" >

                <input
                  {...register("date", {
                    required: "* Date is Required",

                  })}
                  type="date"
                  className="border border-gray-400 p-3 outline-none rounded w-full " />

                {
                  errors.date &&
                  <p className="text-red-700 text-sm">  {errors.date.message} </p>
                }

              </div>


              {/* Rps  */}

              <div className="" >

                <input
                  {...register("rps", {
                    required: "* RPS Number is Required",
                    maxLength: {
                      value: 10,
                      message: "* Maximum Length is 10"
                    },
                    minLength: {
                      value: 5,
                      message: "* Minimum Length is 5"
                    }
                  })}
                  type="number"

                  placeholder="Enter RPS Number (ex: 800****)"
                  className="border border-gray-400 p-3 outline-none rounded w-full " />

                {
                  errors.rps &&
                  <p className="text-red-700 text-sm">  {errors.rps.message} </p>
                }

              </div>


              {/* Driver Name  */}
              {/* {driverPending ?

                <div className="w-full  flex justify-center items-center">
                  <DataSpinner />
                </div>
                : driverData && driverData?.data.length > 0 ?
                  <div className="" >


                    <input
                      {...register("driverName", {
                        required: "* Driver Name is Required",
                        maxLength: {
                          value: 50,
                          message: "* Maximum Length is 50"
                        },
                        minLength: {
                          value: 2,
                          message: "* Minimum Lenght is 2"
                        }
                      })}
                      type="text"
                      list='driver'
                      placeholder="Enter Driver Name"
                      className="border border-gray-400 p-3 outline-none rounded w-full " />



                    <datalist id="driver">
                      {driverData?.data.map((d) => (
                        <option key={d.driverName} value={d.driverName}>
                          {d.driverName}
                        </option>
                      ))}
                    </datalist>



                    {
                      errors.driverName &&
                      <p className="text-red-700 text-sm">  {errors.driverName.message} </p>
                    }

                  </div>
                  :
                  <></>


              } */}



              <div className="" >


                <input
                  {...register("driverName", {
                    required: "* Driver Name is Required",
                    maxLength: {
                      value: 50,
                      message: "* Maximum Length is 50"
                    },
                    minLength: {
                      value: 2,
                      message: "* Minimum Lenght is 2"
                    }
                  })}
                  type="text"
                  list='driver'
                  placeholder="Enter Driver Name"
                  className="border border-gray-400 p-3 outline-none rounded w-full " />



                <datalist id="driver">
                  {driverData && driverData.data.length > 0 && driverData?.data.map((d) => (
                    <option key={d.driverName} value={d.driverName}>
                      {d.driverName}
                    </option>

                    ||
                    <option value=""> No Driver found </option>
                  ))}
                </datalist>



                {
                  errors.driverName &&
                  <p className="text-red-700 text-sm">  {errors.driverName.message} </p>
                }

              </div>


              {/* Vehicle Number  */}

              {/* {vehiclePending ?
                <div className="w-full flex justify-center items-center">
                  <DataSpinner />
                </div>
                : vehicleData && vehicleData?.data.length > 0 ?

                  <div className="" >


                    <input
                      {...register("vehicleNumber", {
                        required: "* Vehicle Number is Required",
                        maxLength: {
                          value: 30,
                          message: "* Maximum Length is 30"
                        },
                        minLength: {
                          value: 5,
                          message: "* Minimum Lenght is 5"
                        }
                      })}
                      type="text"
                      list='vehicles'
                      placeholder="Enter Vehicle Number (ex: MP 09 AB 1234)"
                      className="border border-gray-400 p-3 outline-none rounded w-full " />



                    <datalist id='vehicles'

                      className='border border-amber-900 p-2 rounded w-full'>

                      {
                        vehicleData?.data.map((v) => (<option value={v.vehicleNumber}> {v.vehicleNumber} </option>))
                      }
                    </datalist>



                    {
                      errors.vehicleNumber &&
                      <p className="text-red-700 text-sm">  {errors.vehicleNumber.message} </p>
                    }

                  </div>

                  :
                  <></>

              } */}


              <div className="" >


                <input
                  {...register("vehicleNumber", {
                    required: "* Vehicle Number is Required",
                    maxLength: {
                      value: 30,
                      message: "* Maximum Length is 30"
                    },
                    minLength: {
                      value: 5,
                      message: "* Minimum Lenght is 5"
                    }
                  })}
                  type="text"
                  list='vehicles'
                  placeholder="Enter Vehicle Number (ex: MP 09 AB 1234)"
                  className="border border-gray-400 p-3 outline-none rounded w-full " />



                <datalist id='vehicles'

                  className='border border-amber-900 p-2 rounded w-full'>

                  {
                    vehicleData && vehicleData?.data.length > 0 && vehicleData?.data.map((v) => (<option value={v.vehicleNumber}> {v.vehicleNumber} </option>))
                    ||
                    <option value=""> No vehicle found </option>
                  }
                </datalist>



                {
                  errors.vehicleNumber &&
                  <p className="text-red-700 text-sm">  {errors.vehicleNumber.message} </p>
                }

              </div>

              {/* Route  */}


              {/* {routePending ?
                <div className="w-full flex justify-center items-center h-12">
                  <DataSpinner />
                </div>
                : routeData && routeData?.data?.length > 0 ?
                  <div className="" >


                    <input
                      {...register("route", {
                        required: "* Route Number is Required",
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
                      list='route'
                      placeholder="ex. Indore-Pithampur"
                      className="border border-gray-400 p-3 outline-none rounded w-full " />



                    <datalist id='route'

                      className='border border-amber-900 p-2 rounded w-full'>

                      {
                        routeData?.data.map((r) => (<option value={r.route}> {r.route} </option>))
                      }
                    </datalist>



                    {
                      errors.route &&
                      <p className="text-red-700 text-sm">  {errors.route.message} </p>
                    }

                  </div>
                  :
                  <></>
              } */}

              <div className="" >


                <input
                  {...register("route", {
                    required: "* Route  is Required",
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
                  list='route'
                  placeholder="ex. Indore-Pithampur"
                  className="border border-gray-400 p-3 outline-none rounded w-full " />



                <datalist id='route'

                  className='border border-amber-900 p-2 rounded w-full'>

                  {
                    routeData && routeData?.data.length > 0 && routeData?.data.map((r) => (<option value={r.route}> {r.route} </option>))

                  }
                </datalist>



                {
                  errors.route &&
                  <p className="text-red-700 text-sm">  {errors.route.message} </p>
                }

              </div>

            </div>


            {/* Time Input  */}

            <div className=" grid grid-cols-3 pt-2 px-5 gap-5 rounded">


              {/* Dispatch Time (gadi kab nikli) */}

              <div className="" >
                <p className="flex justify-center py-2">Dispatch Time</p>

                <input
                  {...register("dispatchTime", {
                    required: "* Dispatch Time is Required",

                  })}
                  type="datetime-local"
                  className="border border-gray-400 p-3 outline-none rounded w-full " />

                {
                  errors.dispatchTime &&
                  <p className="text-red-700 text-sm">  {errors.dispatchTime.message} </p>
                }

              </div>


              {/* In Time (means gadi kab pauchi)  */}

              <div className="" >
                <p className="flex justify-center py-2">In Time</p>

                <input
                  {...register("inTime")}
                  type="datetime-local"
                  className="border border-gray-400 p-3 outline-none rounded w-full " />



              </div>

              {/* Given Time and mintues in hour */}

              <div className="" >
                <p className="flex justify-center py-2">Given Time </p>

                <div className="flex gap-x-2">

                  <div>
                    <input
                      {...register("givenHour", {
                        required: "* Given Hour is Required",
                        maxLength: {
                          value: 3,
                          message: "maximum 999 hours allowed "
                        }

                      })}
                      placeholder="Enter Hours"
                      type="number"
                      className="border border-gray-400 p-3 outline-none rounded w-full " />

                    {
                      errors.givenHour &&
                      <p className="text-red-700 text-sm">  {errors.givenHour.message} </p>
                    }
                  </div>

                  <div>
                    <input
                      {...register("givenMinutes", {
                        required: "* Given Minutes is Required",
                        maxLength: {
                          value: 2,
                          message: "allowed 60 minutes"
                        }

                      })}
                      placeholder="Enter Minutes"
                      type="number"
                      className="border border-gray-400 p-3 outline-none rounded w-full " />

                    {
                      errors.givenMinutes &&
                      <p className="text-red-700 text-sm">  {errors.givenMinutes.message} </p>
                    }
                  </div>





                </div>



              </div>


            </div>


            {/* Loading Time Inputs And Touching points   */}

            {enableTouching &&

              <div>

                {/* Touching Points  */}

                <div className=" grid pt-2 px-5 gap-5 rounded">



                  <div className="" >
                    <p className="flex justify-center py-2">Touching Point</p>

                    <input
                      {...register("touchingPoint", {
                        required: "Touching Point is required",
                        maxLength: {
                          value: 50,
                          message: "maximum 50 character are allowed"
                        }

                      })}
                      type="text"
                      className="border border-gray-400 p-3 outline-none rounded w-full " />

                    {
                      errors.touchingPoint &&
                      <p className="text-red-700 text-sm">  {errors.touchingPoint.message} </p>
                    }

                  </div>




                </div>



                {/* Loaded and unloaded  */}

                <div className=" grid grid-cols-3 pt-2 px-5 gap-5 rounded">


                  {/*Unload Loading Time  */}

                  <div className="" >
                    <p className="flex justify-center py-2">UnLoad Time</p>

                    <input
                      {...register("unloadTime")}
                      type="datetime-local"
                      className="border border-gray-400 p-3 outline-none rounded w-full " />



                  </div>



                  {/*load Loading Time  */}
                  <div className="" >
                    <p className="flex justify-center py-2">Load Time</p>

                    <input
                      {...register("loadTime")}
                      type="datetime-local"
                      className="border border-gray-400 p-3 outline-none rounded w-full " />



                  </div>

                  {/* Given Loaded and unloaded Time in hour and minutes*/}

                  <div className="" >
                    <p className="flex justify-center py-2">Given Unloaded & Loaded Time </p>

                    <div className="flex gap-x-2">

                      <div>
                        <input
                          {...register("loadhour", {
                            required: "* Loaded Hour is Required",
                            maxLength: {
                              value: 3,
                              message: "maximum 999 hours allowed "
                            }

                          })}
                          placeholder="Enter Hours"
                          type="number"
                          className="border border-gray-400 p-3 outline-none rounded w-full " />

                        {
                          errors.loadhour &&
                          <p className="text-red-700 text-sm">  {errors.loadhour.message} </p>
                        }
                      </div>

                      <div>
                        <input
                          {...register("loadminute", {
                            required: "* Loaded Minutes is Required",
                            maxLength: {
                              value: 2,
                              message: "allowed 60 minutes"
                            }

                          })}
                          placeholder="Enter Minutes"
                          type="number"
                          className="border border-gray-400 p-3 outline-none rounded w-full " />

                        {
                          errors.loadminute &&
                          <p className="text-red-700 text-sm">  {errors.loadminute.message} </p>
                        }
                      </div>





                    </div>



                  </div>


                </div>

              </div>
            }

            {/* remark and refunded amount  */}

            <div className=" grid grid-cols-3 pt-2 px-5 gap-5 rounded">


              {/* reamrk  */}

              <div className=" col-span-2" >

                <textarea
                  rows={5}
                  {...register("remark", {
                    maxLength: {
                      value: 500,
                      message: "maximum 500 character are allowed"
                    }

                  })}
                  placeholder="Enter remark ---> "
                  className="border border-gray-400 p-3 outline-none rounded w-full " />

                {
                  errors.remark &&
                  <p className="text-red-700 text-sm">  {errors.remark.message} </p>
                }

              </div>

              {/* Amount to be refunded  */}
              <div className="" >
                <p className="flex justify-center py-2">amount to be refunded if applicable</p>

                <input
                  {...register("refundedamount", {
                    maxLength: {
                      value: 4,
                      message: "please check amount is too high max:9999 refunded"
                    }

                  })}
                  type="number"
                  className="border border-gray-400 p-3 outline-none rounded w-full " />

                {
                  errors.refundedamount &&
                  <p className="text-red-700 text-sm">  {errors.refundedamount.message} </p>
                }

              </div>




            </div>


            <div className="flex justify-end px-5 ">
              <div className="flex gap-x-5 py-5">
                <button type="button" className="px-3 py-1 rounded  text-white font-semibold cursor-pointer bg-red-700"
                  onClick={CloseForm}
                >Cancel</button>
                <button type="submit" className="px-3 py-1 rounded  text-white font-semibold cursor-pointer bg-green-700">

                  {updateId ? "Save" : "Submit"}


                </button>
              </div>
            </div>

          </form>
        }




      </div>
      <MonthCalender calender={calender} SelectingCalender={SelectingCalender} />



      {/* data display portion  */}
      <div div className=" w-full" >


        {

          isPending || updatePending || createPending ?
            <div className="w-full h-[80vh] flex justify-center items-center">
              <DataFetchingSpinner />
            </div>

            :
            data.data.length > 0 ?
              <>


                <TripTable
                  data={data?.data}
                  handleSetUpdate={handleSetUpdate}
                />



                <Pagination pageSize={itemPerPage}
                  defaultCurrent={currentPage}
                  total={data.total}
                  onChange={(key) => setCurrentPage(key)}
                  align="center"
                  showSizeChanger={false}
                />


              </>
              :

              <DataNotFound
                title="No Entry for Today"
                desc="Please add today's entry to display."
              />



          // (data && data?.data.length) > 0 ?

          //   <div className="flex flex-col gap-y-5">
          //     {/* // cards display here   */}
          //     <div className="py-5 grid lg:grid-cols-4  gap-3  w-full">

          //       {data?.data.map((t) =>

          //         <VehicleCard
          //           key={t._id}
          //           handleDelete={deleteMutate}
          //           deletePending={deletePending}
          //           deleteId={deleteId}
          //           handleSetUpdate={handleSetUpdate}
          //           onView={handleClick}

          //           data={t} />

          //       )}

          //     </div>

          //     {/* scroll to top button  */}

          //     <Pagination pageSize={itemPerPage}
          //       defaultCurrent={currentPage}
          //       total={data.total}
          //       onChange={(key) => setCurrentPage(key)}
          //       align="center"
          //       showSizeChanger={false}
          //     />
          //     <Scroll />

          //   </div>
          //   :
          //   <DataNotFound />

        }

      </div >





      {bulkPending && (
        <div className="absolute  z-50 opacity-90  w-full min-h-full flex justify-center py-5 " onClick={(e) => e.stopPropagation()}>
          <FileUploading file={excelFile} progress={progress} />
        </div>
      )}

      {openFilePopup && (
        <div className="absolute  z-50 opacity-90  w-full min-h-full flex justify-center py-5 " onClick={(e) => e.stopPropagation()}>
          <FileUploadPopup onClose={closeFileBox} filesrc={tripExcelSample} onUpload={file => bulkAddTrip(file)} />
        </div>
      )}






    </div >
  )
}

export default TripHome