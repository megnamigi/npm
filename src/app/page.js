import Card from "./components/Card";

export default function Home() {
  
  const articles = [
    {
      id: 1,
      title: "Unread туршив: Тоглоомын дүрмийг өөрчлөх 600 долларын үнэтэй MacBook",
      image: "/images/dmitry-chernyshov-mP7aPSUm7aE-unsplash.jpg",
      views: "2559",
      category: "TECHWORM",
      readTime: "3 мин"
    },
    {
      id: 2,
      title: "Гоо сайханд золиос хэрэгтэй, гэхдээ золиос нь байгаль төлөөс байх",
      image: "/images/display_hero__c32k5z50p94y_large.jpg",
      views: "2570",
      category: "МЭДЭЭЛЭЛ",
      readTime: "1 мин"
    },
    {
      id: 3, 
      title: "Flor de Cana ромтойь Эх дэлхийн өдөрт зориулсан коктейлуудыг хаанаас",
      image: "/images/austin-poon-JO_S6ewBqAk-unsplash.jpg",
      views: "3003",
      category: "МЭДҮҮШТЭЙ",
      readTime: "4 мин"
    },
    {
      id: 4, 
      title: "Unread-ийн 10 жилийн ойд: Уншигчидадаа хүргэх захидал",
      image: "/images/macbook-pro.jpg",
      views: "25755",
      category: "БЛОГ",
      readTime: "5 мин"
    },
    {
      id: 5,
      title: "unread.games-ийн Сүлбээ-г амжилттай давах 5 шифи",
      image: "/images/display_edr__di5lgyrftwqe_large.jpg",
      views: "3710",
      category: "ЧӨЛӨӨТ",
      readTime: "10 мин"
    },
  ];

  return (
    <main className="bg-black min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
    
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-white text-xl font-bold">Редакцын сонголт</h2>
          <div className="flex gap-2">
            <button className="bg-white/10 p-2 rounded-full text-white">←</button>
            <button className="bg-white/10 p-2 rounded-full text-white">→</button>
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {articles.map((item) => (
            <Card key={item.id} article={item} />
          ))}
        </div>
      </div>
    </main>
  );
}