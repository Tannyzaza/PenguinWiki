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
                    <h1 id="top">North Island brown kiwi</h1>

                    {/* กล่องข้อมูลส่วนตัว */}
                    <div className="infobox">
                        <img src="/img/North_Island_brown_kiwi/500px-TeTuatahianui.jpg" alt="North Island brown kiwi (Apteryx mantelli)"/>
                        <div className="caption">North Island brown kiwi <br /> (Apteryx mantelli)</div>

                        <h3>North Island brown kiwi</h3>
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
                                <td>Infraclass:</td>
                                <td>Palaeognathae</td>
                            </tr>
                            <tr>
                                <td>Order:</td>
                                <td>Apterygiformes</td>
                            </tr>
                            <tr>
                                <td>Family:</td>
                                <td>Apterygidae</td>
                            </tr>
                            <tr>
                                <td>Genus</td>
                                <td>Apteryx</td>
                            </tr>
                            <tr>
                                <td>Species</td>
                                <td>A. mantelli</td>
                            </tr>
                        </table>

                        <img src="/img/North_Island_brown_kiwi/North_Island_Brown_Kiwi.png" alt="The distribution of North Island brown kiwi" />
                        <div className="caption">The distribution of North Island brown kiwi</div>
                        
                    </div>

                    {/* เนื้อหา */}

                    {/* --------------------------- */}

                    <p>The North Island brown kiwi (Apteryx mantelli; Apteryx australis or Apteryx bulleri as before 2000, still used in some sources) is a species of kiwi that is widespread in the northern two-thirds of the North Island of New Zealand and, with about 35,000 remaining, it is the most common kiwi species. The eggs laid by the North Island brown kiwi are among the largest eggs relative to its body size.</p>
                    <h2 id="taxo">Taxonomy</h2>
                    <div className="image-block-left">
                        <img src="/img/North_Island_brown_kiwi/Bul02Bird326a.jpg"
                            alt="Brown kiwi chick"/>
                        <div className="caption">Brown kiwi chick</div>
                    </div>
                    <p>The North Island brown kiwi, or brown kiwi at the time, was first described as Apteryx australis by Abraham Dee Bartlett, in 1813, based on a specimen from Dusky Sound, South Island, New Zealand. This is a monotypic species.</p>
                    <p>The brown kiwi (then Apteryx australis) was originally thought to additionally include the rowi (Okarito kiwi) and the tokoeka species. However, through genetic testing in 1994, it was determined that the tokoeka was a separate, distinct taxon. Once the tokoeka was separated into its own species, it was given the name Apteryx australis, eventually leading to the official binomial name of Apteryx mantelli to describe the North Island brown kiwi. Soon after, in 2003, more comprehensive genetic tests were performed and it was definitively determined that rowi was also a separate species and was later given the binomial name Apteryx rowi.</p>
                    <p>In 2004 an injured bird was found with streaked white around the head and identified by Massey University. The white feathering is likely due to a rarely seen genetic variation sometimes described as a partial albino. Few documented cases exist with only a painting of one found in Ōtorohanga in the 18th century and a specimen in the Canterbury Museum. The injured bird recovered and was introduced into a breeding programme.</p>
                    
                    <h2 id="des">Description</h2>
                    <p>North Island brown kiwi display size sexual dimorphism, where the females are observably larger than the males.</p>
                    <p>Females stand about 40 cm (16 in) in height and weigh about 2.6 kg (5.7 lb) and the males about 2 kg (4.4 lb). The plumage is streaky red-brown and spiky. The North Island brown kiwi is the only species of kiwi found internationally in zoos.</p>
                    <div className="image-block-left">
                        <img src="/img/little_penguin/Eudyptula_minor_-Wellington_Zoo,_New_Zealand-8a_(1).jpg"
                            alt="Little blue penguin in Wellington Zoo, NZ"/>
                        <div className="caption">Little blue penguin in Wellington Zoo, NZ</div>
                    </div>
                    <p>Like most seabirds, the Eudyptula species have a long lifespan. The average for the species is 6.5 years, but flipper ringing experiments show that in very exceptional cases they may live up to 25 years in captivity.</p>
                    <p>Eudyptula minor does not have the distinct bright blue feathers that distinguish Eudyptula novaehollandiae. In addition, the vocalisation patterns of the New Zealand lineage located on Tiritiri Matangi Island vary from the Australian lineage located in Oamaru. Females are known to prefer the local call of the New Zealand lineage.</p>
                    <p>There are also behavioural differences that help differentiate these penguins. Those of the Australian lineage will swim together in a large group after dusk and walk along the shore to reach their nesting sites. This may be an effective predator avoidance strategy by traveling in a large group simultaneously. This has not been seen by those of the New Zealand lineage. Eudyptula minor only recently encountered terrestrial vertebrate predators, while Eudyptula novaehollandiae would have had to deal with carnivorous marsupials.</p>

                    <h2 id="dis">Distribution and habitat</h2>

                    <div className="image-block-right">
                        <img src="/img/North_Island_brown_kiwi/500px-Apteryx_mantelli_(AM_LB8581-2).jpg"
                            alt="A rare white Apteryx mantelli taxidermy"/>
                        <div className="caption">A rare white Apteryx mantelli taxidermy</div>
                    </div>
                    
                    <p>North Island brown kiwi (Apteryx mantelli) inhabit four primary regions within New Zealand’s North Island, outside of sanctuaries and zoos. They are Northland and its associated islands, the Coromandel, eastern North Island and western North Island.</p>
                    <p>Historically, prior to human colonisation, New Zealand’s indigenous forests covered terrestrial land and provided the assumed primary habitat for all kiwi species, which thrived in this ecosystem.</p>
                    <p>In modern day New Zealand, North Island brown kiwi appear to generally prefer densely vegetated lowland and coastal New Zealand indigenous forest as their population densities are highest in these habitats. However, due to widespread deforestation and destruction of these native forests post colonisation, the availability and abundance of these preferred habitats has significantly decreased. Although the characteristics of North Island brown kiwi, such as a low reproductive rate and their longevity, suggest this species is accustomed to a stable environment, the North Island brown kiwi has been shown to be adaptive to an array of habitat types outside of their historical, ideal habitats. Brown kiwi can also be found utilising exotic pine forests, overgrown pasture, sand dunes, regenerating forests and forest remnants etc. This variety in potential habitat usage has been suggested to be possible by the North Island brown kiwi selectively utilising small patches of favourable or ideal habitats amongst other habitat type patches. North Island brown kiwi appear to thrive in exotic forests similarly to indigenous forests. Anecdotal evidence suggests that the population densities, body weights and productivity of North Island brown kiwi in exotic forests is comparable to those within New Zealand indigenous forests. However, as this evidence does not originate from published data, further research needs to be conducted to confirm this claim.</p>
                    <p>Although there is an acknowledged favourable habitat, the current primary driver of habitat usage in the North Island brown kiwi appears to be food and shelter site availability with purpose/need such as reproduction also being a factor. Not in relation to favourable habitat availability within a given territory. For example, nesting sites of the North Island brown kiwi in a territory (purpose – reproduction) containing patches of different habitat types typically were found within or 25m near secondary succession vegetation and/or native vegetation. Kiwi chicks shortly after hatching can only walk short distances and therefore require adequate nearby habitats, which are selected for by nesting parental North Island brown kiwi.</p>
                    
                    {/* --------------------------- */}

                </main>
            </div>
        </div>
    )
}