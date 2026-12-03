import { useState } from "react";
import { useForm } from "react-hook-form";
import { scrollTop } from "../../../utils/Scroll";


const useRoute = () => {
    const [openAddingBox, setOpenBox] = useState(false);
    const [updateId, setUpdateId] = useState(null);


    const emptyForm = {
        route: "",
        diesel: "",
        salary: "",
        incentive: "",
        latecharge: "",
    }


    // File Popup 
    const [openFilePopup, setFilePopup] = useState(false);


    const setUpData = (data) => {
        const { _id } = data;
        setUpdateId(_id);
        setOpenBox(true);
        reset(data);
        scrollTop()
    }

    const { register, reset, formState: { errors }, handleSubmit } = useForm(
        {
            mode: 'onChange',
            defaultValues: emptyForm
        }

    );


    // closing header tab 
    const Closing = () => {
        setOpenBox(null);
        setUpdateId(null);
        reset(emptyForm);
    }


    // Excel File Mangment actions for close and open 

    const closeFileBox = () => {
        setFilePopup(false);
    }

    //  open File uplaod  dialog 
    const openFileBox = () => {
        setFilePopup(true);
    }

    const OpenForm = () => {
        setOpenBox(!openAddingBox)
    }







    return {
        register,
        errors,
        handleSubmit,
        openAddingBox,
        setOpenBox,
        updateId,
        setUpData,
        Closing,
        openFileBox,
        closeFileBox,
        openFilePopup,
        OpenForm
    }



}

export default useRoute



















