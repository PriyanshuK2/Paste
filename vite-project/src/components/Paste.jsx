import React, { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { removeFromPaste } from "../redux/pasteSlice";

function Paste() {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId));
  }

  return (
    <div>
      <input
        className="bg-black p-3 mt-3 rounded-2xl"
        placeholder="Search here"
        type="search"
        onChange={(e) => setSearchTerm(e.target.value)}
      ></input>
      <div className="flex flex-col gap-5 mt-10 bg-black p-10">
        {filteredData.length > 0 &&
          filteredData.map((paste) => {
            return (
              <div className="border" key={paste?._id}>
                <div>{paste.title}</div>
                <div>{paste.content}</div>
                <div className="flex flex-row gap-4 mt-2 ">
                  <button>
                    <Link to={`/?pasteId=${paste?._id}`}>Edit</Link>
                  </button>
                  <button>
                    <Link className="text-white" to={`/paste/${paste?._id}`}>
                      View
                    </Link>
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste?.content);
                      toast.success("Copied successfully");
                    }}
                  >
                    Copy
                  </button>
                  <button onClick={() => handleDelete(paste?._id)}>
                    Delete
                  </button>
                  <button>Share</button>
                </div>
                <div className="mt-2">{paste.createdAt}</div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default Paste;
