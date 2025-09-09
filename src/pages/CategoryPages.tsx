import "./Category.css";

const categories = [
  {
    name: "The Artist of Renaissance",
    contents: [
      {
        title: "Leonardo Da Vinci",
        img: "/public/categoryview/Leonardo da Vinci.png",
        link: "/Content",
      },
       {
        title: "Michel Angelo",
        img: "/public/categoryview/Michelangelo Buonarroti.png",
        link: "/Content2",
      },
       {
        title: "Vincent Van Goh",
        img: "/public/categoryview/Vincent van Gogh.png",
        link: "/Content3",
      },
    ]
 },

 {
    name: "The Person",
    contents:[
      {
        title: "Arthur Conan Doyle",
        img: "/public/categoryview/Arthur Conan Doyle.png",
        link: "/Content7",
      },
      {
        title: "Agatha Christie",
        img: "/public/categoryview/Agatha Christie.png",
        link: "/Content8",
      },
      {
        title: "Edogawa Ranpo",
        img: "/public/categoryview/Edogawa Ranpo.png",
        link: "/Content9",
      },

    ]
 },

 {
    name: "The Animal",
    contents:[
      {
        title: "Penguin",
        img: "/public/img/little_penguin/Blue_Penguin_Kapiti (1).jpg",
        link: "/Content4",
      },
      {
        title: "North Island brown kiwi",
        img: "/public/img/North_Island_brown_kiwi/500px-Apteryx_mantelli_(AM_LB8581-2).jpg",
        link: "/Content5",
      },
      {
        title: "Tree kangaroo",
        img: "/public/img/tree_kangaroo/Goodfellow_s_tree-kangaroo_at_Currumbin_Wildlife_Sancturary,_Queensland,_Australia.jpg",
        link: "/Content6",
      },

    ]
 },
];

export default function CategoryPages() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Table of Content</h1>

      {categories.map((category, idx) => (
        <div key={idx}>
          {/* หัวข้อหมวดหมู่ + เส้น underline */}
          <h3 className="text-2xl font-semibold mb-6 pb-2 border-b-2 border-gray-300">
            {category.name}
          </h3>

          {/* Grid ของการ์ด */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {category.contents.map((content, index) => (
              <a
                key={index}
                href={content.link}
                className="block relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
              >
                <img
                  src={content.img}
                  alt={content.title}
                  className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-110 group-hover:opacity-60"
                />
                <div className="absolute bottom-0 left-0 w-full p-4 bg-opacity-30">
                  <p className="text-lg font-semibold text-center text-outline">
                    {content.title}
                  </p>
                </div>
              </a>

            ))}
          </div>
        </div>
      ))}
    </div>
  );
}