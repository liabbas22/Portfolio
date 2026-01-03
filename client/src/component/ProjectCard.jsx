import React from "react";

const ProjectCard = ({ item }) => {
  return (
    <a href={item?.liveUrl}>
    <div
      className="bg-dark rounded-xl overflow-hidden border-gray-600 border-2
      transition-all duration-300 hover:-translate-y-3 cursor-pointer hover:border-primary 
      flex flex-col h-full hover:shadow-xl shadow-white"
    >
      <div className="w-full h-44 md:h-48 lg:h-52 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>


      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">{item.title}</h3>

          <p className="text-sm text-gray-400 mt-2 leading-relaxed line-clamp-3 block">
            {item.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {item?.tags?.map((tech, i) => (
            <span
              key={i}
              className="text-xs px-2 py-1 rounded-md bg-black text-primary border border-gray-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
    </a>
  );
};

export default ProjectCard;
