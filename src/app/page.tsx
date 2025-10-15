import BtndeleteAllTodo from "@/components/btn/BtndeleteAllTodo";
import ListTodos from "@/components/displayTodo/ListTodos";
import BtnFilter from "@/components/filter/BtnFilter";
import Form from "@/components/formulaire/Form";

export default function Home() {
  return (
    <main className="h-screen px-5 py-8 flex justify-center ">
      <section className="w-full lg:w-2/3 h-full flex flex-col gap-4 p-5 rounded-2xl bg-base-300">
        <Form />
        <div className="flex gap-2 justify-between flex-col md:flex-row">
          <BtnFilter />
          <BtndeleteAllTodo />
        </div>
        <ListTodos />
      </section>
    </main>
  );
}
