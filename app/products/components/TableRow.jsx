import Link from 'next/link';
import React from 'react'

export default function TableRow({index, product}) {
    const {name ,description, price, _id} = product || {}; 
  return (
      <tr>
          <th>
              <label>
                  {index + 1}
              </label>
          </th>
          <td>
              <div className="flex items-center gap-3">
                  <p className="font-bold">{name}</p>
              </div>
          </td>
          <td>
             {description}
          </td>
          <td>{price}$</td>
          <th>
              <Link href={`/products/${_id}`} ><button className="btn btn-ghost btn-xs rounded-xl md:rounded-2xl bg-gray-200">details</button> </Link>
          </th>
      </tr>
  )
}
