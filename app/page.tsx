import Hero from "./_components/Hero";
import CategoryList from './_components/CategoryList';
import ProductList from './_components/ProductList';
import Footer from './_components/Footer';
import EventList from './_components/EventList';
import TicketList from './_components/TicketList';

export default function Home() {
  return (
    <div className="bg-white">
      <main>
        <Hero />
        <CategoryList />
        <ProductList />
        <EventList/>
        <TicketList/>
      </main>
    </div>
  );
}