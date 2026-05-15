import { type Metadata } from 'next';
import { CreatePost } from '../_components/Chat/create-post';
import Header from '../_components/Chat/Header';

export const metadata: Metadata = {
  title: "Chat AI",
  description:
    "Ask questions about Bhumi NGO using our AI-powered chatbot. Get instant answers about programs, volunteering, donations, and more.",
  openGraph: {
    title: "Chat AI | Bhumi NGO",
    description:
      "Ask questions about Bhumi NGO using our AI-powered chatbot. Get instant answers about programs, volunteering, donations, and more.",
  },
}

const ChatPDF = () => {

  return (
    <div className='container mt-6'>
      <Header/>
      
      <CreatePost/>
    </div>
  );
};

export default ChatPDF;
