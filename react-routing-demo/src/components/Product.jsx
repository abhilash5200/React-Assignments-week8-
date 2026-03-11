import { useLocation } from "react-router"

function Product() {
    const {state}=useLocation()
    console.log(state?.product)
  return (
    <div className="bg-white flex justify-between min-h-svh rounded-2xl m-10 shadow-xl">
      <div className="w-2/5 ml-auto">
				<img src={state?.product?.image} alt="" className=" p-10" />
      </div>
      <div className="w-3/5 p-5 ">
				<p className="text-3xl m-10"><b>{state?.product?.title}</b></p>
				<p className="text-3xl my-5">{state?.product?.price}</p>
				<p className="text-2xl text-center">Description</p>
				<p className="text-xl text-center">{state?.product?.description}</p>
			</div>
    </div>
  )
}

export default Product