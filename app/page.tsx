import Products from "@/modules/Products"
import { GetAll } from "@/service"

const Home = async () => {
  // server request vs ISR
  const products = await GetAll("/products")
  const categories = await GetAll("/category")
  return <Products categories={categories} products={products}/>
}

export default Home