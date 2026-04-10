import Head from 'next/head';
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import CategoryList from './_components/CategoryList';
import ProductList from './_components/ProductList';
// import Testimonials from './_components/Testimonials';
import Footer from './_components/Footer';
import EventList from './_components/EventList';
import MeetupList from './_components/MeetupList';
import TicketList from './_components/TicketList';

export const runtime = 'edge';

export default function Home() {
  return (
    <div className="bg-white">
      <Head>
        <title>InviteMe - Custom Invitation Cards Market</title>
        <meta name="description" content="Find the perfect invitation cards for weddings, birthdays, anniversaries, and more." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      

      
      <main>
        <Hero />
        <CategoryList />
        <ProductList />
        {/* <Testimonials /> */}

        <EventList/>
        {/* <MeetupList/> */}
        <TicketList/>
      </main>
      
      
    </div>
  );
}