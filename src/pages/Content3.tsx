import { useState } from "react";
import './Content.css';

export default function Content() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <div className="container">
                <nav className="sidebar">
                    <h3>Content</h3>
                    <ul>
                        <li><a href="#top">Top</a></li>

                        <li className={open ? "active" : ""}>
                            <button
                                className="text-[#0645ad] border-none p-0 cursor-pointer"
                                onClick={() => setOpen((prev) => !prev)}
                                aria-expanded={open}
                                aria-controls="bio-list"
                            >
                                {open ? "▼" : "▲"} Biography
                            </button>
                            {open && (
                                <ul className="nested" id="bio-list">
                                    <li><a href="#etten">Etten, Drenthe and The Hague</a></li>
                                </ul>
                            )}
                        </li>
                        
                        <li><a href="#van">Van Gogh Museum</a></li>
                        <li><a href="#nazi">Nazi-looted art</a></li>
                        
                    </ul>
                </nav>

                <main>
                    <h1 id="top">Vincent van Gogh</h1>

                    {/* กล่องข้อมูลส่วนตัว */}
                    <div className="infobox">
                        <img src="./img/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_(454045).jpg" alt="Vincent van Gogh"/>
                        <div className="caption">Self-Portrait, c.1887, Art Institute of Chicago</div>

                        <h3>Vincent van Gogh</h3>
                        <table>
                            <tr>
                                <td>Born</td>
                                <td>Vincent Willem van Gogh <br/>30 March 1853 <br/>Zundert, Netherlands</td>
                            </tr>
                            <tr>
                                <td>Died</td>
                                <td>29 July 1890 (aged 37) <br/>Auvers-sur-Oise, France</td>
                            </tr>
                            <tr>
                                <td>Cause of death</td>
                                <td>Self-inflicted gunshot wound to the chest</td>
                            </tr>
                            <tr>
                                <td>Education</td>
                                <td>Royal Academy of Fine Arts Académie Royale des Beaux-Arts</td>
                            </tr>
                            <tr>
                                <td>Years active</td>
                                <td>1881–1890</td>
                            </tr>
                            <tr>
                                <td>Notable work</td>
                                <td>Sunflowers (1887) <br/>Bedroom in Arles (1888)<br/>The Starry Night (1889)<br/>Wheatfield with Crows (1890)<br/>Sorrowing Old Man (1890)</td>
                            </tr>
                            <tr>
                                <td>Movement</td>
                                <td>Post-Impressionism</td>
                            </tr>
                            <tr>
                                <td>Family</td>
                                <td>Theo van Gogh (brother)<br/> Wil van Gogh (sister)</td>
                            </tr>
                        </table>

                        <img src="./img/330px-Vincent_van_Gogh_signature_(Vincent).png" alt="Signature of Vincent van Gogh" />
                        <div className="caption">Signature of Vincent van Gogh</div>
                        
                    </div>

                    {/* วิดีโอ */}
                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/wI2i5ca1RT4"
                        title="Vincent Van Gogh: The Humble Genius"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen>
                    </iframe>

                    {/* เนื้อหา */}

                    {/* --------------------------- */}

                    <p>Vincent Willem van Gogh[note 1] (Dutch: [ˈvɪnsɛnt ˈʋɪləɱ vɑŋ ˈɣɔx] ⓘ;[note 2] 30 March 1853 – 29 July 1890) was a Dutch Post-Impressionist painter who is among the most famous and influential figures in the history of Western art. In just over a decade, he created approximately 2,100 artworks, including around 860 oil paintings, most of them in the last two years of his life. His oeuvre includes landscapes, still lifes, portraits, and self-portraits, most of which are characterised by bold colours and dramatic brushwork that contributed to the rise of expressionism in modern art. Van Gogh's work was only beginning to gain critical attention before he died from a self-inflicted gunshot at age 37.[5] During his lifetime, only one of Van Gogh's paintings, The Red Vineyard, was sold.</p>
                    <p>Born into an upper-middle-class family, Van Gogh drew as a child and was serious, quiet and thoughtful, but showed signs of mental instability. As a young man, he worked as an art dealer, often travelling, but became depressed after he was transferred to London. He turned to religion and spent time as a missionary in southern Belgium. Later he drifted into ill-health and solitude. He was keenly aware of modernist trends in art and, while back with his parents, took up painting in 1881. His younger brother, Theo, supported him financially, and the two of them maintained a long correspondence.</p>
                    <p>Van Gogh's early works consist of mostly still lifes and depictions of peasant labourers. In 1886, he moved to Paris, where he met members of the artistic avant-garde, including Émile Bernard and Paul Gauguin, who were seeking new paths beyond Impressionism. Frustrated in Paris and inspired by a growing spirit of artistic change and collaboration, in February 1888 Van Gogh moved to Arles in southern France to establish an artistic retreat and commune. Once there, his paintings grew brighter and he turned his attention to the natural world, depicting local olive groves, wheat fields and sunflowers. Van Gogh invited Gauguin to join him in Arles and eagerly anticipated Gauguin's arrival in late 1888.</p>
                    <p>Van Gogh suffered from psychotic episodes and delusions. He worried about his mental stability, and often neglected his physical health, did not eat properly and drank heavily. His friendship with Gauguin ended after a confrontation with a razor when, in a rage, he mutilated his left ear. Van Gogh spent time in psychiatric hospitals, including a period at Saint-Rémy. After he discharged himself and moved to the Auberge Ravoux in Auvers-sur-Oise near Paris, he came under the care of the homeopathic doctor Paul Gachet. His depression persisted, and on 29 July 1890 Van Gogh died from his injuries after shooting himself in the chest with a revolver.</p>
                    <p>Van Gogh's work began to attract critical artistic attention in the last year of his life. After his death, his art and life story captured public imagination as an emblem of misunderstood genius, due in large part to the efforts of his widowed sister-in-law Johanna van Gogh-Bonger.[6][7] His bold use of colour, expressive line and thick application of paint inspired avant-garde artistic groups like the Fauves and German Expressionists in the early 20th century. Van Gogh's work gained widespread critical and commercial success in the following decades, and he has become a lasting icon of the romantic ideal of the tortured artist. Today, Van Gogh's works are among the world's most expensive paintings ever sold. His legacy is celebrated by the Van Gogh Museum in Amsterdam, which holds the world's largest collection of his paintings and drawings.</p>

                    <h2 id="life">Life</h2>
                    <h4 id="etten">Etten, Drenthe and The Hague</h4>  
                    
                    <div className="content1">
                        <div className="image-block-right">
                            <img src="./img/Kee_Vos_met_zoon_Jan-cropped.jpg" alt="Kee Vos-Stricker with her son Jan c. 1879–80" />
                            <div className="caption">Kee Vos-Stricker with her son Jan c. 1879–80</div>
                        </div>
                    </div>

                    <p>Van Gogh returned to Etten in April 1881 for an extended stay with his parents.[61] He continued to draw, often using his neighbours as subjects. In August 1881, his recently widowed cousin, Cornelia "Kee" Vos-Stricker, daughter of his mother's older sister Wil and Johannes Stricker, arrived for a visit. He was thrilled and took long walks with her. Kee was seven years older than he was and had an eight-year-old son. Van Gogh surprised everyone by declaring his love to her and proposing marriage.[62] She refused with the words "No, nay, never" ("nooit, neen, nimmer").[63] After Kee returned to Amsterdam, Van Gogh went to The Hague to try to sell paintings and to meet with his second cousin, Anton Mauve. Mauve was the successful artist Van Gogh longed to be.[64] Mauve invited him to return in a few months and suggested he spend the intervening time working in charcoal and pastels; Van Gogh returned to Etten and followed this advice.[64]</p>
                    <p>Late in November 1881, Van Gogh wrote a letter to Johannes Stricker, one which he described to Theo as an attack.[65] Within days he left for Amsterdam.[66] Kee would not meet him, and her parents wrote that his "persistence is disgusting."[67] In despair, he held his left hand in the flame of a lamp, with the words: "Let me see her for as long as I can keep my hand in the flame."[67][68] He did not recall the event well, but later assumed that his uncle had blown out the flame. Kee's father made it clear that her refusal should be heeded and that the two would not marry, largely because of Van Gogh's inability to support himself.[69]</p>
                    <p>Mauve took Van Gogh on as a student and introduced him to watercolour, which he worked on for the next month before returning home for Christmas.[70] He quarrelled with his father, refusing to attend church, and left for The Hague.[note 6][71] In January 1882, Mauve introduced him to painting in oil and lent him money to set up a studio.[72][73] Within a month Van Gogh and Mauve fell out, possibly over the viability of drawing from plaster casts.[74] Van Gogh could only afford to hire people from the street as models, a practice of which Mauve seems to have disapproved.[75] In June, Van Gogh suffered a bout of gonorrhoea and spent three weeks in hospital.[76] Soon after, he first painted in oils,[77] bought with money borrowed from Theo. He liked the medium, and he spread the paint liberally, scraping from the canvas and working back with the brush. He wrote that he was surprised at how good the results were.[78]</p>
                    
                    <div className="image-block-left">
                        <img src="./img/500px-Vincent_Willem_van_Gogh_016.jpg"
                            alt="Rooftops, View from the Atelier The Hague, 1882, private collection"/>
                        <div className="caption">Rooftops, View from the Atelier The Hague, 1882, private collection</div>
                    </div>
                        
                    <p>By March 1882, Mauve appeared to have gone cold towards Van Gogh, and stopped replying to his letters.[79] He had learned of Van Gogh's new domestic arrangement with an alcoholic prostitute, Clasina Maria "Sien" Hoornik (1850–1904), and her young daughter.[80] Van Gogh had met Sien towards the end of January 1882, when she had a five-year-old daughter and was pregnant. She had previously borne two children who died, but Van Gogh was unaware of this.[81] On 2 July, she gave birth to a baby boy, Willem.[82] When Van Gogh's father discovered the details of their relationship, he put pressure on his son to abandon Sien and her two children. Vincent at first defied him,[83] and considered moving the family out of the city, but in late 1883, he left Sien and the children.[84]</p>
                    <p>Poverty may have pushed Sien back into prostitution; the home became less happy and Van Gogh may have felt family life was irreconcilable with his artistic development. Sien gave her daughter to her mother and baby Willem to her brother.[85] Willem remembered visiting Rotterdam when he was about 12, when an uncle tried to persuade Sien to marry to legitimise the child.[86] He believed Van Gogh was his father, but the timing of his birth makes this unlikely.[87] Sien drowned herself in the River Scheldt in 1904.[88]</p>
                    <p>In September 1883, Van Gogh moved to Drenthe in the northern Netherlands. In December, driven by loneliness, he went to live with his parents, then in Nuenen, North Brabant.[88]</p>

                    <h2 id="van">Van Gogh Museum</h2>

                    <div className="image-block-right">
                        <img src="./img/Weesp_and_Amsterdam_(Netherland,_June_2020)_-_7_(50550627911).jpg"
                            alt="The Van Gogh Museum, Amsterdam"/>
                        <div className="caption">The Van Gogh Museum, Amsterdam</div>
                    </div>
                    
                    <p>Van Gogh's nephew and namesake, Vincent Willem van Gogh (1890–1978),[314] inherited the estate after his mother's death in 1925. During the early 1950s he arranged for the publication of a complete edition of the letters presented in four volumes and several languages. He then began negotiations with the Dutch government to subsidise a foundation to purchase and house the entire collection.[315] Theo's son participated in planning the project in the hope that the works would be exhibited under the best possible conditions. The project began in 1963; architect Gerrit Rietveld was commissioned to design it, and after his death in 1964 Kisho Kurokawa took charge.[316] Work progressed throughout the 1960s, with 1972 as the target for its grand opening.[314]</p>
                    <p>The Van Gogh Museum opened in the Museumplein in Amsterdam in 1973.[317] It became the second most popular museum in the Netherlands, after the Rijksmuseum, regularly receiving more than 1.5 million visitors a year. In 2015 it had a record 1.9 million.[318] Eighty-five percent of the visitors come from other countries.[319]</p>

                    <h2 id="nazi">Nazi-looted art</h2>
                    
                    <p>During the Nazi period (1933–1945) a great number of artworks by Van Gogh changed hands, many of them looted from Jewish collectors who were forced into exile or murdered. Some of these works have disappeared into private collections. Others have since resurfaced in museums, or at auction, or have been reclaimed, often in high-profile lawsuits, by their former owners.[320][321] The German Lost Art Foundation still lists dozens of missing Van Goghs[322] and the American Alliance of Museums lists 73 Van Goghs on the Nazi Era Provenance Internet Portal.[323]</p>

                    {/* --------------------------- */}

                </main>
            </div>
        </div>
    )
}