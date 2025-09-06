import Form from "@/components/form/Form";
import ListTodo from "@/components/form/ListTodo";

export default function Home() {
  return (
    <main className=" flex justify-center ">
      <section className="w-2/3 flex flex-col my-15 p-5 rounded-2xl bg-base-300">
        <Form />
        <ListTodo />
      </section>
    </main>
  );
}
