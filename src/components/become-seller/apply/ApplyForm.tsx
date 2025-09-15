"use client";

import React from "react";

const ApplyForm = () => {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <textarea
        name=""
        id=""
        className="bg-white p-4 rounded-xl w-full min-h-[300px]"
        defaultValue="무엇을 입력받아야 할까"
      ></textarea>

      <div className="flex justify-center my-4">
        <button
          type="submit"
          className="cursor-pointer rounded-xl font-bold text-white bg-primary hover:bg-primary-purple transition px-6 py-3"
        >
          신청
        </button>
      </div>
    </form>
  );
};

export default ApplyForm;
