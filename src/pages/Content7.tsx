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
                        <li><a href="#name">Name</a></li>

                        <li className={open ? "active" : ""}>
                            <button
                                className="text-[#0645ad] border-none p-0 cursor-pointer"
                                onClick={() => setOpen((prev) => !prev)}
                                aria-expanded={open}
                                aria-controls="bio-list"
                            >
                                {open ? "▼" : "▲"} Early life
                            </button>
                            {open && (
                                <ul className="nested" id="bio-list">
                                    <li><a href="#medical">Medical career</a></li>
                                    <li><a href="#literary">Literary career</a></li>
                                </ul>
                            )}
                        </li>

                        <li><a href="#in">In fiction</a></li>
                        
                    </ul>
                </nav>

                <main>
                    <h1 id="top">Arthur Conan Doyle</h1>

                    {/* กล่องข้อมูลส่วนตัว */}
                    <div className="infobox">
                        <img src="./img/Arthur_Conan_Doyle_by_Walter_Benington,_1914.png" alt="Arthur Conan Doyle"/>
                        <div className="caption">Doyle in 1914</div>

                        <h3>Arthur Conan Doyle</h3>
                        <table>
                            <tr>
                                <td>Born</td>
                                <td>Arthur Ignatius Conan Doyle<br/> 22 May 1859 <br/>Edinburgh, Scotland</td>
                            </tr>
                            <tr>
                                <td>Died</td>
                                <td>7 July 1930 (aged 71)<br/>Crowborough, Sussex, England</td>
                            </tr>
                            <tr>
                                <td>Occupation</td>
                                <td>Writer, physician</td>
                            </tr>
                            <tr>
                                <td>Education</td>
                                <td>University of Edinburgh</td>
                            </tr>
                            <tr>
                                <td>Genre</td>
                                <td>Detective fiction, fantasy, science fiction, historical, novels, non-fiction</td>
                            </tr>
                            <tr>
                                <td>Notable work</td>
                                <td>Virgin of the Rocks <br/>(c. 1483–1493)<br/>Lady with an Ermine <br/>(c. 1489–1491)<br/>The Vitruvian Man (c. 1490)<br/>The Last Supper <br/>(c. 1495–1498)<br/>Mona Lisa (c. 1503–1516)</td>
                            </tr>
                            <tr>
                                <td>Spouse</td>
                                <td>Louisa Hawkins<br/> ​(m. 1885; died 1906)​ <br/>Jean Leckie ​(m. 1907)</td>
                            </tr>
                            <tr>
                                <td>Children</td>
                                <td>5, including Adrian and Jean</td>
                            </tr>
                            <tr>
                                <td>Parents</td>
                                <td>Charles Altamont Doyle<br/>Mary Foley</td>
                            </tr>
                        </table>

                        <img src="./img/Arthur_Conan_Doyle_Signature.svg.png" alt="Signature of Arthur Conan Doyle" />
                        <div className="caption">Signature of Arthur Conan Doyle</div>
                        
                    </div>

                    {/* วิดีโอ */}
                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/I8992A5oAWM"
                        title="Who IS Sherlock Holmes - Neil McCaw"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen>
                    </iframe>

                    {/* เนื้อหา */}

                    {/* --------------------------- */}

                    <p>Sir Arthur Ignatius Conan Doyle (22 May 1859 – 7 July 1930) was a British writer and physician. He created the character Sherlock Holmes in 1887 for A Study in Scarlet, the first of four novels and fifty-six short stories about Holmes and Dr. Watson. The Sherlock Holmes stories are milestones in the field of crime fiction.</p>

                    {/* --------------------------- */}

                    {/* --------------------------- */}

                    <h2 id="name">Name</h2>

                    <p>Doyle is often referred to as "Sir Arthur Conan Doyle" or "Conan Doyle", implying that "Conan" is part of a compound surname rather than a middle name. However, his baptism entry in the register of St Mary's Cathedral, Edinburgh, gives "Arthur Ignatius Conan" as his given names and "Doyle" as his surname. It also names Michael Conan as his godfather.[1] The catalogues of the British Library and the Library of Congress treat "Doyle" alone as his surname.[2]</p>
                    <p>Steven Doyle, publisher of The Baker Street Journal, wrote: "Conan was Arthur's middle name. Shortly after he graduated from high school he began using Conan as a sort of surname. But technically his last name is simply 'Doyle'."[3] When knighted, he was gazetted as Doyle, not under the compound Conan Doyle.[4]</p>

                    {/* --------------------------- */}

                    {/* --------------------------- */}

                    <h2 id="early">Early life</h2>
                    
                    <p>Doyle was born on 22 May 1859 at 11 Picardy Place, Edinburgh, Scotland.[5][6] His father, Charles Altamont Doyle, was born in England, of Irish Catholic descent, and his mother, Mary (née Foley), was Irish Catholic. His parents married in 1855.[7] In 1864, the family scattered because of Charles's growing alcoholism. The children were temporarily housed across Edinburgh. Arthur lodged with Mary Burton, the aunt of a friend, at Liberton Bank House on Gilmerton Road, while studying at Newington Academy.[8]</p>
                    <p>In 1867, the family came together again and lived in squalid tenement flats at 3 Sciennes Place.[9] Doyle's father died in 1893, in the Crichton Royal, Dumfries, after many years of psychiatric illness.[10][11] Beginning at an early age, throughout his life Doyle wrote letters to his mother. Many of them were preserved.[12]</p>
                    <div className="image-block-right">
                        <img src="/img/Title_page_from_Arthur_Conan_Doyle's_thesis.jpg"
                        alt="Title page from Arthur Conan Doyle's thesis"/>
                        <div className="caption">Title page from Arthur Conan Doyle's thesis</div>
                    </div>
                    <p>Supported by wealthy uncles, Doyle was sent to England, to the Jesuit preparatory school Hodder Place, Stonyhurst in Lancashire, at the age of nine (1868–70). He went on to Stonyhurst College, which he attended until 1875. While Doyle was not unhappy at Stonyhurst, he said he did not have any fond memories of it because the school was run on medieval principles: the only subjects covered were rudiments, rhetoric, Euclidean geometry, algebra, and the classics.[13] Doyle commented later in his life that this academic system could be excused only "on the plea that any exercise, however stupid in itself, forms a sort of mental dumbbell by which one can improve one's mind".[13] He found the school harsh, noting that, instead of compassion and warmth, it favoured the threat of corporal punishment and ritual humiliation.[14]</p>
                    <div className="image-block-right">
                        <img src="/img/Arthur_Conan_Doyle_by_Herbert_Rose_Barraud_1893.jpg"
                        alt="Portrait of Doyle by Herbert Rose Barraud, 1893"/>
                        <div className="caption">Portrait of Doyle by Herbert Rose Barraud, 1893</div>
                    </div>
                    <p>From 1875 to 1876, he was educated at the Jesuit school Stella Matutina in Feldkirch, Austria.[9] His family decided that he would spend a year there in order to perfect his German and broaden his academic horizons.[15] He was raised Catholic but later rejected the faith and became an agnostic.[16] One source attributed his drift away from religion to the time he spent in the less strict Austrian school.[14] He also later became a spiritualist mystic.[17]</p>
                    
                    <h4 id="medical">Medical career</h4>

                    <p>From 1876 to 1881, Doyle studied medicine at the University of Edinburgh Medical School; during this period he spent time working in Aston (then a town in Warwickshire, now part of Birmingham), Sheffield and Ruyton-XI-Towns, Shropshire.[18] Also during this period, he studied practical botany at the Royal Botanic Garden in Edinburgh.[19] While studying, Doyle began writing short stories. His earliest extant fiction, "The Haunted Grange of Goresthorpe", was unsuccessfully submitted to Blackwood's Magazine.[9] His first published piece, "The Mystery of Sasassa Valley", a story set in South Africa, was printed in Chambers's Edinburgh Journal on 6 September 1879.[9][20] On 20 September 1879, he published his first academic article, "Gelsemium as a Poison" in the British Medical Journal,[9][21][22] a study which The Daily Telegraph regarded as potentially useful in a 21st-century murder investigation.[23]</p>
                    <div className="image-block-left">
                        <img src="/img/Professor_Challenger.jpg"
                        alt="Professor Challenger by Harry Rountree in the novella The Poison Belt published in The Strand Magazine"/>
                        <div className="caption">Professor Challenger by Harry Rountree in the novella The Poison Belt published in The Strand Magazine</div>
                    </div>
                    <p>Doyle was the doctor on the Greenland whaler Hope of Peterhead in 1880.[24] On 11 July 1880, John Gray's Hope and David Gray's Eclipse met up with the Eira and Leigh Smith. The photographer W. J. A. Grant took a photograph aboard the Eira of Doyle along with Smith, the Gray brothers, and ship's surgeon William Neale, who were members of the Smith expedition. That expedition explored Franz Josef Land, and led to the naming, on 18 August, of Cape Flora, Bell Island, Nightingale Sound, Gratton ("Uncle Joe") Island, and Mabel Island.[25]</p>
                    <p>After graduating with Bachelor of Medicine and Master of Surgery (M.B. C.M.) degrees from the University of Edinburgh in 1881, he was ship's surgeon on the SS Mayumba during a voyage to the West African coast.[9] He completed his Doctor of Medicine (M.D.) degree (an advanced degree beyond the basic medical qualification in the UK) with a dissertation on tabes dorsalis in 1885.[26][27]</p>
                    <p>In 1882, Doyle partnered with his former classmate George Turnavine Budd in a medical practice in Plymouth, but their relationship proved difficult, and Doyle soon left to set up an independent practice.[9][28] Arriving in Portsmouth in June 1882, with less than £10 (£1300 in 2023[29]) to his name, he set up a medical practice at 1 Bush Villas in Elm Grove, Southsea.[30] The practice was not successful. While waiting for patients, Doyle returned to writing fiction.</p>
                    <p>Doyle was a staunch supporter of compulsory vaccination and wrote several articles advocating the practice and denouncing the views of anti-vaccinators.[31][32]</p>
                    <p>In early 1891, Doyle embarked on the study of ophthalmology in Vienna. He had previously studied at the Portsmouth Eye Hospital in order to qualify to perform eye tests and prescribe glasses. Vienna had been suggested by his friend Vernon Morris as a place to spend six months and train to be an eye surgeon. But Doyle found it too difficult to understand the German medical terms being used in his classes in Vienna, and soon quit his studies there. For the rest of his two-month stay in Vienna, he pursued other activities, such as ice skating with his wife Louisa and drinking with Brinsley Richards of the London Times. He also wrote The Doings of Raffles Haw.</p>
                    <p>After visiting Venice and Milan, he spent a few days in Paris observing Edmund Landolt, an expert on diseases of the eye. Within three months of his departure for Vienna, Doyle returned to London. He opened a small office and consulting room at 2 Upper Wimpole Street, or 2 Devonshire Place as it was then. (There is today a Westminster City Council commemorative plaque over the front door.) He had no patients, according to his autobiography, and his efforts as an ophthalmologist were a failure.[33][34][35]</p>

                    <h4 id="literary">Literary career</h4>

                    <div className="image-block-right">
                        <img src="/img/285px-Sherlock_Holmes_Portrait_Paget.jpg"
                        alt="Portrait of Sherlock Holmes by Sidney Paget, 1904"/>
                        <div className="caption">Portrait of Sherlock Holmes by Sidney Paget, 1904</div>
                    </div>
                    <p>Doyle initially struggled to find a publisher. His first work featuring Sherlock Holmes and Dr. Watson, A Study in Scarlet, was written in three weeks when he was 27 and was accepted for publication by Ward Lock & Co on 20 November 1886, which gave Doyle £25 (equivalent to £3,500 in 2023) in exchange for all rights to the story. The piece appeared a year later in the Beeton's Christmas Annual and received good reviews in The Scotsman and the Glasgow Herald.[9]</p>
                    <p>Holmes was partially modelled on Doyle's former university teacher Joseph Bell. In 1892, in a letter to Bell, Doyle wrote, "It is most certainly to you that I owe Sherlock Holmes ... round the centre of deduction and inference and observation which I have heard you inculcate I have tried to build up a man",[36] and in his 1924 autobiography, he remarked, "It is no wonder that after the study of such a character [viz., Bell] I used and amplified his methods when in later life I tried to build up a scientific detective who solved cases on his own merits and not through the folly of the criminal."[37] Robert Louis Stevenson was able to recognise the strong similarity between Joseph Bell and Sherlock Holmes: "My compliments on your very ingenious and very interesting adventures of Sherlock Holmes. ... can this be my old friend Joe Bell?"[38] Other authors sometimes suggest additional influences—for instance, Edgar Allan Poe's character C. Auguste Dupin, who is mentioned, disparagingly, by Holmes in A Study in Scarlet.[39] Dr. (John) Watson owes his surname, but not any other obvious characteristic, to a Portsmouth medical colleague of Doyle's, Dr. James Watson.[40]</p>

                    <div className="image-block-right">
                        <img src="/img/Sherlock_Holmes_Statue,_Edinburgh.JPG"
                        alt="Sherlock Holmes statue in Edinburgh, erected opposite the birthplace of Doyle, which was demolished c. 1970"/>
                        <div className="caption">Sherlock Holmes statue in Edinburgh, erected opposite the birthplace of Doyle, which was demolished c. 1970</div>
                    </div>

                    <p>A sequel to A Study in Scarlet was commissioned, and The Sign of the Four appeared in Lippincott's Magazine in February 1890, under agreement with the Ward Lock company. Doyle felt grievously exploited by Ward Lock as an author new to the publishing world, and so, after this, he left them.[9] Short stories featuring Sherlock Holmes were published in the Strand Magazine. Doyle wrote the first five Holmes short stories from his office at 2 Devonshire Place.[41]</p>
                    <p>Doyle's attitude towards his most famous creation was ambivalent.[40] In November 1891, he wrote to his mother: "I think of slaying Holmes, ... and winding him up for good and all. He takes my mind from better things." His mother responded, "You won't! You can't! You mustn't!"[42] In an attempt to deflect publishers' demands for more Holmes stories, he raised his price to a level intended to discourage them, but found they were willing to pay even the large sums he asked.[40] As a result, he became one of the best-paid authors of his time.</p>
                    
                    <div className="image-block-left">
                        <img src="/img/AufSherlocksSpuren5.JPG"
                        alt="Statue of Holmes and the English Church in Meiringen"/>
                        <div className="caption">Statue of Holmes and the English Church in Meiringen</div>
                    </div>
                    <p>In December 1893, to dedicate more of his time to his historical novels, Doyle had Holmes and Professor Moriarty plunge to their deaths together down the Reichenbach Falls in the story "The Final Problem". Public outcry, however, led him to feature Holmes in 1901 in the novel The Hound of the Baskervilles. Holmes's fictional connection with the Reichenbach Falls is celebrated in the nearby town of Meiringen.</p>
                    <p>In 1903, Doyle published his first Holmes short story in ten years, "The Adventure of the Empty House", in which it was explained that only Moriarty had fallen, but since Holmes had other dangerous enemies—especially Colonel Sebastian Moran—he had arranged to make it look as if he too were dead. Holmes was ultimately featured in a total of 56 short stories—the last published in 1927—and four novels by Doyle, and has since appeared in many novels and stories by other authors.</p>
                    
                    {/* --------------------------- */}

                    <h2 id="in">In fiction</h2>

                    <p>Main article: Science and inventions of Leonardo da Vinci</p>
                    <p>Leonardo's approach to science was observational: he tried to understand a phenomenon by describing and depicting it in utmost detail and did not emphasise experiments or theoretical explanation. Since he lacked formal education in Latin and mathematics, contemporary scholars mostly ignored Leonardo the scientist, although he did teach himself Latin. His keen observations in many areas were noted, such as when he wrote "Il sole non si muove" ("The Sun does not move").[138]</p>
                    <p>In the 1490s he studied mathematics under Luca Pacioli and prepared a series of drawings of regular solids in a skeletal form to be engraved as plates for Pacioli's book Divina proportione, published in 1509.[37] While living in Milan, he studied light from the summit of Monte Rosa.[69] Scientific writings in his notebook on fossils have been considered as influential on early palaeontology.[139]</p>
                    <p>The content of his journals suggest that he was planning a series of treatises on a variety of subjects. A coherent treatise on anatomy is said to have been observed during a visit by Cardinal Louis d'Aragon's secretary in 1517.[140] Aspects of his work on the studies of anatomy, light and the landscape were assembled for publication by Melzi and eventually published as A Treatise on Painting in France and Italy in 1651 and Germany in 1724,[141] with engravings based upon drawings by the Classical painter Nicolas Poussin.[4] According to Arasse, the treatise, which in France went into 62 editions in fifty years, caused Leonardo to be seen as "the precursor of French academic thought on art."[37]</p>
                    <p>While Leonardo's experimentation followed scientific methods, a recent and exhaustive analysis of Leonardo as a scientist by Fritjof Capra argues that Leonardo was a fundamentally different kind of scientist from Galileo, Newton and other scientists who followed him in that, as a "Renaissance Man", his theorising and hypothesising integrated the arts and particularly painting.[142]</p>
                    
                    {/* --------------------------- */}

                    {/* --------------------------- */}

                </main>
            </div>
        </div>
    )
}