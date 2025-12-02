const RightCardContent = (props) => {
  return (
      <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
        <h2 className="bg-white rounded-full h-12 w-12 flex justify-center items-center text-xl font-semibold">{props.id+1}</h2>
        <div>
          <p className="text-lg text-shadow-2xs leading-relaxed text-white mb-14">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. At
            explicabo ipsa totam quae natus sit.
          </p>
          <div className="flex justify-between">
            <button style={{backgroundColor:props.color}} className=" text-white font-medium px-8 py-2 rounded-full ">{props.tag}</button>
            <button  className="bg-blue-600 text-white font-medium px-4 py-2 rounded-full">
              <i className="ri-arrow-right-long-line"></i>
            </button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContent
