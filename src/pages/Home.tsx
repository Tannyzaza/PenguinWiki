import { useState } from 'react';
import { HiArrowRight } from "react-icons/hi";
import './Home.css';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState(1);

  return (
    <>
      
      <div className="banner-home relative">
        <img
          src="/public/images/Banner1.png"
          alt=""
        />
        <div className="banner-content">
          <h1 className='font-bold cursor-default'>Welcome to <br /> Penguin House</h1>
      </div>
      </div>


      <div id='content' className="category relative w-full">
        <div className='category-header flex gap-5 items-center mb-4 w-full justify-end'>

          <div className={`category-list font-semibold cursor-pointer ${selectedCategory === 1 ? 'text-black underline' :''}`}onClick={() => setSelectedCategory(1)}>
            Category 1
          </div>

          <div className={`category-list font-semibold cursor-pointer ${selectedCategory === 2 ? 'text-black underline' :''}`}onClick={() => setSelectedCategory(2)}>
            Category 2
          </div>

          <div className={`category-list font-semibold cursor-pointer ${selectedCategory === 3 ? 'text-black underline' :''}`}onClick={() => setSelectedCategory(3)}>
            Category 3
          </div>

          <a href="/Category" className='View-all flex items-center font-semibold cursor-pointer ml-auto'>
            View All <span className="ml-2"><HiArrowRight/></span>
          </a>

        </div>
        
        <div className="category-content font-semibold" >
          {selectedCategory === 1 && (
            
            <div className='category-item text-center flex gap-10'>
              <div>
                <a href="/Content"><img src="/images/BlackFrame.png" alt="" /></a>
                  <div>
                    <p>Leonardo <br />Da Vinci</p>
                  </div>
              </div>
              
              <div>
                <a href="/Content2"><img src="/images/BlackFrame.png" alt="" /></a>
                  <div>
                    <p>Michel <br />Angelo</p>
                  </div>
              </div>

              <div>
                <a href="/Content3"><img src="/images/BlackFrame.png" alt="" /></a>
                  <div>
                    <p>Vincent Van Goh</p>
                  </div>
              </div>
              
            </div>
          )}
          {selectedCategory === 2 && (
            <div className='category-item text-center flex gap-10'>
              <div>
                <a href="/Content7"><img src="/images/BlackFrame.png" alt="" /></a>
                  <div>
                    <p>Arthur <br />Conan Doyle</p>
                  </div>
              </div>
              
              <div>
                <a href="/Content8"><img src="/images/BlackFrame.png" alt="" /></a>
                  <div>
                    <p>Agatha <br /> Christie</p>
                  </div>
              </div>

              <div>
                  <a href="/Content9"><img src="/images/BlackFrame.png" alt="" /></a>
                  <div>
                    <p>Edogawa Ranpo</p>
                  </div>
              </div>

            </div>
          )}
          {selectedCategory === 3 && (
            <div className='category-item text-center flex gap-10'>
              <div>
                <a href="/Content4"><img src="/images/BlackFrame.png" alt="" /></a>
                  <div>
                    <p>Penguin</p>
                  </div>
              </div>
              
              <div>
                  <a href="/Content5"><img src="/images/BlackFrame.png" alt="" /></a>
                  <div>
                    <p>North Island <br />brown kiwi</p>
                  </div>
              </div>

              <div>
                  <a href="/Content6"><img src="/images/BlackFrame.png" alt="" /></a>
                  <div>
                    <p>Tree kangaroo</p>
                  </div>
              </div>
              
            </div>
          )}
        </div>
     
      </div>

      <div className="textbox-home relative flex gap-8 justify-center items mt-12 mx-auto mb-20 pr-auto cursor-default">
        <div className="textbox-content  bg-[#F5FFFA] border border-[#92BDA7] p-8">
          <div className='bg-[#CEF2E0] border border-[#92BDA7] flex items-center h-[52px] mb-4 px-4'>
            <h2 className="text-xl font-semibold m-0">From today's featured article</h2>
          </div>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi voluptas asperiores odit deleniti earum, eaque expedita. Voluptas vel, labore tempore blanditiis laboriosam culpa ipsam corporis, iure fuga recusandae architecto sunt?
          </p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo saepe eaque consequuntur aperiam repudiandae distinctio odio, beatae omnis laudantium quisquam eos consequatur harum unde, obcaecati, assumenda iure! Dolores, optio exercitationem!</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error commodi, pariatur molestias nobis illo fugit saepe voluptatum et labore enim odio ab voluptates modi ratione dolore maxime reiciendis voluptas autem.</p>
        </div>
        <div className="textbox-content bg-[#F5FAFF] border border-[#9AAEC4] p-8">
          <div className='bg-[#CEDFF2] border border-[#9AAEC4] flex items-center h-[52px] mb-4 px-4'>
            <h2 className="text-xl font-semibold m-0">In the news</h2>
          </div>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi voluptas asperiores odit deleniti earum, eaque expedita. Voluptas vel, labore tempore blanditiis laboriosam culpa ipsam corporis, iure fuga recusandae architecto sunt?
          </p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo saepe eaque consequuntur aperiam repudiandae distinctio odio, beatae omnis laudantium quisquam eos consequatur harum unde, obcaecati, assumenda iure! Dolores, optio exercitationem!</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Error commodi, pariatur molestias nobis illo fugit saepe voluptatum et labore enim odio ab voluptates modi ratione dolore maxime reiciendis voluptas autem.</p>
        </div>
      </div>

    </>
  )
}
