import React from 'react'

const Main = () => {
    return (
        <div>
            <div className='flex justify-center items-center '>
                <div className='bg-[gray] w-[500px] h-[400px] shadow-black-sm flex flex-col gap-4 mt-32 pt-7 pl-6'>
                    <h2 className='text-3xl'>Hello my name is: <span className='text-yellow-300'>name</span></h2>
                    <h2 className='text-3xl'>This is the day: <span className='text-yellow-300'>12.12.2024</span></h2>
                    <h2 className='text-3xl'>A random number from 0 to 100:</h2>

                    <div className='flex justify-center'>
                        <h1 className='text-9xl'>77</h1>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Main