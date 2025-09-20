import Form from "@/components/ui/Form";
import ListTodo from "@/components/ui/ListTodo";

export default function Home() {
  return (
    <main className="h-screen py-10 flex justify-center ">
      <section className="md:w-2/3 h-full flex flex-col gap-4 p-5 rounded-2xl bg-base-300">
        <Form />
        <ListTodo />
        {/* <Form />
        <ListTodo /> */}
      </section>
    </main>
  );
}
