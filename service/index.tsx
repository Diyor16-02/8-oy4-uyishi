// Server Request
// Server Actions

"use server"

export const GetAll = async (URL: string) => {
  const res = await fetch(`http://localhost:4000${URL}`,{
    next:{revalidate:60}
  })
  const data = await res.json()
  return data
}