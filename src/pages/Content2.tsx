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
                                {open ? "▼" : "▲"} Early life and career
                            </button>
                            {open && (
                                <ul className="nested" id="bio-list">
                                    <li><a href="#early">Early life, 1475–1488</a></li>
                                    <li><a href="#apprenticeships">Apprenticeships, 1488–1492</a></li>
                                </ul>
                            )}
                        </li>
                        
                        <li><a href="#per">Personal life</a></li>
                        <li><a href="#legacy">Legacy</a></li>
                        
                    </ul>
                </nav>

                <main>
                    <h1 id="top">Michel Angelo</h1>

                    {/* กล่องข้อมูลส่วนตัว */}
                    <div className="infobox">
                        <img src="./img/Michelangelo_Daniele_da_Volterra_(dettaglio).jpg" alt="Portrait of Leonardo da Vinci"/>
                        <div className="caption">Portrait by Daniele da Volterra, c. 1545</div>

                        <h3>Michelangelo</h3>
                        <table>
                            <tr>
                                <td>Born</td>
                                <td>Michelangelo di Lodovico Buonarroti Simoni 6 March 1475 <br />Caprese, Republic of Florence</td>
                            </tr>
                            <tr>
                                <td>Died</td>
                                <td>18 February 1564 (aged 88)<br/>Rome, Papal States</td>
                            </tr>
                            <tr>
                                <td>Known for</td>
                                <td>Sculpture, painting, architecture, poetry</td>
                            </tr>
                            <tr>
                                <td>Notable work</td>
                                <td>Pietà (1498–1499)<br/>David (1501–1504)<br/>Madonna of Bruges (1503–1505)<br/>Sistine Chapel ceiling (1508–1512)<br/>The Creation of Adam (c. 1512)<br/>Moses (1513–1515)<br/>The Last Judgment (1536–1541)</td>
                            </tr>
                            <tr>
                                <td>Movement</td>
                                <td>High Renaissance, Mannerism</td>
                            </tr>
                        </table>

                        <img src="./img/Michelangelo_Signature2.png" alt="Signature of Michelangelo" />
                        <div className="caption">Signature of Michelangelo</div>
                        
                    </div>

                    {/* วิดีโอ */}
                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/fepw_YS28cY"
                        title="Michelangelo - A Revolution in Art | Documentary"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen>
                    </iframe>

                    {/* เนื้อหา */}

                    {/* --------------------------- */}

                    <p>Michelangelo di Lodovico Buonarroti Simoni[a] (6 March 1475 – 18 February 1564), known mononymously as Michelangelo,[b][1] was an Italian sculptor, painter, architect,[2] and poet of the High Renaissance. Born in the Republic of Florence, his work was inspired by models from classical antiquity and had a lasting influence on Western art. Michelangelo's creative abilities and mastery in a range of artistic arenas define him as an archetypal Renaissance man, along with his rival and elder contemporary, Leonardo da Vinci.[3] Given the sheer volume of surviving correspondence, sketches, and reminiscences, Michelangelo is one of the best-documented artists of the 16th century.[4] He was lauded by contemporary biographers as the most accomplished artist of his era.[5][6]</p>
                    <p>Michelangelo achieved fame early. Two of his best-known works, the Pietà and David, were sculpted before the age of 30. Although he did not consider himself a painter, Michelangelo created two of the most influential frescoes in the history of Western art: the scenes from Genesis on the ceiling of the Sistine Chapel in Rome,[7] and The Last Judgment on its altar wall. His design of the Laurentian Library pioneered Mannerist architecture.[8] At the age of 71, he succeeded Antonio da Sangallo the Younger as the architect of St. Peter's Basilica. Michelangelo transformed the plan so that the Western end was finished to his design, as was the dome, with some modification, after his death.</p>
                    <p>Michelangelo was the first Western artist whose biography was published while he was alive.[3] Three biographies were published during his lifetime. One of them, by Giorgio Vasari, proposed that Michelangelo's work transcended that of any artist living or dead, and was "supreme in not one art alone but in all three".[9]</p>
                    <p>In his lifetime, Michelangelo was often called Il Divino ("the divine one").[10] His contemporaries admired his terribilità—his ability to instill a sense of awe in viewers of his art. Attempts by subsequent artists to imitate[11] the expressive physicality of Michelangelo's style contributed to the rise of Mannerism, a short-lived movement in Western art between the High Renaissance and the Baroque.</p>
                    
                    <h2 id="Early">Early life and career</h2>
                    <h3 id="early">Early life, 1475–1488</h3>

                    <p>Michelangelo di Lodovico Buonarroti Simoni was born on 6 March 1475[c] in Caprese, known today as Caprese Michelangelo, a small town situated in Valtiberina,[12] near Arezzo, Tuscany.[13] For several generations, his family had been small-scale bankers in Florence; but the bank failed, and his father Ludovico briefly took a government post in Caprese.[3] At the time of Michelangelo's birth, his father was the town's judicial administrator and podestà (local administrator) of Chiusi della Verna. Michelangelo's mother was Francesca di Neri del Miniato di Siena.[14] The Buonarrotis claimed to descend from the Countess Matilde di Canossa—a claim that remains unproven, but which Michelangelo believed.[15]</p>
                    <p>Several months after Michelangelo's birth, the family returned to Florence, where he was raised. During his mother's later prolonged illness, and after her death in 1481 (when he was six years old), Michelangelo lived with a nanny and her husband, a stonecutter, in the town of Settignano, where his father owned a marble quarry and a small farm.[14] There the young boy gained his love for marble. As his biographer Giorgio Vasari quotes him:</p>
                    <p>If there is some good in me, it is because I was born in the subtle atmosphere of your country of Arezzo. Along with the milk of my nurse I received the knack of handling chisel and hammer, with which I make my figures.[13]</p>
                    
                    <h3 id="apprenticeships">Apprenticeships, 1488–1492</h3>        

                    <div className="image-block-right">
                        <img src="./img/330px-Buonarotti-scala.jpg"
                            alt="The Madonna of the Stairs (1490–1492), Michelangelo's earliest known work in marble"/>
                        <div className="caption">The Madonna of the Stairs (1490–1492), Michelangelo's earliest known work in marble</div>
                    </div>
                    
                    <p>As a young boy, Michelangelo was sent to the city of Florence to study grammar under the Humanist Francesco da Urbino.[13][16][d] Michelangelo showed no interest in his schooling, preferring to copy paintings from churches and seek the company of other painters.[16] Florence was at that time Italy's greatest centre of the arts and learning.[17] Art was sponsored by the Signoria (the town council), the merchant guilds, and wealthy patrons such as the Medici and their banking associates.[18] The Renaissance, a renewal of Classical scholarship and the arts, had its first flowering in Florence.[17] In the early 15th century, the architect Filippo Brunelleschi, having studied the remains of Classical buildings in Rome, had created two churches, San Lorenzo's and Santo Spirito, which embodied the Classical precepts.[19] The sculptor Lorenzo Ghiberti had laboured for 50 years to create the north and east bronze doors of the Baptistry, which Michelangelo was to describe as "The Gates of Paradise".[20] The exterior niches of the Church of Orsanmichele contained a gallery of works by the most acclaimed sculptors of Florence: Donatello, Ghiberti, Andrea del Verrocchio, and Nanni di Banco.[18] The interiors of the older churches were covered with frescos (mostly in Late Medieval, but also in the Early Renaissance style), begun by Giotto and continued by Masaccio in the Brancacci Chapel,[4] both of whose works Michelangelo studied and copied in drawings.[21]</p>
                    <p>During Michelangelo's childhood, a team of painters had been called from Florence to the Vatican to decorate the walls of the Sistine Chapel. Among them was Domenico Ghirlandaio, a master in fresco painting, perspective, figure drawing and portraiture who had the largest workshop in Florence.[18] In 1488, at the age of 13, Michelangelo was apprenticed to Ghirlandaio.[22] The next year, his father persuaded Ghirlandaio to pay Michelangelo as an artist, which was rare for someone that young.[23] When in 1489, Lorenzo de' Medici, de facto ruler of Florence, asked Ghirlandaio for his two best pupils, Ghirlandaio sent Michelangelo and Francesco Granacci.[24]</p>
                    <p>From 1490 to 1492, Michelangelo attended the Platonic Academy, a Humanist academy founded by the Medicis. There, his work and outlook were influenced by many of the most prominent philosophers and writers of the day, including Marsilio Ficino, Pico della Mirandola and Poliziano.[25] At this time, Michelangelo sculpted the reliefs Madonna of the Stairs and Battle of the Centaurs,[21] the latter based on a theme suggested by Poliziano and commissioned by Lorenzo de' Medici.[26] Michelangelo worked for a time with the sculptor Bertoldo di Giovanni. When he was 17, another pupil, Pietro Torrigiano, struck him on the nose, causing the disfigurement that is conspicuous in the portraits of Michelangelo.[27]</p>

                    <h3>Florence, 1499–1505</h3>

                    <div className="image-block-left">
                        <img src="/img/_David__by_Michelangelo_Fir_JBU005_denoised.jpg"
                            alt="David, completed by Michelangelo in 1504, is one of the most renowned works of the Renaissance."/>
                        <div className="caption">David, completed by Michelangelo in 1504, is one of the most renowned works of the Renaissance.</div>
                    </div>
                    
                    <p>Michelangelo returned to Florence in 1499. The Republic was changing after the fall of its leader, anti-Renaissance priest Girolamo Savonarola, who was executed in 1498, and the rise of the gonfaloniere Piero Soderini. Michelangelo was asked by the consuls of the Guild of Wool to complete an unfinished project begun 40 years earlier by Agostino di Duccio: a colossal statue of Carrara marble portraying David as a symbol of Florentine freedom to be placed on the gable of Florence Cathedral.[43] Michelangelo responded by completing his most famous work, the statue of David, in 1504. The masterwork definitively established his prominence as a sculptor of extraordinary technical skill and strength of symbolic imagination. A team of consultants, including Botticelli, Leonardo da Vinci, Filippino Lippi, Pietro Perugino, Lorenzo di Credi, Antonio and Giuliano da Sangallo, Andrea della Robbia, Cosimo Rosselli, Davide Ghirlandaio, Piero di Cosimo, Andrea Sansovino and Michelangelo's dear friend Granacci, was called together to decide upon its placement, ultimately the Piazza della Signoria, in front of the Palazzo Vecchio. It now stands in the Academia, and in 1910 a marble replica was raised in its place in the square.[44] In the same period of placing the David, Michelangelo may have been involved in creating the sculptural profile on Palazzo Vecchio's façade known as the Importuno di Michelangelo. The hypothesis[45] of Michelangelo's possible involvement in the creation of the profile is based on the strong resemblance of the latter to a profile drawn by the artist, datable to the beginning of the 16th century, now preserved in the Louvre.[46]</p>
                    <p>With the completion of the David came another commission. In early 1504 Leonardo da Vinci had been commissioned to paint The Battle of Anghiari in the council chamber of the Palazzo Vecchio, depicting the battle between Florence and Milan in 1440. Michelangelo was then commissioned to paint the Battle of Cascina. The two paintings are very different: Leonardo depicts soldiers fighting on horseback, while Michelangelo has soldiers being ambushed as they bathe in the river. Neither work was completed and both were lost forever when the chamber was refurbished. Both works were much admired, and copies remain of them, Leonardo's work having been copied by Rubens and Michelangelo's by Bastiano da Sangallo.[47]</p>
                    <p>Also during this period, Michelangelo was commissioned by Angelo Doni to paint a "Holy Family" as a present for his wife, Maddalena Strozzi. It is known as the Doni Madonna and hangs in the Uffizi Gallery,[48] still in its original magnificent frame, which Michelangelo may have designed.[49] He also may have painted the Madonna and Child with John the Baptist, known as the Manchester Madonna and now in the National Gallery, London.[50]</p>

                    {/* --------------------------- */}

                    {/* --------------------------- */}

                    <h2 id="per">Personal life</h2>

                    <div className="image-block-right">
                        <img src="./img/500px-Michelangelo,_ignudo_01.jpg"
                        alt="Ignudo fresco from 1509 on the Sistine Chapel ceiling"/>
                        <div className="caption">Ignudo fresco from 1509 on the Sistine Chapel ceiling</div>
                    </div>

                    <p>Michelangelo was a devout Catholic whose faith deepened at the end of his life.[84] Along with Raphael, he was enrolled in the Secular Franciscan Order.[85][better source needed]</p>
                    <p>His poetry includes the following closing lines from what is known as poem 285 (written in 1554): "Neither painting nor sculpture will be able any longer to calm my soul, now turned toward that divine love that opened his arms on the cross to take us in."[86][87]</p>
                    <p>Michelangelo was moderate in his personal life, and once told his apprentice, Ascanio Condivi: "However rich I may have been, I have always lived like a poor man."[88] Michelangelo's bank accounts and numerous deeds of purchase show that his net worth was about 50,000 gold ducats, more than many princes and dukes of his time.[89] Condivi said he was indifferent to food and drink, eating "more out of necessity than of pleasure"[88] and that he "often slept in his clothes and ... boots."[88] His biographer Paolo Giovio says, "His nature was so rough and uncouth that his domestic habits were incredibly squalid, and deprived posterity of any pupils who might have followed him."[90] This, however, may not have affected him, as he was by nature a solitary and melancholy person, bizzarro e fantastico, a man who "withdrew himself from the company of men."[91]</p>    
                    <p>In a letter from late 1542, Michelangelo blamed the tensions between Julius II and him on the envy of Bramante and Raphael, saying of the latter, "all he had in art, he got from me". According to Gian Paolo Lomazzo, Michelangelo and Raphael met once: the former was alone, while the latter was accompanied by several others. Michelangelo commented that he thought he had encountered the chief of police with such an assemblage, and Raphael replied that he thought he had met an executioner, as they are wont to walk alone.[101]</p>
                    
                    {/* --------------------------- */}

                    {/* --------------------------- */}

                    <h2 id="legacy">Legacy</h2>

                    <div className="image-block-right">
                        <img src="./img/Basílica_de_la_Santa_Cruz,_Florencia,_Italia,_2022-09-18,_DD_110.jpg"
                        alt="Tomb of Michelangelo (1578) by Giorgio Vasari in Santa Croce, Florence"/>
                        <div className="caption">Tomb of Michelangelo (1578) by Giorgio Vasari in Santa Croce, Florence</div>
                    </div>

                    <p>Michelangelo, with Leonardo da Vinci and Raphael, is one of the three giants of the Florentine High Renaissance. Although their names are often cited together, Michelangelo was younger than Leonardo by 23 years, and eight years older than Raphael. Because of his reclusive nature, he had little to do with either artist and outlived both of them by more than 40 years. Michelangelo took few sculpture students. He employed Granacci, who was his fellow pupil at the Medici Academy, and became one of several assistants on the Sistine Chapel ceiling.[59] Michelangelo appears to have used assistants mainly for the more manual tasks of preparing surfaces and grinding colours. Despite this, his works were to have a great influence on painters, sculptors and architects for many generations to come.</p>
                    <p>While Michelangelo's David is arguably the most famous nude of all time (it is called by the BBC "the world's most famous statue"),[130] some of his other works have had perhaps even greater impact on the course of art. The twisting forms and tensions of the Victory, the Bruges Madonna and the Medici Madonna make them the heralds of the Mannerist art. The unfinished giants for the tomb of Pope Julius II had profound effect on sculptors such as Rodin and Henry Moore.</p>
                    <p>Michelangelo's vestibule of the Laurentian Library was one of the earliest buildings to use classical forms in a plastic and expressive manner. This dynamic quality was later to find its major expression in his centrally planned St. Peter's, with its giant order, its rippling cornice and its upward-launching pointed dome. The dome of St. Peter's was to influence the building of churches for many centuries, including Sant'Andrea della Valle in Rome and St Paul's Cathedral, London, as well as the civic domes of public buildings and state capitals across the United States.</p>
                    <p>Artists who were directly influenced by Michelangelo include Raphael, whose monumental treatment of the figure in the School of Athens and The Expulsion of Heliodorus from the Temple owes much to Michelangelo, and whose fresco of Isaiah in Sant'Agostino closely imitates the older master's prophets.[131] Other artists, such as Pontormo, drew on the writhing forms of the Last Judgment and the frescoes of the Cappella Paolina.[132]</p>
                    <p>The Sistine Chapel ceiling was a work of unprecedented grandeur, both for its architectonic forms, to be imitated by many Baroque ceiling painters, and also for the wealth of its inventiveness in the study of figures. Vasari wrote:</p>
                    <p>The work has proved a veritable beacon to our art, of inestimable benefit to all painters, restoring light to a world that for centuries had been plunged into darkness. Indeed, painters no longer need to seek for new inventions, novel attitudes, clothed figures, fresh ways of expression, different arrangements, or sublime subjects, for this work contains every perfection possible under those headings.[117]</p>

                    {/* --------------------------- */}

                    {/* --------------------------- */}

                </main>
            </div>
        </div>
    )
}