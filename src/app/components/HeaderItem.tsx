import React from 'react'

export default function HeaderItem({title, description}: {title: string, description: string}) {
  return (
      <div className='flex gap-2 items-center'>
        <h3 className='md:text-3xl text-sm p-3 rounded-md bg-secundaria font-bold w-fit'>
          {title}
        </h3>
        <div className='text-sm md: text-md'>{description}</div>
      </div>
  )
}
