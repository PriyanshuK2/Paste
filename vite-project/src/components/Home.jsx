import React, { useState } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPaste, updateToPaste } from "../redux/pasteSlice";

function Home() {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPages = useSelector((state) => state.paste.pastes);
  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updateToPaste(paste));
    } else {
      dispatch(addToPaste(paste));
    }

    setSearchParams("");
    setTitle("");
    setValue("");
  }

  useEffect(() => {
    if(pasteId){
      const paste = allPages.find((p)=>p._id===pasteId);
      setTitle(paste.title);
      setValue(paste.content);
    }
  
    
  }, [pasteId])
  

  return (
    <div>
      <div className="flex flex-row gap-16">
        <input
          className="mt-3 p-2 rounded-xl bg-black ml-10"
          type={"text"}
          placeholder="Enter title here"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        ></input>

        <button onClick={createPaste} className="flex p-2 mt-3">
          {pasteId ? "Update My Paste" : "Create Paste"}
        </button>
      </div>
      <div>
        <textarea
          className="flex bg-black rounded-2xl mt-3 min-w-[500px] p-4"
          placeholder="Enter text here"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
          rows={20}
        ></textarea>
      </div>
    </div>
  );
}

export default Home;
