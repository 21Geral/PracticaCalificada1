// src/components/Cards.jsx
export default function Cards({ name, role, image }) {
  return (
    <div className="relative p-10">
      <img src={image} alt={name} className="w-full h-auto object-cover rounded-lg" />
      <span
        className="absolute top-0 right-0 text-[10px] md:text-xs tracking-widest text-black dark:text-white
        [writing-mode:vertical-rl] rotate-180 -mr-4 p-10"
      >
        {role}
      </span>
      <h3 className="font-bold text-lg md:text-xl mt-2 text-black dark:text-white">{name}</h3>
    </div>
  );
}
