import testimonial from '../assets/testimonial.png';
import logos from '../assets/logos.png';
function Testimonials() {
  return (
    <div className=' mx-auto px-15 mb-10' >
   <div className="flex items-center justify-between mb-10" >

  <div className="w-1/2 pr-10">
    <h6 className="text-gray-700 text-center mt-10">Testimonials</h6>
    <h1 className="text-left text-5xl font-bold font-serif mb-20 text-justify">
      What people say about Us.
    </h1>
    <div className="flex items-center text-3xl gap-5">
      <span className="font-bold text-5xl">.</span>
      <span className="font-bold text-5xl text-gray-600">.</span>
      <span className="font-bold text-5xl text-gray-600">.</span>
    </div>
  </div>



  <div className="w-1/2  text-gray-700">
    <img src={testimonial} alt="Testimonial" className="mb-4" />
    <p className="text-justify w-2/3  pl-15">
      <q>
        On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.
      </q>
    </p>
    <div className="mt-4 shadow-lg w-2/3  ml-15 p-2">
      <span className="block font-semibold">Mike Taylor</span>
      <span className="text-gray-600">Lahore, Pakistan</span>
    </div>
    <div className="mt-2 pl-30">
      <span className="block font-semibold">Chris Thomas</span>
      <span className="text-gray-600">CEO of Red Button</span>
    </div>
  </div>
</div>

<div className='mb-10'>
<img src={logos} alt='Logos' className='mx-auto w-500' />
</div>

</div>
  

  )
}

export default Testimonials

