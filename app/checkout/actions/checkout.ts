"use server";

import { post } from "@/util/fetch";

export default async function checkout(productId: number) {
    return post('checkout/session', { productId });
}