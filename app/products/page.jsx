import React from 'react'
import TableRow from './components/TableRow';

export default async function ProductsPage() {
  const res = await fetch(`${process.env.SERVER_URL}/api/products`,{
    method: "GET", 
    "content-type": "application/json"
  } ); 
  const data = await res.json(); 
  console.log("Response on Products page", data)
  return (
    <div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>
                <label>
                  #
                </label>
              </th>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {/* all rows */}
            {data?.map((product, index) => <TableRow index={index} key={product._id} product={product} />)}
          </tbody>
        </table>
      </div>
    </div>
  )
}
