import React from "react";

const Page = async ({ params }: { params: Promise<{ userId: string }> }) => {
  const { userId } = await params;

  return <div>{userId}</div>;
};

export default Page;
