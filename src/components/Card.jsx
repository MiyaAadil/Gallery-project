

const Card = (props) => {

  return (
    <div>
      <a href={props.elem.url} target="_blank">
        <div className="h-60 w-60 overflow-hidden rounded-xl mb-2">
            <img className="w-full h-full object-cover" src={props.elem.download_url} alt="" />
        </div>
        <h2 className="text-xl">{props.elem.author}</h2>
      </a>
    </div>
  )
}

export default Card
