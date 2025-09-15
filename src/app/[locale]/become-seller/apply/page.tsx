import React from "react";
import ApplyForm from "@/components/become-seller/apply/ApplyForm";

const Page = async () => {
  return (
    <div className="max-w-5xl px-4 py-8 mx-auto">
      <h2>
        로그인 안되있으면 redirect(/login?redirectUrl=become-seller/apply)
      </h2>
      <p>신청 내역 확인 후 신청서 보여줄 지 결정</p>
      <div className="my-8">
        <ApplyForm />
      </div>
    </div>
  );
};

export default Page;
