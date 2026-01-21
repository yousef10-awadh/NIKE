
const Button = ({lable,btnType,className,icon}) => {
  return (
    <button type={btnType} className={`${className} flex justify-center items-center px-6 py-2 text-white rounded-full hover:bg-gray-800 transition `}>
      {lable}
      {icon &&<img src={icon} alt="arrow"  
      className="bg-white ml-2 rounded-full"
      />}
    </button>
  )
}

export default Button