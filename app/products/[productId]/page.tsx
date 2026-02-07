import { Stack, Typography } from "@mui/material";
import getProduct from "./get-product";
import { API_URL } from "@/app/common/constants/api";
import Checkout from "@/app/checkout/checkout";

interface SingleProductProps {
    params: { productId: string }
}

export default async function SingleProduct({ params }: SingleProductProps) {
    const product = await getProduct(+params.productId);
    return (
        <Stack gap={3} marginBottom={"2rem"}>
            <Typography variant="h4">{product.name}</Typography>
            {
                product.imageExists && (
                    <img src={`${API_URL}/images/products/${product.id}.jpg`} alt={product.name} width={0} height={0} className="w-auto md:w-1/2 h-auto" sizes="100vw" />
                )
            }
            <Typography>{product.description}</Typography>      
            <Typography variant="h4">Rs{product.price}</Typography>
            <Checkout productId={product.id} />
        </Stack>
    )
}