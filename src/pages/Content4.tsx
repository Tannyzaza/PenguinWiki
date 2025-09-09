import './Content.css';

export default function Content() {

    return (
        <div>
            <div className="container">
                <nav className="sidebar">
                    <h3>Content</h3>
                    <ul>
                        <li><a href="#top">Top</a></li>
                        <li><a href="#taxo">Taxonomy</a></li>
                        <li><a href="#des">Description</a></li>
                        <li><a href="#dis">Distribution and habitat</a></li>
                    </ul>
                </nav>

                <main>
                    <h1 id="top">Little penguin</h1>

                    {/* กล่องข้อมูลส่วนตัว */}
                    <div className="infobox">
                        <img src="/img/little_penguin/Blue_Penguin_Kapiti (1).jpg" alt="Little penguin (Eudyptula minor), moving up from the shore at night towards its burrow on Kapiti Island, New Zealand."/>
                        <div className="caption">Little penguin (Eudyptula minor), moving up from the shore at night towards its burrow on Kapiti Island, New Zealand.</div>

                        <h3>Little penguin</h3>
                        <table>
                            <tr>
                                <td>Kingdom:</td>
                                <td>Animalia</td>
                            </tr>
                            <tr>
                                <td>Phylum:</td>
                                <td>Chordata</td>
                            </tr>
                            <tr>
                                <td>Class:</td>
                                <td>Aves</td>
                            </tr>
                            <tr>
                                <td>Order:</td>
                                <td>Sphenisciformes</td>
                            </tr>
                            <tr>
                                <td>Family:</td>
                                <td>Spheniscidae</td>
                            </tr>
                            <tr>
                                <td>Genus</td>
                                <td>Eudyptula</td>
                            </tr>
                            <tr>
                                <td>Species</td>
                                <td>E. minor</td>
                            </tr>
                        </table>

                        <img src="/img/little_penguin/Map-of-distribution-of-Eudyptula-penguins-Blue-and-red-colours-indicate (1).png" alt="The range of Eudyptula minor is in blue." />
                        <div className="caption">The range of Eudyptula minor is in blue.</div>
                        
                    </div>

                    {/* เนื้อหา */}

                    {/* --------------------------- */}

                    <p>The little penguin (Eudyptula minor) is the smallest species of penguin. It originates from New Zealand. It is commonly known as the fairy penguin, little blue penguin, or blue penguin, owing to its slate-blue plumage and is also known by its Māori name kororā. It is a marine neritic species that dives for food throughout the day and returns to burrows on the shore at dusk, making it the only nocturnal penguin species on land.[3][4] The Australian little penguin (Eudyptula novaehollandiae), from Australia and the Otago region of New Zealand, is considered a separate species.</p>
                    <p>Eudyptula minor feathers are dense in melanosomes, which increase water resistance and give them their unique blue colour.</p>
                    <h2 id="taxo">Taxonomy</h2>
                    <p>The little penguin was first described by German naturalist Johann Reinhold Forster in 1781. Several subspecies are known, but a precise classification of these is still a matter of dispute. The holotypes of the subspecies E. m. variabilis and Eudyptula minor chathamensis are in the collection of the Museum of New Zealand Te Papa Tongarewa. The white-flippered penguin (E. m. albosignata or E. m. minor morpha albosignata) is currently considered by most taxonomists to be a colour morph or subspecies of Eudyptula minor. In 2008, Shirihai treated the little penguin and white-flippered penguin as allospecies. However, as of 2012, the IUCN and BirdLife International consider the white-flippered penguin to be a subspecies or morph of the little penguin.</p>
                    <p>Little penguins from New Zealand and Australia were once considered to be the same species, called Eudyptula minor. Analysis of mtDNA in 2002 revealed two clades in Eudyptula: one containing little penguins of New Zealand's North Island, Cook Strait and Chatham Island, as well as the white-flippered penguin, and a second containing little penguins of Australia and the Otago region of New Zealand. Preliminary analysis of braying calls and cluster analysis of morphometrics partially supported these results. A 2016 study described the Australian little penguin as a new and separate species, Eudyptula novaehollandiae. E. minor is endemic to New Zealand, while E. novaehollandiae is found in Australia and Otago. A 2019 study supported the recognition of E. minor and E. novaehollandiae as separate species.</p>
                    <p>The IUCN assessment for Eudyptula minor uses Eudyptula minor and Eudyptula novaehollandiae interchangeably throughout the report to specify location, but considers them as two genetically distinct clades within the same species.</p>

                    <div className="image-block-right">
                        <img src="/img/little_penguin/White-flippered_Penguin_-standing_on_rocks.jpg"
                            alt="A white-flippered penguin in the South Island."/>
                        <div className="caption">A white-flippered penguin in the South Island.</div>
                    </div>
                    
                    <h2 id="des">Description</h2>
                    <p>Like those of all penguins, the wings of Eudyptula species have developed into flippers used for swimming.</p>
                    <p>Eudyptula species typically grow to between 30 and 33 cm (12 and 13 in) tall and on average weigh 1.5 kg (3.3 lb). The head and upper parts are blue in colour, with slate-grey ear coverts fading to white underneath, from the chin to the belly. Their flippers are blue in colour. The dark grey-black beak is 3–4 cm long, the irises pale silvery- or bluish-grey or hazel, and the feet pink above with black soles and webbing. An immature individual will have a shorter bill and lighter upperparts.</p>
                    <div className="image-block-left">
                        <img src="/img/little_penguin/Eudyptula_minor_-Wellington_Zoo,_New_Zealand-8a_(1).jpg"
                            alt="Little blue penguin in Wellington Zoo, NZ"/>
                        <div className="caption">Little blue penguin in Wellington Zoo, NZ</div>
                    </div>
                    <p>Like most seabirds, the Eudyptula species have a long lifespan. The average for the species is 6.5 years, but flipper ringing experiments show that in very exceptional cases they may live up to 25 years in captivity.</p>
                    <p>Eudyptula minor does not have the distinct bright blue feathers that distinguish Eudyptula novaehollandiae. In addition, the vocalisation patterns of the New Zealand lineage located on Tiritiri Matangi Island vary from the Australian lineage located in Oamaru. Females are known to prefer the local call of the New Zealand lineage.</p>
                    <p>There are also behavioural differences that help differentiate these penguins. Those of the Australian lineage will swim together in a large group after dusk and walk along the shore to reach their nesting sites. This may be an effective predator avoidance strategy by traveling in a large group simultaneously. This has not been seen by those of the New Zealand lineage. Eudyptula minor only recently encountered terrestrial vertebrate predators, while Eudyptula novaehollandiae would have had to deal with carnivorous marsupials.</p>

                    <h1 id="dis">Distribution and habitat</h1>

                    <div className="image-block-right">
                        <img src="/img/little_penguin/Eudyptula_minor_family_exiting_burrow.jpg"
                            alt="Eudyptula minor family exiting burrow"/>
                        <div className="caption">Eudyptula minor family exiting burrow</div>
                    </div>
                    
                    <p>Eudyptula minor breeds along most of the coastline of New Zealand, including the Chatham Islands. The chicks are raised in nests constructed in burrows along the shoreline, both dug by Eudyptula minor and by other animals. Eudyptula minor does not occur in Otago, which is located on the east coast of New Zealand's South Island. The Australian species Eudyptula novaehollandiae occurs in Otago. E. novaehollandiae was originally endemic to Australia. Using ancient-DNA analysis and radiocarbon dating using historical, pre-human, as well as archaeological Eudyptula remains, the arrival of the Australian species in New Zealand was determined to have occurred roughly between AD 1500 and 1900. When the E. minor population declined in New Zealand, it left a genetic opening for E. novaehollandiae. The decrease of E. minor was most likely due to anthropogenic effects, such as being hunted by humans as well as introduced predators, including dogs brought from overseas.</p>
                    <p>It has been determined using multilocus coalescent analyses that the population of Eudyptula novaehollandiae in Otago arrived less than 750 years ago, more recently than previously estimated.</p>
                    <p>Outside of the Otago region, all colonies are expected to belong to the subspecies Eudyptula minor. Many of these colonies are smaller and more patchily distributed than larger Eudyptula novaehollandiae colonies that exist in Australia and Otago. Extensive research exists on Philip Island and Oamaru colonies as they are sites of large colonies which attract large groups of tourists Population size and trends of colonies in New Zealand remain poorly documented. What are known as colonies in New Zealand commonly consist of smaller fragmented groups in comparison to Australia's larger colonies, some with less 10 breeding pairs. This is largely attributed to NZs fragmented coastline separating the larger colonies. This is commonly seen in Kaikōura where 6–7 smaller colonies have been found along 1.7% of coastline</p>
                    
                    {/* --------------------------- */}

                </main>
            </div>
        </div>
    )
}