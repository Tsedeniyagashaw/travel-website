import { FaPaperPlane, FaEnvelope } from "react-icons/fa"

function Subscription() {
  return (
    <div className="relative mx-auto max-w-4xl text-center px-0 pt-30 pb-40 bg-gray-50 shadow-md mt-5 ">
 
      <div className="absolute top-4 right-4 bg-blue-500 rounded-full p-3 inline-flex items-center justify-center">
        <FaPaperPlane className="text-white" />
      </div>
      <h1 className="text-3xl font-bold font-serif mb-8 text-gray-500 px-10 mx-auto">
        Subscribe to get information, latest news and other
        interesting offers about Jadoo
      </h1>
      <div className="flex items-center justify-center gap-2 w-5/5 mx-auto">
     <div className="relative">
          <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Your Email"
            className="shadow-lg px-15 py-2 w-full"
          />
        </div>
        <button className="bg-red-500 text-white font-bold py-2 px-4 rounded">
          Subscribe
        </button>
      </div>
    </div>
  )
}

export default Subscription
