const Card = (props) => {

  return (
    <div>
      <a href={props.elem.url} target="_blank">
        <div className="flex flex-col">
            <div className="bg-gray-200 h-35 lg:h-60 w-35 lg:w-60 rounded-xl overflow-hidden mb-2">
                <img className="h-full w-full object-cover" src={props.elem.download_url} alt="" />
            </div>
            
                <h2 className="text-md text-black">{props.elem.author}</h2>
            
        </div>
      </a>
    </div>
  )
}

export default Card;
