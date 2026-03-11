"use client"
import { CategoryType, ProductType } from '@/@types'
import debounce from '@/components/debounce'
import { useEffect, useState } from 'react'

const Products = ({ products, categories }: { products: ProductType[], categories:CategoryType[]}) => {
    const [productList, setProductsList] = useState<ProductType[]>(products)
    const [categoryId, setCategoryId] = useState<string>("")
    const [search, setSearch] = useState<string>("")
    const searchValue = debounce(search, 1000)
  
    useEffect(() => {
      if(searchValue || categoryId){
        fetch(`http://localhost:4000/products?categoryId=${categoryId}&name=${searchValue}`).then(res => res.json())
          .then(data => setProductsList(data))
      }
      else{
        setProductsList(products)
      }
    }, [searchValue, categoryId])

  return (
    <div className='p-5'>
      <div className='flex items-center gap-5'>
        <input 
          onChange={(e) => setSearch(e.target.value)}
          className='w-75 p-3 rounded-md border border-black outline-none' 
          placeholder='Searching...' />
        <select onChange={(e) => setCategoryId(e.target.value == "0" ? "" : e.target.value)} className='w-75 p-3.5 rounded-md border border-black outline-none'>
          <option value="0">All</option>
           {categories.map(item =><option key={item.id} value={item.id}>{item.name}</option>
)}
        </select>
      </div>

      <div className='flex justify-between flex-wrap gap-5 py-5'>
        {productList.map(item => (
          <div key={item.id} className='w-100 p-5 rounded-2xl border border-black'>
            <div className='flex items-center justify-between'>
              <strong>#{item.id}</strong>
              <strong>CategoryId: {item.categoryId}</strong>
            </div>
            <p>{item.name} - {item.price}$</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products