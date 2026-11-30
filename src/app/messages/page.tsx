import PageHero from "@/components/PageHero";
import MessageList from "@/components/MessageList";

export const metadata = { title: "Messages | The Mystic Medics" };

export default function Messages() {
  return (
    <>
      <PageHero title="Messages" lead="Sermons and teachings to stream or download. Filter by speaker or search by topic." />
      <section className="mx-auto max-w-6xl px-6 py-24"><MessageList /></section>
    </>
  );
}
