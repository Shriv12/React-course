function TailwindProps(props) {
    console.log(props);
    
  return (
    <>
      <div className="flex flex-col items-center gap-6 p-7 rounded-2xl bg-gray-500">
        <div>
          <img
            className="size-48 shadow-xl rounded-md"
            alt=""
            src="https://images.pexels.com/photos/36550424/pexels-photo-36550424.jpeg"
          />
        </div>
        <div className="flex items-center flex-col">
          <span className="text-2xl font-medium">{props.name}</span>
          <span className="font-medium text-sky-500">{props.location}</span>
          <span className="flex gap-2 font-medium text-gray-600 dark:text-gray-400">
            <span>{props.date}</span>
          </span>
        </div>
      </div>
    </>
  );
}

export default TailwindProps;
