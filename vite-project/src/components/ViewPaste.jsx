import React, { useState } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import { addToPaste, updateToPaste } from "../redux/pasteSlice";

function ViewPaste() {

  const {id}  = useParams();
  const allPastes = useSelector((state)=> state.paste.pastes);
  const paste = allPastes.find((p)=>p._id===id);


  return (
    <div>
      <div className="flex flex-row gap-16">
        <input
          className="mt-3 p-2 rounded-xl bg-black ml-10"
          type={"text"}
          placeholder="Enter title here"
          value={paste.title}
          disabled
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        ></input>
      </div>
      <div>
        <textarea
          className="flex bg-black rounded-2xl mt-3 min-w-[500px] p-4"
          placeholder="Enter text here"
          value={paste.content}
          disabled
          onChange={(e) => {
            setValue(e.target.value);
          }}
          rows={20}
        ></textarea>
      </div>
    </div>
  )
}

export default ViewPaste
