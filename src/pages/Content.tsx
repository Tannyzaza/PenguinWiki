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
                                    <li><a href="#early">Early life (1452–1472)</a></li>
                                    <li><a href="#first1472">First Florentine period (1472 – c. 1482)</a></li>
                                    <li><a href="#First1482">First Milanese period (c. 1482–1499)</a></li>
                                    <li><a href="#Second1500">Second Florentine period (1500–1508)</a></li>
                                    <li><a href="#Second1508">Second Milanese period (1508–1513)</a></li>
                                    <li><a href="#rome">Rome and France (1513–1519)</a></li>
                                    <li><a href="#death">Death</a></li>
                                </ul>
                            )}
                        </li>
                        
                        <li><a href="#per">Personal life</a></li>
                        <li><a href="#paintings">Paintings</a></li>
                        <li><a href="#science">Science and inventions</a></li>
                        <li><a href="#legacy">Legacy</a></li>
                        <li><a href="#Location">Location of remains</a></li>
                        
                    </ul>
                </nav>

                <main>
                    <h1 id="top">Leonardo da Vinci</h1>

                    {/* กล่องข้อมูลส่วนตัว */}
                    <div className="infobox">
                        <img src="./img/Francesco_Melzi_-_Portrait_of_Leonardo.png" alt="Portrait of Leonardo da Vinci"/>
                        <div className="caption">Potrait of Leonardo da Vinci</div>

                        <h3>Leonardo da Vinci</h3>
                        <table>
                            <tr>
                                <td>Born</td>
                                <td>15 April 1452 <br />Vinci, Republic of Florence</td>
                            </tr>
                            <tr>
                                <td>Died</td>
                                <td>2 May 1519 (aged 67)<br/>Clos Lucé, Amboise, Kingdom of France</td>
                            </tr>
                            <tr>
                                <td>Resting place</td>
                                <td>Château d'Amboise</td>
                            </tr>
                            <tr>
                                <td>Education</td>
                                <td>Studio of Andrea del Verrocchio</td>
                            </tr>
                            <tr>
                                <td>Years active</td>
                                <td>1470–1519</td>
                            </tr>
                            <tr>
                                <td>Known for</td>
                                <td>Painting, drawing, engineering, anatomical studies, hydrology, botany, optics, geology</td>
                            </tr>
                            <tr>
                                <td>Notable work</td>
                                <td>Virgin of the Rocks <br/>(c. 1483–1493)<br/>Lady with an Ermine <br/>(c. 1489–1491)<br/>The Vitruvian Man (c. 1490)<br/>The Last Supper <br/>(c. 1495–1498)<br/>Mona Lisa (c. 1503–1516)</td>
                            </tr>
                            <tr>
                                <td>Movement</td>
                                <td>High Renaissance</td>
                            </tr>
                            <tr>
                                <td>Family</td>
                                <td>Da Vinci</td>
                            </tr>
                        </table>

                        <img src="./img/Firma_de_Leonardo_Da_Vinci.svg.png" alt="Mona Lisa By Leonardo Da Vinci" />
                        <div className="caption">Signature of Leonardo da Vinci</div>
                        
                    </div>

                    {/* วิดีโอ */}
                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/ROTsA2-2b7Q"
                        title="Leonardo da Vinci Documentary"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen>
                    </iframe>

                    {/* เนื้อหา */}

                    {/* --------------------------- */}

                    <p>Leonardo di ser Piero da Vinci[b] (15 April 1452 – 2 May 1519) was an Italian polymath of the High Renaissance who was active as a painter, draughtsman, engineer, scientist, theorist, sculptor, and architect.[3] While his fame initially rested on his achievements as a painter, he has also become known for his notebooks, in which he made drawings and notes on a variety of subjects, including anatomy, astronomy, botany, cartography, painting, and palaeontology. Leonardo is widely regarded to have been a genius who epitomised the Renaissance humanist ideal,[4] and his collective works comprise a contribution to later generations of artists matched only by that of his younger contemporary Michelangelo.[3][4]</p>
                    <p>Born out of wedlock to a successful notary and a lower-class woman in, or near, Vinci, he was educated in Florence by the Italian painter and sculptor Andrea del Verrocchio. He began his career in the city, but then spent much time in the service of Ludovico Sforza in Milan. Later, he worked in Florence and Milan again, as well as briefly in Rome, all while attracting a large following of imitators and students. Upon the invitation of Francis I, he spent his last three years in France, where he died in 1519. Since his death, there has not been a time where his achievements, diverse interests, personal life, and empirical thinking have failed to incite interest and admiration,[3][4] making him a frequent namesake and subject in culture.</p>
                    <p>Leonardo is identified as one of the greatest painters in the history of Western art and is often credited as the founder of the High Renaissance.[3] Despite having many lost works and fewer than 25 attributed major works – including numerous unfinished works – he created some of the most influential paintings in the Western canon.[3] The Mona Lisa is his best known work and is the world's most famous individual painting. The Last Supper is the most reproduced religious painting of all time and his Vitruvian Man drawing is also regarded as a cultural icon. In 2017, Salvator Mundi, attributed in whole or part to Leonardo,[5] was sold at auction for US$450.3 million, setting a new record for the most expensive painting ever sold at public auction.</p>
                    <p>Revered for his technological ingenuity, he conceptualised flying machines, a type of armoured fighting vehicle, concentrated solar power, a ratio machine that could be used in an adding machine,[6][7] and the double hull. Relatively few of his designs were constructed or were even feasible during his lifetime, as the modern scientific approaches to metallurgy and engineering were only in their infancy during the Renaissance. Some of his smaller inventions, however, entered the world of manufacturing unheralded, such as an automated bobbin winder and a machine for testing the tensile strength of wire. He made substantial discoveries in anatomy, civil engineering, hydrodynamics, geology, optics, and tribology, but he did not publish his findings and they had little to no direct influence on subsequent science.[8]</p>
                    
                    <h2 id="bio">Biography</h2>
                    <h4 id="early">Early life (1452–1472)</h4>
                    <h3>Birth and Background</h3>
                    
                    
                    <div className="content1">
                        <div className="image-block-right">
                            <img src="./img/Baptism_record_of_Leonardo_Da_Vinci.jpg" alt="Baptism record of Leonardo da Vinci" />
                            <div className="caption">Baptism record of Leonardo da Vinci</div>
                        </div>
                    </div>

                    <p>Leonardo da Vinci, properly named Leonardo di ser Piero da Vinci[b] ("Leonardo, son of ser Piero from Vinci"),[9][10][c] was born on 15 April 1452 in, or close to, the Tuscan hill town of Vinci, Italy 20 miles from Florence.[11][12][d] He was born out of wedlock to Piero da Vinci (Ser Piero da Vinci d'Antonio di ser Piero di ser Guido; 1426–1504),[16] a Florentine legal notary,[11] and Caterina di Meo Lippi (c. 1434–1494), from the lower class.[17][18][e] It remains uncertain where Leonardo was born; the traditional account, from a local oral tradition recorded by the historian Emanuele Repetti,[21] is that he was born in Anchiano, a country hamlet that would have offered sufficient privacy for the illegitimate birth, though it is still possible he was born in a house in Florence that Ser Piero almost certainly had.[22][a] Leonardo's parents both married separately the year after his birth. Caterina – who later appears in Leonardo's notes as only "Caterina" or "Catelina" – is usually identified as the Caterina Buti del Vacca, who married the local artisan Antonio di Piero Buti del Vacca, nicknamed L'Accattabriga, 'the quarrelsome one'.[17][21] Having been betrothed to her the previous year, Ser Piero married Albiera Amadori and after her death in 1464, went on to have three subsequent marriages.[21][23][f] From all the marriages, Leonardo eventually had 16 half-siblings (of whom 11 survived infancy)[24] who were much younger than he (the last was born when Leonardo was 46 years old)[24] and with whom he had very little contact.[g]</p>

                    <div className="image-block-left">
                        <img src="./img/Geburtshaus_von_Leonardo_da_Vinci_in_Vinci_(Toskana).jpg"
                            alt="The possible birthplace and childhood home of Leonardo in Anchiano, Vinci, Italy"/>
                        <div className="caption">The possible birthplace and childhood home of Leonardo in Anchiano, Vinci, Italy</div>
                    </div>

                    <p>Very little is known about Leonardo's childhood and much is shrouded in myth, partially because of his biography in the frequently apocryphal Lives of the Most Excellent Painters, Sculptors, and Architects (1550) by 16th-century art historian Giorgio Vasari.[27][28] Tax records indicate that by at least 1457 he lived in the household of his paternal grandfather, Antonio da Vinci,[11] but it is possible that he spent the years before then in the care of his mother in Vinci, either Anchiano or Campo Zeppi in the parish of San Pantaleone.[29][30] He is thought to have been close to his uncle, Francesco da Vinci,[3] but his father was probably in Florence most of the time.[11] Ser Piero, who was the descendant of a long line of notaries, established an official residence in Florence by at least 1469 and had a successful career.[11] Despite his family history, Leonardo only received a basic and informal education in (vernacular) writing, reading, and mathematics; possibly because his artistic talents were recognised early, so his family decided to focus their attention there.[11]</p>
                    <p>Later in life, Leonardo recorded his earliest memory, now in the Codex Atlanticus.[31] While writing on the flight of birds, he recalled as an infant when a kite came to his cradle and opened his mouth with its tail; commentators still debate whether the anecdote was an actual memory or a fantasy.[32]</p>
                    
                    <h4>Verrocchio's workshop</h4>

                    <div className="image-block-right">
                        <img src="./img/Andrea_del_Verrocchio,_Leonardo_da_Vinci_-_Baptism_of_Christ_-_Uffizi.jpg"
                            alt="The Baptism of Christ (1472–1475) by Verrocchio and Leonardo, Uffizi Gallery"/>
                        <div className="caption">The Baptism of Christ (1472–1475) by Verrocchio and Leonardo,<br/> Uffizi Gallery</div>
                    </div>
                    
                    <p>In the mid-1460s, Leonardo's family moved to Florence, which at the time was the centre of Christian Humanist thought and culture.[33] Around the age of 14,[25] he became a garzone (studio boy) in the workshop of Andrea del Verrocchio, who was the leading Florentine painter and sculptor of his time.[33] This was about the time of the death of Verrocchio's master, the great sculptor Donatello.[h] Leonardo became an apprentice by the age of 17 and remained in training for seven years.[35] Other famous painters apprenticed in the workshop or associated with it include Ghirlandaio, Perugino, Botticelli, and Lorenzo di Credi.[36][37] Leonardo was exposed to both theoretical training and a wide range of technical skills,[38] including drafting, chemistry, metallurgy, metal working, plaster casting, leather working, mechanics, and woodwork, as well as the artistic skills of drawing, painting, sculpting, and modelling.[39][i]</p>
                    <p>Leonardo was a contemporary of Botticelli, Ghirlandaio and Perugino, who were all slightly older than he was.[40] He would have met them at the workshop of Verrocchio or at the Platonic Academy of the Medici.[36] Florence was ornamented by the works of artists such as Donatello's contemporaries Masaccio, whose figurative frescoes were imbued with realism and emotion, and Ghiberti, whose Gates of Paradise, gleaming with gold leaf, displayed the art of combining complex figure compositions with detailed architectural backgrounds. Piero della Francesca had made a detailed study of perspective,[41] and was the first painter to make a scientific study of light. These studies and Leon Battista Alberti's treatise De pictura were to have a profound effect on younger artists and in particular on Leonardo's own observations and artworks.[34][42]</p>
                    <p>Much of the painting in Verrocchio's workshop was done by his assistants. According to Vasari, Leonardo collaborated with Verrocchio on his The Baptism of Christ (c. 1472–1475), painting the young angel holding Jesus's robe with skill so far superior to his master's that Verrocchio purportedly put down his brush and never painted again[‡ 1] (the latter claim probably being apocryphal).[14] The new technique of oil paint was applied to areas of the mostly tempera work, including the landscape, the rocks seen through the brown mountain stream, and much of Jesus's figure, indicating Leonardo's hand.[43] Additionally, Leonardo may have been a model for two works by Verrocchio: the bronze statue of David in the Bargello and the archangel Raphael in Tobias and the Angel.[14]</p>
                    <p>Vasari tells a story of Leonardo as a very young man: a local peasant made himself a round buckler shield and requested that Ser Piero have it painted for him. Leonardo, inspired by the story of Medusa, responded with a painting of a monster spitting fire that was so terrifying that his father bought a different shield to give to the peasant and sold Leonardo's to a Florentine art dealer for 100 ducats, who in turn sold it to the Duke of Milan.[‡ 2]</p>

                    <h4 id="first1472">First Florentine period (1472 – c. 1482)</h4>

                    <div className="image-block-right">
                        <img src="/img/Adoration_of_the_Magi_(Leonardo).jpg"
                            alt="Adoration of the Magi c. 1478–1482,[d 1] Uffizi, Florence"/>
                        <div className="caption">Adoration of the Magi c. 1478–1482,[d 1] Uffizi, Florence</div>
                    </div>
                    
                    <p>By 1472, at the age of 20, Leonardo qualified as a master in the Guild of Saint Luke, the guild of artists and doctors of medicine,[j] but even after his father set him up in his own workshop, his attachment to Verrocchio was such that he continued to collaborate and live with him.[36][44] Leonardo's earliest known dated work is a 1473 pen-and-ink drawing of the Arno valley (see below).[37][45][k] According to Vasari, the young Leonardo was the first to suggest making the Arno river a navigable channel between Florence and Pisa.[46]</p>
                    <p>In January 1478, Leonardo received an independent commission to paint an altarpiece for the Chapel of Saint Bernard in the Florentine town hall, the Palazzo della Signoria,[47] an indication of his independence from Verrocchio's studio. An anonymous early biographer, known as Anonimo Gaddiano, claims that in 1480 Leonardo was living with the Medici and often worked in the garden of the Piazza San Marco, Florence, where a Neoplatonic academy of artists, poets and philosophers organised by the Medici met.[14][l] In March 1481, he received a commission from the monks of San Donato in Scopeto for The Adoration of the Magi.[48] Neither of these initial commissions were completed, being abandoned when Leonardo went to offer his services to Duke of Milan Ludovico Sforza. Leonardo wrote Sforza a letter which described the diverse things that he could achieve in the fields of engineering and weapon design, and mentioned that he could paint.[37][49] He brought with him a silver string instrument – either a lute or lyre – in the form of a horse's head.[49]</p>
                    <p>With Alberti, Leonardo visited the home of the Medici and through them came to know the older Humanist philosophers of whom Marsiglio Ficino, proponent of Neoplatonism; Cristoforo Landino, writer of commentaries on Classical writings, and John Argyropoulos, teacher of Greek and translator of Aristotle were the foremost. Also associated with the Platonic Academy of the Medici was Leonardo's contemporary, the brilliant young poet and philosopher Pico della Mirandola.[40][42][50] In 1482, Leonardo was sent as an ambassador by Lorenzo de' Medici to Ludovico il Moro, who ruled Milan between 1479 and 1499.[40][14]</p>

                    <div className="image-block-left">
                        <img src="/img/Leonardo_da_Vinci_Madonna_of_the_Carnation.jpg"
                        alt="Landscape of the Arno Valley (1473)"/>
                        <div className="caption">Landscape of the Arno Valley (1473)</div>
                    </div>
                    <div className="image-block-left">
                        <img src="/img/Paisagem_do_Arno_-_Leonardo_da_Vinci.jpg"
                        alt="Adoration of the Magi c. 1478–1482,[d 1] Uffizi, Florence"/>
                        <div className="caption">Adoration of the Magi c. 1478–1482,[d 1] Uffizi, Florence</div>
                    </div>
                    <div className="image-block-left">
                        <img src="/img/Leonardo_da_Vinci_-_Ginevra_de'_Benci_-_Google_Art_Project.jpg"
                        alt="Ginevra de' Benci, c. 1474–1480, National Gallery of Art, Washington D.C."/>
                        <div className="caption">Ginevra de' Benci, c. 1474–1480, National Gallery of Art, Washington D.C.</div>
                    </div>
                    <div className="image-block-left">
                        <img src="/img/250px-Madonna_benois_01.jpg"
                        alt="Benois Madonna, c. 1478–1481, Hermitage, Saint Petersburg"/>
                        <div className="caption">Benois Madonna, c. 1478–1481, Hermitage, Saint Petersburg</div>
                    </div>


                    <h4 id="First1482" className="First1482 clear-both">First Milanese period (c. 1482–1499)</h4>

                    <div className="image-block-right">
                        <img src="./img/330px-Leonardo_Da_Vinci_-_Vergine_delle_Rocce_(Louvre).jpg"
                        alt="Virgin of the Rocks, c. 1483–1493,[d 2] Louvre version"/>
                        <div className="caption">Virgin of the Rocks, c. 1483–1493,[d 2] Louvre version</div>
                    </div>
                    <p>Leonardo worked in Milan from 1482 until 1499. He was commissioned to paint the Virgin of the Rocks for the Confraternity of the Immaculate Conception and The Last Supper for the monastery of Santa Maria delle Grazie.[51] In the spring of 1485, Leonardo travelled to Hungary (on behalf of Sforza) to meet king Matthias Corvinus, and was commissioned by him to paint a Madonna.[52] In 1490 he was called as a consultant, together with Francesco di Giorgio Martini, for the building site of the cathedral of Pavia[53][54] and was struck by the equestrian statue of Regisole, of which he left a sketch.[55] Leonardo was employed on many other projects for Sforza, such as preparation of floats and pageants for special occasions; a drawing of, and wooden model for, a competition to design the cupola for Milan Cathedral;[56] and a model for a huge equestrian monument to Ludovico's predecessor Francesco Sforza. This would have surpassed in size the only two large equestrian statues of the Renaissance, Donatello's Gattamelata in Padua and Verrocchio's Bartolomeo Colleoni in Venice, and became known as the Gran Cavallo.[37] Leonardo completed a model for the horse and made detailed plans for its casting,[37] but in November 1494, Ludovico gave the metal to his brother-in-law to be used for a cannon to defend the city from Charles VIII of France.[37]</p>
                    <p>Contemporary correspondence records that Leonardo and his assistants were commissioned by the Duke of Milan to paint the Sala delle Asse in the Sforza Castle, c. 1498.[57] The project became a trompe-l'œil decoration that made the great hall appear to be a pergola created by the interwoven limbs of sixteen mulberry trees,[58] whose canopy included an intricate labyrinth of leaves and knots on the ceiling.[59]</p>

                    <h4 id="Second1500">Second Florentine period (1500–1508)</h4>

                    <div className="image-block-right">
                        <img src="./img/Leonardo_da_Vinci_-_Virgin_and_Child_with_Ss_Anne_and_John_the_Baptist.jpg"
                        alt="The Virgin and Child with Saint Anne and Saint John the Baptist, c. 1499–1508, National Gallery, London"/>
                        <div className="caption">The Virgin and Child with Saint Anne and Saint John the Baptist, c. 1499–1508, National Gallery, London</div>
                    </div>
                    <p>When Ludovico Sforza was overthrown by France in 1500, Leonardo fled Milan for Venice, accompanied by his assistant Salaì and friend, the mathematician Luca Pacioli.[61] In Venice, Leonardo was employed as a military architect and engineer, devising methods to defend the city from naval attack.[36] On his return to Florence in 1500, he and his household were guests of the Servite monks at the monastery of Santissima Annunziata and were provided with a workshop where, according to Vasari, Leonardo created the cartoon of The Virgin and Child with Saint Anne and Saint John the Baptist, a work that won such admiration that "men [and] women, young and old" flocked to see it "as if they were going to a solemn festival."[‡ 3][m]</p>
                    <p>In Cesena in 1502, Leonardo entered the service of Cesare Borgia, the son of Pope Alexander VI, acting as a military architect and engineer and travelling throughout Italy with his patron.[61] Leonardo created a map of Cesare Borgia's stronghold, a town plan of Imola in order to win his patronage. Upon seeing it, Cesare hired Leonardo as his chief military engineer and architect. Later in the year, Leonardo produced another map for his patron, one of Chiana Valley, Tuscany, so as to give his patron a better overlay of the land and greater strategic position. He created this map in conjunction with his other project of constructing a dam from the sea to Florence, in order to allow a supply of water to sustain the canal during all seasons.</p>
                    <p>Leonardo had left Borgia's service and returned to Florence by early 1503,[63] where he rejoined the Guild of Saint Luke on 18 October of that year. By this same month, Leonardo had begun working on a portrait of Lisa del Giocondo, the model for the Mona Lisa,[64][65] which he would continue working on until his twilight years. In January 1504, he was part of a committee formed to recommend where Michelangelo's statue of David should be placed.[66] He then spent two years in Florence designing and painting a mural of The Battle of Anghiari for the Signoria,[61] with Michelangelo designing its companion piece, The Battle of Cascina.[n]</p>
                    <p>In 1506, Leonardo was summoned to Milan by Charles II d'Amboise, the acting French governor of the city.[69] There, Leonardo took on another pupil, Count Francesco Melzi, the son of a Lombard aristocrat, who is considered to have been his favourite student.[36] The Council of Florence wished Leonardo to return promptly to finish The Battle of Anghiari, but he was given leave at the behest of Louis XII, who considered commissioning the artist to make some portraits.[69] Leonardo may have commenced a project for an equestrian figure of d'Amboise;[70] a wax model attributed to him survives and would be the only extant example of Leonardo's sculpture, but the attribution is not widely accepted. Leonardo was otherwise free to pursue his scientific interests.[69] Many of Leonardo's most prominent pupils either knew or worked with him in Milan,[36] including Bernardino Luini, Giovanni Antonio Boltraffio, and Marco d'Oggiono. In 1507, Leonardo was in Florence sorting out a dispute with his brothers over the estate of his father, who had died in 1504.</p>

                    <h4 id="Second1508">Second Florentine period (1500–1508)</h4>
                    <p>By 1508, Leonardo was back in Milan, living in his own house in Porta Orientale in the parish of Santa Babila.[71]</p>
                    <p>In 1512, Leonardo was working on plans for an equestrian monument for Gian Giacomo Trivulzio, but this was prevented by an invasion of a confederation of Swiss, Spanish and Venetian forces, which drove the French from Milan. Leonardo stayed in the city, spending several months in 1513 at the Medici's Vaprio d'Adda villa.[72]</p>
                    
                    <h4 id="rome">Rome and France (1513–1519)</h4>
                    <div className="image-block-right">
                        <img src="./img/Leonardo_da_Vinci_-_A_deluge_-_Google_Art_Project.jpg" 
                        alt="An apocalyptic deluge drawn in black chalk by Leonardo near the end of his life (part of a series of 10, paired with written description in his notebooks)[73]"/>
                        <div className="caption">An apocalyptic deluge drawn in black chalk by Leonardo near the end of his life (part of a series of 10, paired with written description in his notebooks)[73]</div>
                    </div>
                    <p>In March 1513, Lorenzo de' Medici's son Giovanni assumed the papacy (as Leo X); Leonardo went to Rome that September, where he was received by the pope's brother Giuliano.[72] From September 1513 to 1516, Leonardo spent much of his time living in the Belvedere Courtyard in the Apostolic Palace, where Michelangelo and Raphael were both active.[71] Leonardo was given an allowance of 33 ducats a month and, according to Vasari, decorated a lizard with scales dipped in quicksilver.[74] The pope gave him a painting commission of unknown subject matter, but cancelled it when the artist set about developing a new kind of varnish.[74][o] Leonardo became ill, in what may have been the first of multiple strokes leading to his death.[74] He practised botany in the Vatican Gardens, and was commissioned to make plans for the Pope's proposed draining of the Pontine Marshes.[75] He also dissected cadavers, making notes for a treatise on vocal cords;[76] these he gave to an official in hopes of regaining the Pope's favour, but he was unsuccessful.[74]</p>
                    <p>In October 1515, King Francis I of France recaptured Milan.[48][p] On 21 March 1516 Antonio Maria Pallavicini, the French ambassador to the Holy See, received a letter sent from Lyon a week previously by the royal advisor Guillaume Gouffier, seigneur de Bonnivet, containing the French king's instructions to assist Leonardo in his relocation to France and to inform the artist that the King was eagerly awaiting his arrival. Pallavicini was also asked to reassure Leonardo that he would be well received at court, both by the King and by his mother, Louise of Savoy.[78] Leonardo entered Francis's service later that year, and was given the use of the manor house Clos Lucé near the King's residence at the royal Château d'Amboise. He was frequently visited by Francis, and drew plans for an immense castle town the King intended to erect at Romorantin. He also made a mechanical lion, which during a pageant walked towards the King and – upon being struck by a wand – opened its chest to reveal a cluster of lilies.[79][‡ 3][q]</p>
                    <p>Leonardo was accompanied during this time by his friend and apprentice Francesco Melzi, and was supported by a pension totalling 10,000 scudi.[71] At some point, Melzi drew a portrait of Leonardo; the only others known from his lifetime were a sketch by an unknown assistant on the back of one of Leonardo's studies (c. 1517)[81] and a drawing by Giovanni Ambrogio Figino depicting an elderly Leonardo with his right arm wrapped in clothing.[82][r] The latter, in addition to the record of an October 1517 visit by Louis d'Aragon,[s] confirms an account of Leonardo's right hand being paralytic when he was 65,[85] which may indicate why he left works such as the Mona Lisa unfinished.[83][86][87] He continued to work at some capacity until eventually becoming ill and bedridden for several months.[85]</p>

                    <h4 id="death">Death</h4>
                    <div className="image-block-left">
                        <img src="./img/The_castle_of_Amboise.jpg"
                        alt="Drawing of the Château d'Amboise (c. 1518) attributed to Francesco Melzi"/>
                        <div className="caption">Drawing of the Château d'Amboise (c. 1518) attributed to Francesco Melzi</div>
                    </div>
                    <p>Leonardo died at Clos Lucé on 2 May 1519 at the age of 67, possibly of a stroke.[88][87][89] Francis I had become a close friend. Vasari describes Leonardo as lamenting on his deathbed, full of repentance, that "he had offended against God and men by failing to practice his art as he should have done."[90] Vasari states that in his last days, Leonardo sent for a priest to make his confession and to receive the Holy Sacrament.[‡ 4] Vasari also records that the King held Leonardo's head in his arms as he died, although this story may be legend rather than fact.[t][u] In accordance with his will, sixty beggars carrying tapers followed Leonardo's casket.[50][v] Melzi was the principal heir and executor, receiving, as well as money, Leonardo's paintings, tools, library and personal effects. Leonardo's other long-time pupil and companion, Salaì, and his servant Baptista de Vilanis, each received half of Leonardo's vineyards.[92] His brothers received land, and his serving woman received a fur-lined cloak. On 12 August 1519, Leonardo's remains were interred in the Collegiate Church of Saint Florentin at the Château d'Amboise.[93]</p>
                    <p>Some 20 years after Leonardo's death, Francis was reported by the goldsmith and sculptor Benvenuto Cellini as saying: "There had never been another man born in the world who knew as much as Leonardo, not so much about painting, sculpture and architecture, as that he was a very great philosopher."[94]</p>
                    <p>Salaì, or Il Salaino ("The Little Unclean One", i.e., the devil), entered Leonardo's household in 1490 as an assistant. After only a year, Leonardo made a list of his misdemeanours, calling him "a thief, a liar, stubborn, and a glutton," after he had made off with money and valuables on at least five occasions and spent a fortune on clothes.[95] Nevertheless, Leonardo treated him with great indulgence, and he remained in Leonardo's household for the next thirty years.[96] Salaì executed paintings under the name of Andrea Salaì, but although Vasari claims that Leonardo "taught him many things about painting,"[‡ 3] his work is generally considered to be of less artistic merit than others among Leonardo's pupils, such as Marco d'Oggiono and Boltraffio.</p>
                    
                    {/* --------------------------- */}

                    {/* --------------------------- */}

                    <h2 id="per">Personal life</h2>

                    <div className="image-block-right">
                        <img src="./img/Leonardo_da_Vinci_-_Saint_John_the_Baptist_C2RMF_retouched.jpg"
                        alt="Saint John the Baptist c. 1507–1516,[d 3] Louvre. Leonardo is thought to have used Salaì as the model.[98.]"/>
                        <div className="caption">Saint John the Baptist c. 1507–1516,[d 3] Louvre. Leonardo is thought to have used Salaì as the model.[98.]</div>
                    </div>

                    <p>Main article: Personal life of Leonardo da Vinci</p>
                    <p>Despite the thousands of pages Leonardo left in notebooks and manuscripts, he scarcely made reference to his personal life.[2]</p>
                    <p>Within Leonardo's lifetime, his extraordinary powers of invention, his "great physical beauty" and "infinite grace," as described by Vasari,[‡ 5] as well as all other aspects of his life, attracted the curiosity of others. One such aspect was his love for animals, likely including vegetarianism and according to Vasari, a habit of purchasing caged birds and releasing them.[99][‡ 6]</p>
                    <p>Leonardo had many friends who are now notable either in their fields or for their historical significance, including mathematician Luca Pacioli,[100] with whom he collaborated on the book Divina proportione in the 1490s. Leonardo appears to have had no close relationships with women except for his friendship with Cecilia Gallerani and the two Este sisters, Beatrice and Isabella.[101] While on a journey that took him through Mantua, he drew a portrait of Isabella that appears to have been used to create a painted portrait, now lost.[36]</p>
                    <p>Beyond friendship, Leonardo kept his private life secret. His sexuality has been the subject of satire, analysis, and speculation. This trend began in the mid-16th century and was revived in the 19th and 20th centuries, most notably by Sigmund Freud in his Leonardo da Vinci, A Memory of His Childhood.[102] Leonardo's most intimate relationships were perhaps with his pupils Salaì and Melzi. Melzi, writing to inform Leonardo's brothers of his death, described Leonardo's feelings for his pupils as both loving and passionate. It has been claimed since the 16th century that these relationships were of a sexual or erotic nature. Walter Isaacson in his biography of Leonardo makes explicit his opinion that the relations with Salaì were intimate and homosexual.[103]</p>
                    <p>In 1476, when he was aged twenty-four, court records show that Leonardo and three other young men were charged with sodomy in an incident involving a known male prostitute. The charges were dismissed for lack of evidence, and there is speculation that since one of the accused, Lionardo de Tornabuoni, was related to Lorenzo de' Medici, the family exerted its influence to secure the dismissal.[104] Since that date much has been written about his presumed homosexuality[105] and its role in his art, particularly in the androgyny and eroticism manifested in Saint John the Baptist and Bacchus and more explicitly in erotic drawings.[106][98][w]</p>
                    
                    {/* --------------------------- */}

                    {/* --------------------------- */}

                    <h2 id="paintings">Paintings</h2>
                    <p>See also: List of works by Leonardo da Vinci</p>
                    <p>Despite the recent awareness and admiration of Leonardo as a scientist and inventor, for the better part of four hundred years his fame rested on his achievements as a painter. A handful of works that are either authenticated or attributed to him have been regarded as among the great masterpieces. These paintings are famous for a variety of qualities that have been much imitated by students and discussed at great length by connoisseurs and critics. By the 1490s Leonardo had already been described as a "Divine" painter.[108]</p>
                    <p>Among the qualities that make Leonardo's work unique are his innovative techniques for laying on the paint; his detailed knowledge of anatomy, light, botany and geology; his interest in physiognomy and the way humans register emotion in expression and gesture; his innovative use of the human form in figurative composition; and his use of subtle gradation of tone. All these qualities come together in his most famous painted works, the Mona Lisa, the Last Supper, and the Virgin of the Rocks.[x]</p>
                    
                    {/* --------------------------- */}

                    <h2 id="science">Science and inventions</h2>

                    <div className="image-block-right">
                        <img src="/img/De_divina_proportione_-_Vigintisex_Basium_Planum_Vacuum.jpg"
                        alt="Rhombicuboctahedron as published in Pacioli's Divina proportione (1509)"/>
                        <div className="caption">Rhombicuboctahedron as published in Pacioli's Divina proportione (1509)</div>
                    </div>

                    <p>Main article: Science and inventions of Leonardo da Vinci</p>
                    <p>Leonardo's approach to science was observational: he tried to understand a phenomenon by describing and depicting it in utmost detail and did not emphasise experiments or theoretical explanation. Since he lacked formal education in Latin and mathematics, contemporary scholars mostly ignored Leonardo the scientist, although he did teach himself Latin. His keen observations in many areas were noted, such as when he wrote "Il sole non si muove" ("The Sun does not move").[138]</p>
                    <p>In the 1490s he studied mathematics under Luca Pacioli and prepared a series of drawings of regular solids in a skeletal form to be engraved as plates for Pacioli's book Divina proportione, published in 1509.[37] While living in Milan, he studied light from the summit of Monte Rosa.[69] Scientific writings in his notebook on fossils have been considered as influential on early palaeontology.[139]</p>
                    <p>The content of his journals suggest that he was planning a series of treatises on a variety of subjects. A coherent treatise on anatomy is said to have been observed during a visit by Cardinal Louis d'Aragon's secretary in 1517.[140] Aspects of his work on the studies of anatomy, light and the landscape were assembled for publication by Melzi and eventually published as A Treatise on Painting in France and Italy in 1651 and Germany in 1724,[141] with engravings based upon drawings by the Classical painter Nicolas Poussin.[4] According to Arasse, the treatise, which in France went into 62 editions in fifty years, caused Leonardo to be seen as "the precursor of French academic thought on art."[37]</p>
                    <p>While Leonardo's experimentation followed scientific methods, a recent and exhaustive analysis of Leonardo as a scientist by Fritjof Capra argues that Leonardo was a fundamentally different kind of scientist from Galileo, Newton and other scientists who followed him in that, as a "Renaissance Man", his theorising and hypothesising integrated the arts and particularly painting.[142]</p>
                    
                    {/* --------------------------- */}

                    {/* --------------------------- */}

                    <h2 id="legacy">Legacy</h2>
                    <p>Further information: Cultural references to Leonardo da Vinci and List of things named after Leonardo da Vinci</p>
                    <div className="image-block-right">
                        <img src="./img/Statue_of_Leonardo_DaVinci_in_Uffizi_Alley,_Florence,_Italy.jpg"
                        alt="Statue outside the Uffizi, Florence, by Luigi Pampaloni (1791–1847)"/>
                        <div className="caption">Statue outside the Uffizi, Florence, by Luigi Pampaloni (1791–1847)</div>
                    </div>
                    <p>Although he had no formal academic training,[157] many historians and scholars regard Leonardo as the prime exemplar of the "Universal Genius" or "Renaissance Man", an individual of "unquenchable curiosity" and "feverishly inventive imagination."[158] He is widely considered one of the most diversely talented individuals ever to have lived.[159] According to art historian Helen Gardner, the scope and depth of his interests were without precedent in recorded history, and "his mind and personality seem to us superhuman, while the man himself mysterious and remote."[158] Scholars interpret his view of the world as being based in logic, though the empirical methods he used were unorthodox for his time.[160]</p>
                    <p>Leonardo's fame within his own lifetime was such that the King of France carried him away like a trophy, and was claimed to have supported him in his old age and held him in his arms as he died. Interest in Leonardo and his work has never diminished. Crowds still queue to see his best-known artworks, T-shirts still bear his most famous drawing, and writers continue to hail him as a genius while speculating about his private life, as well as about what one so intelligent actually believed in.[37]</p>
                    <p>The continued admiration that Leonardo commanded from painters, critics and historians is reflected in many other written tributes. Baldassare Castiglione, author of Il Cortegiano (The Courtier), wrote in 1528: "...Another of the greatest painters in this world looks down on this art in which he is unequalled..."[161] while the biographer known as "Anonimo Gaddiano" wrote, c. 1540: "His genius was so rare and universal that it can be said that nature worked a miracle on his behalf..."[162] Vasari, in his Lives of the Artists (1568), opens his chapter on Leonardo:[‡ 11]</p>
                    <p style={{ textAlign: "center" }}>In the normal course of events many men and women are born with remarkable talents; but occasionally, in a way that transcends nature, a single person is marvellously endowed by Heaven with beauty, grace and talent in such abundance that he leaves other men far behind, all his actions seem inspired and indeed everything he does clearly comes from God rather than from human skill. Everyone acknowledged that this was true of Leonardo da Vinci, an artist of outstanding physical beauty, who displayed infinite grace in everything that he did and who cultivated his genius so brilliantly that all problems he studied he solved with ease.</p>
                    
                    <div className="image-block-right">
                        <img src="/img/500px-Francois_Ier_Leonard_de_Vinci-Jean_Auguste_Dominique_Ingres.jpg"
                        alt="The Death of Leonardo da Vinci, by Ingres, 1818[u]"/>
                        <div className="caption">The Death of Leonardo da Vinci, by Ingres, 1818[u]</div>
                    </div>
                    <p>The 19th century brought a particular admiration for Leonardo's genius, causing Henry Fuseli to write in 1801: "Such was the dawn of modern art, when Leonardo da Vinci broke forth with a splendour that distanced former excellence: made up of all the elements that constitute the essence of genius..."[163] This is echoed by A. E. Rio who wrote in 1861: "He towered above all other artists through the strength and the nobility of his talents."[164]</p>
                    <p>By the 19th century, the scope of Leonardo's notebooks was known, as well as his paintings. Hippolyte Taine wrote in 1866: "There may not be in the world an example of another genius so universal, so incapable of fulfilment, so full of yearning for the infinite, so naturally refined, so far ahead of his own century and the following centuries."[165]</p>
                    <p>Art historian Bernard Berenson wrote in 1896:</p>
                    <p style={{ "textAlign": "center" }}>Leonardo is the one artist of whom it may be said with perfect literalness: Nothing that he touched but turned into a thing of eternal beauty. Whether it be the cross section of a skull, the structure of a weed, or a study of muscles, he, with his feeling for line and for light and shade, forever transmuted it into life-communicating values.[166]</p>
                    <p>The interest in Leonardo's genius has continued unabated; experts study and translate his writings, analyse his paintings using scientific techniques, argue over attributions and search for works which have been recorded but never found.[167] Liana Bortolon, writing in 1967, said:</p>
                    <p style={{ "textAlign": "center" }}>Because of the multiplicity of interests that spurred him to pursue every field of knowledge...Leonardo can be considered, quite rightly, to have been the universal genius par excellence, and with all the disquieting overtones inherent in that term. Man is as uncomfortable today, faced with a genius, as he was in the 16th century. Five centuries have passed, yet we still view Leonardo with awe.[36]</p>
                    <p>The Elmer Belt Library of Vinciana is a special collection at the University of California, Los Angeles.[168]</p>
                    <div className="image-block-right">
                        <img src="/img/500px-Museo_leonardiano_di_vinci,_04.jpg"
                        alt="Leonardo Museum in Vinci, which houses a large collection of models constructed on the basis of Leonardo's drawings"/>
                        <div className="caption">Leonardo Museum in Vinci, which houses a large collection of models constructed on the basis of Leonardo's drawings</div>
                    </div>
                    <p>Twenty-first-century author Walter Isaacson based much of his biography of Leonardo[104] on thousands of notebook entries, studying the personal notes, sketches, budget notations, and musings of the man whom he considers the greatest of innovators. Isaacson was surprised to discover a "fun, joyous" side of Leonardo in addition to his limitless curiosity and creative genius.[169]</p>
                    <p>On the 500th anniversary of Leonardo's death, the Louvre in Paris arranged for the largest ever single exhibit of his work, called Leonardo, between November 2019 and February 2020. The exhibit includes over 100 paintings, drawings and notebooks. Eleven of the paintings that Leonardo completed in his lifetime were included. Five of these are owned by the Louvre, but the Mona Lisa was not included because it is in such great demand among general visitors to the Louvre; it remains on display in its gallery. Vitruvian Man, however, is on display following a legal battle with its owner, the Gallerie dell'Accademia in Venice. Salvator Mundi[ac] was also not included because its Saudi owner did not agree to lease the work.[172][173]</p>
                    <p>The Mona Lisa, considered Leonardo's magnum opus, is often regarded as the most famous portrait ever made.[3][174] The Last Supper is the most reproduced religious painting of all time,[158] and Leonardo's Vitruvian Man drawing is also considered a cultural icon.[175]</p>
                    <p>More than a decade of analysis of Leonardo's genetic genealogy, conducted by Alessandro Vezzosi and Agnese Sabato, came to a conclusion in mid-2021. It was determined that the artist has 14 living male relatives. The work could also help determine the authenticity of remains thought to belong to Leonardo.[176]</p>

                    {/* --------------------------- */}

                    {/* --------------------------- */}

                    <h2 id="Location">Location of remains</h2>
                    <div className="image-block-right">
                        <img src="/img/Tombe_de_Léonard_de_Vinci.JPG"
                        alt="Tomb in the chapel of Saint Hubert at the Château d'Amboise where a plaque describes it as the presumed site of Leonardo's remains"/>
                        <div className="caption">Tomb in the chapel of Saint Hubert at the Château d'Amboise where a plaque describes it as the presumed site of Leonardo's remains</div>
                    </div>
                    <p>While Leonardo was certainly buried in the collegiate church of Saint Florentin at the Château d'Amboise in 12 August 1519, the current location of his remains is unclear.[177][178] Much of Château d'Amboise was damaged during the French Revolution, leading to the church's demolition in 1802.[177] Some of the graves were destroyed in the process, scattering the bones interred there and thereby leaving the whereabouts of Leonardo's remains subject to dispute; a gardener may have even buried some in the corner of the courtyard.[177]</p>
                    <p>In 1863, fine-arts inspector general Arsène Houssaye received an imperial commission to excavate the site and discovered a partially complete skeleton with a bronze ring on one finger, white hair, and stone fragments bearing the inscriptions "EO", "AR", "DUS", and "VINC" – interpreted as forming "Leonardus Vinci".[93][177][179] The skull's eight teeth correspond to someone of approximately the appropriate age, and a silver shield found near the bones depicts a beardless Francis I, corresponding to the king's appearance during Leonardo's time in France.[179]</p>
                    <p>Houssaye postulated that the unusually large skull was an indicator of Leonardo's intelligence; author Charles Nicholl describes this as a "dubious phrenological deduction".[177] At the same time, Houssaye noted some issues with his observations, including that the feet were turned toward the high altar, a practice generally reserved for laymen, and that the skeleton of 1.73 metres (5.7 ft) seemed too short.[179][failed verification – see discussion] Art historian Mary Margaret Heaton wrote in 1874 that the height would be appropriate for Leonardo.[180] The skull was allegedly presented to Napoleon III before being returned to the Château d'Amboise, where they were re-interred in the chapel of Saint Hubert in 1874.[179][181] A plaque above the tomb states that its contents are only presumed to be those of Leonardo.[178]</p>
                    <p>It has since been theorised that the folding of the skeleton's right arm over the head may correspond to the paralysis of Leonardo's right hand.[82][88][179] In 2016, it was announced that DNA tests would be conducted to determine whether the attribution is correct.[181] The DNA of the remains will be compared to that of samples collected from Leonardo's work and his half-brother Domenico's descendants;[181] it may also be sequenced.[182]</p>
                    <p>In 2019, documents were published revealing that Houssaye had kept the ring and a lock of hair. In 1925, his great-grandson sold these to an American collector. Sixty years later, another American acquired them, leading to their being displayed at the Leonardo Museum in Vinci beginning on 2 May 2019, the 500th anniversary of the artist's death.[93][183]</p>
                    
                    {/* --------------------------- */}

                </main>
            </div>
        </div>
    )
}