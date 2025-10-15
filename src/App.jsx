import Cards from "./components/Cards.jsx";
import Header from "./components/Header.jsx";
import { team } from "./components/team.js";

export default function h1() {
  return (
    <div className="bg-white dark:bg-[#111827]">
      <Header />
      <section className=" min-h-screen p-6 md:p-12 transition-colors">
        <div className="grid grid-cols-2 md:grid-cols-3  gap-8">
          {team.map((member, index) => (
            <Cards key={index} name={member.name} role={member.role} image={member.image} />
          ))}
        </div>
      </section>
    </div>
  );
}
