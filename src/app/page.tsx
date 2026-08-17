'use client';

import { useStore } from '@/store/use-store';
import Header from '@/components/bokakak/Header';
import Footer from '@/components/bokakak/Footer';
import HomeView from '@/components/bokakak/HomeView';
import CategoryView from '@/components/bokakak/CategoryView';
import ArticleView from '@/components/bokakak/ArticleView';
import AboutView from '@/components/bokakak/AboutView';
import ContactView from '@/components/bokakak/ContactView';
import LoginView from '@/components/bokakak/LoginView';
import RegisterView from '@/components/bokakak/RegisterView';

export default function Page() {
  const { view, selectedCategory, selectedPostId } = useStore();

  return (
    <div className='min-h-screen flex flex-col bg-bokakak-cream'>
      <Header />
      <main className='flex-1'>
        {view === 'home' && <HomeView />}
        {view === 'category' && <CategoryView key={selectedCategory} />}
        {view === 'article' && <ArticleView key={selectedPostId} />}
        {view === 'about' && <AboutView />}
        {view === 'contact' && <ContactView />}
        {view === 'login' && <LoginView />}
        {view === 'register' && <RegisterView />}
      </main>
      <Footer />
    </div>
  );
}