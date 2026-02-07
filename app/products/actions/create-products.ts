"use server"

import { API_URL } from "@/app/common/constants/api";
import { getHeaders, post } from "@/util/fetch"
import { revalidateTag } from "next/cache";

export default async function createProduct(formData: FormData) {
   const response = await post("products", formData);
   const productImage = formData.get("image");
   if (productImage && !response.error) {
      await uploadProductImage(response.data.id, productImage as File);
   }
   revalidateTag("products");
   return response;
}

async function uploadProductImage(productId: number, file: File) {
   const formData = new FormData();
   formData.append("image",file);
   await fetch(`${API_URL}/products/${productId}/image`,{
      method:"POST",
      body: formData,
      headers: getHeaders()
   })
}
