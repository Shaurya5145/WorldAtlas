import React, { useRef } from 'react'
import emailjs from '@emailjs/browser'

const Contact = () => {

    const form  = useRef()

    function sendEmail(e){
        e.preventDefault()
        emailjs.sendForm(
            "service_x97nso7",
            "template_mtkmvpm",
            form.current,
            {
                publicKey : "I8LCEMmZYzje60k5z"
            }
        ).then(
            () => {
                alert("Sent Sucessfully")
                e.target.reset()
            }
        ),(error) =>{
            alert("Failed")
        }
    }


    return (

        <div className='flex flex-col gap-5 justify-center items-center'>

            <h1 className='text-white text-3xl'>Contact Us</h1>

            <form action="" ref={form} onSubmit={sendEmail} className='text-white flex flex-col'>
                <input type="text" placeholder='Enter name' name="name" className='w-100  h-15 border-2 border-white rounded-2xl mb-5 p-4 focus:outline-0' />
                <input type="email" name="email" placeholder='Enter email' className='w-100  h-15 border-2 border-white rounded-2xl mb-5 p-4 focus:outline-0' />
                <textarea name="message" id="" placeholder='Enter your message' className='w-100  h-40 border-2 border-white rounded-2xl mb-5 p-4 focus:outline-0'></textarea>
                <button type="submit" className='w-100 border-2 border-white rounded-2xl mb-5 p-4 tetx-center bg-gray-800'>Send</button>
            </form>

        </div>
    )
}

export default Contact