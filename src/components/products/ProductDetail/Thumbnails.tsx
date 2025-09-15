"use client";

import React, { useState } from "react";
import { ImageData } from "@/app/[locale]/products/[productId]/page";

const Thumbnails = ({ images }: { images: ImageData[] }) => {
  const [selectedId, setSelectedId] = useState<number>(images[0].id);

  const selectedImage = images.find(({ id }) => id === selectedId)!;

  return (
    <div>
      <img
        className="w-full rounded-xl overflow-hidden aspect-video object-cover"
        src={selectedImage.imageSrc}
        alt=""
      />

      <div className="flex mt-8 gap-4">
        {images.map((imageData) => (
          <div
            key={imageData.id}
            className="cursor-pointer hover:brightness-120 transition rounded-xl overflow-hidden"
            onClick={() => setSelectedId(imageData.id)}
          >
            <img src={imageData.imageSrc} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Thumbnails;
