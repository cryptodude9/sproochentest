// Listening texts. lv: 1 slow and short, 2 normal, 3 B1 exam speed. kind: radio, conv, talk.
// lines: [voice, Luxembourgish, English]. Voices: F woman, G second woman, M man, N second man.
// qs: q [Lux, Eng], o options [Lux, Eng], a = index of correct option, why = explanation.
window.LISTEN = [
{id:'t1',lv:1,kind:'conv',t:'At the bakery',lines:[
['F','Moien! Wat hätt Dir gär?','Hello! What would you like?'],
['M','Moien! Ech hätt gär zwee Croissanten an e Brout, wann ech gelift.','Hello! I would like two croissants and a loaf of bread, please.'],
['F','Soss nach eppes?','Anything else?'],
['M','Jo, eng Fläsch Mëllech.','Yes, a bottle of milk.'],
['F','Dat mécht siwen Euro véierzeg.','That comes to seven euros forty.'],
['M','Kann ech mat der Kaart bezuelen?','Can I pay by card?'],
['F','Jo, natierlech.','Yes, of course.']],
qs:[
{q:['Wat kaaft de Mann?','What does the man buy?'],o:[['Zwee Croissanten, e Brout a Mëllech','Two croissants, bread and milk'],['Dräi Croissanten a Kaffi','Three croissants and coffee'],['E Kuch an e Brout','A cake and bread']],a:0,why:'He asks for "zwee Croissanten an e Brout" and then "eng Fläsch Mëllech".'},
{q:['Wéi vill muss hie bezuelen?','How much does he pay?'],o:[['7,40 €','7.40 €'],['4,70 €','4.70 €'],['7,14 €','7.14 €']],a:0,why:'"siwen Euro véierzeg" = seven euros forty.'},
{q:['Wéi bezilt hien?','How does he pay?'],o:[['Mat der Kaart','By card'],['Cash','In cash'],['Hie bezilt net','He doesn\'t pay']],a:0,why:'"Kann ech mat der Kaart bezuelen?" and the answer is "Jo, natierlech".'}]},

{id:'t2',lv:1,kind:'radio',t:'Weather forecast',lines:[
['G','D\'Wieder fir haut.','The weather for today.'],
['G','Muerges ass et nach wollekeg an et kann e bësse reenen.','In the morning it is still cloudy and it may rain a little.'],
['G','Mëttes kënnt d\'Sonn eraus.','In the afternoon the sun comes out.'],
['G','D\'Temperature leien tëscht fënnef an néng Grad.','Temperatures are between five and nine degrees.'],
['G','Muer gëtt et méi kal, mat Schnéi am Éislek.','Tomorrow it gets colder, with snow in the north (Éislek).']],
qs:[
{q:['Wéini schéngt d\'Sonn?','When does the sun shine?'],o:[['Muerges','In the morning'],['Mëttes','In the afternoon'],['Owes','In the evening']],a:1,why:'"Mëttes kënnt d\'Sonn eraus" = in the afternoon the sun comes out.'},
{q:['Wéi waarm gëtt et haut?','How warm is it today?'],o:[['Tëscht 5 an 9 Grad','Between 5 and 9 degrees'],['Tëscht 9 an 15 Grad','Between 9 and 15 degrees'],['Ënner 0 Grad','Below 0 degrees']],a:0,why:'"tëscht fënnef an néng Grad".'},
{q:['Wat gëtt et muer am Éislek?','What will there be in the Éislek tomorrow?'],o:[['Sonn','Sun'],['Schnéi','Snow'],['Stuerm','Storm']],a:1,why:'"mat Schnéi am Éislek". The Éislek is the north of Luxembourg.'}]},

{id:'t3',lv:1,kind:'conv',t:'Meeting someone at a party',lines:[
['M','Moien, ech sinn de Marco.','Hello, I am Marco.'],
['F','Moien Marco, ech sinn d\'Julie. Vu wou kënns du?','Hello Marco, I am Julie. Where are you from?'],
['M','Ech kommen aus Italien, mee ech wunne scho siwe Joer zu Lëtzebuerg.','I come from Italy, but I have lived in Luxembourg for seven years.'],
['F','A wat schaffs du?','And what do you do for work?'],
['M','Ech si Kach an engem Restaurant zu Diddeleng.','I am a cook in a restaurant in Dudelange.'],
['F','Interessant! Ech schaffen an enger Schoul, ech sinn Enseignante.','Interesting! I work in a school, I am a teacher.'],
['M','Kënne mir Lëtzebuergesch schwätzen? Ech muss nach vill üben.','Can we speak Luxembourgish? I still need to practise a lot.'],
['F','Mee sécher! Du schwätz scho ganz gutt.','Of course! You already speak very well.']],
qs:[
{q:['Vu wou kënnt de Marco?','Where does Marco come from?'],o:[['Aus Portugal','From Portugal'],['Aus Italien','From Italy'],['Aus Frankräich','From France']],a:1,why:'"Ech kommen aus Italien".'},
{q:['Wéi laang wunnt hien zu Lëtzebuerg?','How long has he lived in Luxembourg?'],o:[['7 Joer','7 years'],['2 Joer','2 years'],['17 Joer','17 years']],a:0,why:'"siwe Joer" = seven years.'},
{q:['Wat schafft d\'Julie?','What is Julie\'s job?'],o:[['Si ass Kächin','She is a cook'],['Si ass Enseignante','She is a teacher'],['Si ass Infirmière','She is a nurse']],a:1,why:'"Ech schaffen an enger Schoul, ech sinn Enseignante".'},
{q:['Wou schafft de Marco?','Where does Marco work?'],o:[['An enger Schoul','In a school'],['An engem Restaurant zu Diddeleng','In a restaurant in Dudelange'],['An engem Hotel an der Stad','In a hotel in the city']],a:1,why:'"Kach an engem Restaurant zu Diddeleng".'}]},

{id:'t4',lv:1,kind:'conv',t:'Phoning the doctor',lines:[
['G','Cabinet Dokter Weber, Moien.','Doctor Weber\'s practice, hello.'],
['N','Moien, hei ass den Här Silva. Ech hätt gär e Rendez-vous. Ech hunn zënter gëschter Halswéi a Féiwer.','Hello, this is Mr Silva. I would like an appointment. Since yesterday I have had a sore throat and a fever.'],
['G','Kënnt Dir haut um véier Auer kommen?','Can you come today at four o\'clock?'],
['N','Um véier Auer schaffen ech nach. Geet et och méi spéit?','At four I am still working. Is later possible too?'],
['G','Jo, um hallwer siwen.','Yes, at half past six.'],
['N','Perfekt, merci villmools.','Perfect, thank you very much.']],
qs:[
{q:['Wat huet den Här Silva?','What is wrong with Mr Silva?'],o:[['Kappwéi','A headache'],['Halswéi a Féiwer','A sore throat and a fever'],['Bauchwéi','A stomach ache']],a:1,why:'"Ech hunn zënter gëschter Halswéi a Féiwer".'},
{q:['Firwat kann hien net um véier Auer kommen?','Why can\'t he come at four?'],o:[['Hie schafft nach','He is still at work'],['Hien ass ze krank','He is too ill'],['Hien huet keen Auto','He has no car']],a:0,why:'"Um véier Auer schaffen ech nach".'},
{q:['Wéini ass de Rendez-vous?','When is the appointment?'],o:[['Um 16:00','At 4 pm'],['Um 18:30','At 6:30 pm'],['Um 19:30','At 7:30 pm']],a:1,why:'"hallwer siwen" means half way to seven, so 6:30. A classic trap: it does not mean 7:30.'}]},

{id:'t5',lv:1,kind:'radio',t:'Station announcement',lines:[
['M','Opgepasst um Quai zwee.','Attention on platform two.'],
['M','Den Zuch op Tréier huet ongeféier fofzéng Minutte Verspéidung.','The train to Trier is about fifteen minutes late.'],
['M','Mir bieden Iech ëm Entschëllegung.','We apologise.'],
['M','Den Zuch op Ettelbréck fiert wéi geplangt um néng Auer zwanzeg vum Quai véier.','The train to Ettelbruck leaves as planned at nine twenty from platform four.']],
qs:[
{q:['Wéi vill Verspéidung huet den Zuch op Tréier?','How late is the train to Trier?'],o:[['5 Minutten','5 minutes'],['15 Minutten','15 minutes'],['50 Minutten','50 minutes']],a:1,why:'"fofzéng Minutte" = fifteen minutes. Fofzeg would be fifty.'},
{q:['Vu wéi engem Quai fiert den Zuch op Ettelbréck?','From which platform does the Ettelbruck train leave?'],o:[['Quai 2','Platform 2'],['Quai 4','Platform 4'],['Quai 9','Platform 9']],a:1,why:'"vum Quai véier".'},
{q:['Wéini fiert den Zuch op Ettelbréck?','When does the Ettelbruck train leave?'],o:[['Um 9:20','At 9:20'],['Um 20:09','At 20:09'],['Um 9:40','At 9:40']],a:0,why:'"um néng Auer zwanzeg".'}]},

{id:'t6',lv:2,kind:'radio',t:'Christmas market announcement',lines:[
['F','An der Stad ass dëse Weekend de Chrëschtmaart op der Place d\'Armes.','In the city this weekend there is the Christmas market on the Place d\'Armes.'],
['F','De Maart ass vu méindes bis sonndes vun eelef Auer bis zéng Auer owes op.','The market is open Monday to Sunday from eleven until ten in the evening.'],
['F','Freides owes gëtt et e Concert fir Kanner.','On Friday evening there is a concert for children.'],
['F','Wien mam Auto kënnt, soll de Parking Glacis notzen, well d\'Parkingen am Zentrum voll sinn.','Anyone coming by car should use the Glacis car park, because the car parks in the centre are full.'],
['F','Den Tram an de Bus sinn, wéi ëmmer, gratis.','The tram and the bus are, as always, free.']],
qs:[
{q:['Wou ass de Chrëschtmaart?','Where is the Christmas market?'],o:[['Op der Place d\'Armes','On the Place d\'Armes'],['Um Glacis','At the Glacis'],['Zu Esch','In Esch']],a:0,why:'"de Chrëschtmaart op der Place d\'Armes". Glacis is only the car park.'},
{q:['Wéini mécht de Maart zou?','When does the market close?'],o:[['Um 11 Auer','At 11 am'],['Um 22 Auer','At 10 pm'],['Um 20 Auer','At 8 pm']],a:1,why:'"bis zéng Auer owes" = until ten in the evening.'},
{q:['Wat gëtt et freides owes?','What is on Friday evening?'],o:[['E Concert fir Kanner','A concert for children'],['E Feierwierk','Fireworks'],['E Maart fir Kanner','A children\'s market']],a:0,why:'"Freides owes gëtt et e Concert fir Kanner".'},
{q:['Firwat soll een op de Glacis parken?','Why should people park at the Glacis?'],o:[['Et ass gratis','It is free'],['D\'Parkingen am Zentrum si voll','The car parks in the centre are full'],['Den Tram fiert net','The tram is not running']],a:1,why:'"well d\'Parkingen am Zentrum voll sinn".'}]},

{id:'t7',lv:2,kind:'conv',t:'Planning the weekend',lines:[
['F','Moien Paul! Hues du Samschdeg Zäit?','Hi Paul! Do you have time on Saturday?'],
['M','Samschdeg moies muss ech schaffen, mee mëttes sinn ech fräi. Firwat?','On Saturday morning I have to work, but in the afternoon I am free. Why?'],
['F','Ech wollt mat de Kanner an de Park Merl goen. Kënns du mat?','I wanted to go to Merl Park with the children. Are you coming?'],
['M','Gären! Wéini wëlls du goen?','Gladly! When do you want to go?'],
['F','Sou géint dräi Auer? Mir kéinten och e Picknick maachen.','Around three? We could also have a picnic.'],
['M','Wann et net reent. Am Radio hu se gesot, et kéint Samschdeg reenen.','If it doesn\'t rain. On the radio they said it could rain on Saturday.'],
['F','Da gi mir an de Musée. Do ass et dréchen.','Then we\'ll go to the museum. It\'s dry there.'],
['M','Gutt Iddi! Ech bréngen e Kuch mat.','Good idea! I\'ll bring a cake.']],
qs:[
{q:['Firwat kann de Paul Samschdeg moies net?','Why can\'t Paul on Saturday morning?'],o:[['Hie schafft','He works'],['Hien ass krank','He is ill'],['Hie mécht Sport','He does sport']],a:0,why:'"Samschdeg moies muss ech schaffen".'},
{q:['Wou wëll d\'Fra higoen?','Where does the woman want to go?'],o:[['An de Kino','To the cinema'],['An de Park Merl','To Merl Park'],['An de Supermarché','To the supermarket']],a:1,why:'"Ech wollt mat de Kanner an de Park Merl goen".'},
{q:['Wat ass de Plang B, wann et reent?','What is plan B if it rains?'],o:[['Doheem bleiwen','Stay at home'],['An de Musée goen','Go to the museum'],['Sonndes goen','Go on Sunday']],a:1,why:'"Da gi mir an de Musée. Do ass et dréchen".'},
{q:['Wat bréngt de Paul mat?','What will Paul bring?'],o:[['E Kuch','A cake'],['Gedrénks','Drinks'],['E Ball','A ball']],a:0,why:'"Ech bréngen e Kuch mat".'}]},

{id:'t8',lv:2,kind:'radio',t:'Traffic news',lines:[
['N','Elo d\'Verkéiersinformatiounen.','Now the traffic information.'],
['N','Op der A dräi tëscht Gaasperech an der Grenz zu Frankräich ass Stau op ongeféier fënnef Kilometer. De Grond ass en Accident.','On the A3 between Gasperich and the French border there is a traffic jam of about five kilometres. The reason is an accident.'],
['N','Op der A sechs Richtung Arel ass alles fräi.','On the A6 towards Arlon everything is clear.'],
['N','An der Stad ass d\'Avenue de la Liberté wéinst Aarbechte bis Enn Januar gespaart. Bus an Tram fueren eng Ëmleedung.','In the city the Avenue de la Liberté is closed for roadworks until the end of January. Buses and trams take a diversion.']],
qs:[
{q:['Wou ass de Stau?','Where is the traffic jam?'],o:[['Op der A3 Richtung Frankräich','On the A3 towards France'],['Op der A6 Richtung Arel','On the A6 towards Arlon'],['An der Avenue de la Liberté','In the Avenue de la Liberté']],a:0,why:'"Op der A dräi tëscht Gaasperech an der Grenz zu Frankräich ass Stau".'},
{q:['Firwat ass Stau?','Why is there a jam?'],o:[['Wéinst Aarbechten','Because of roadworks'],['Wéinst engem Accident','Because of an accident'],['Wéinst dem Wieder','Because of the weather']],a:1,why:'"De Grond ass en Accident". The roadworks are in the city, a different item.'},
{q:['Bis wéini ass d\'Avenue de la Liberté gespaart?','Until when is the Avenue de la Liberté closed?'],o:[['Bis Enn Januar','Until the end of January'],['Bis Enn der Woch','Until the end of the week'],['Bis muer','Until tomorrow']],a:0,why:'"bis Enn Januar gespaart".'}]},

{id:'t9',lv:2,kind:'conv',t:'First day at work',lines:[
['M','Moien, Dir sidd déi nei Kolleegin, oder?','Hello, you are the new colleague, right?'],
['F','Jo, ech sinn d\'Sara. Ech hunn haut mäin éischten Dag.','Yes, I am Sara. Today is my first day.'],
['M','Wëllkomm! Ech sinn den Tom aus der Comptabilitéit. Wësst Dir schonn, wou d\'Kantin ass?','Welcome! I am Tom from accounting. Do you already know where the canteen is?'],
['F','Nee, nach net.','No, not yet.'],
['M','Si ass am Keller. D\'Mëttegiessen ass vun hallwer zwielef bis zwou Auer.','It is in the basement. Lunch is from half past eleven until two.'],
['F','Merci! A wou ass de Kopéierer?','Thanks! And where is the photocopier?'],
['M','Deen ass am éischte Stack, nieft dem Büro vum Chef.','It is on the first floor, next to the boss\'s office.'],
['F','Super, merci fir d\'Hëllef.','Great, thanks for the help.']],
qs:[
{q:['Zënter wéini schafft d\'Sara do?','Since when has Sara worked there?'],o:[['Zënter haut','Since today'],['Zënter enger Woch','For a week'],['Zënter engem Joer','For a year']],a:0,why:'"Ech hunn haut mäin éischten Dag".'},
{q:['Wou ass d\'Kantin?','Where is the canteen?'],o:[['Am Keller','In the basement'],['Am éischte Stack','On the first floor'],['Nieft dem Chef','Next to the boss']],a:0,why:'"Si ass am Keller". The first floor is the photocopier.'},
{q:['Wéini ass Mëttegiessen?','When is lunch?'],o:[['11:30 bis 14:00','11:30 to 2 pm'],['12:30 bis 14:00','12:30 to 2 pm'],['12:00 bis 13:00','12 to 1 pm']],a:0,why:'"vun hallwer zwielef bis zwou Auer": hallwer zwielef = 11:30.'}]},

{id:'t10',lv:2,kind:'radio',t:'Voicemail from the landlady',lines:[
['G','Moien, hei ass d\'Madame Klein, Är Proprietärin. Ech ruffen un wéinst der Heizung.','Hello, this is Mrs Klein, your landlady. I am calling about the heating.'],
['G','Den Techniker kënnt de Mëttwoch, de fofzéngte Januar, tëscht zéng Auer a Mëtteg.','The technician is coming on Wednesday the fifteenth of January, between ten o\'clock and noon.'],
['G','Wann Dir net doheem sidd, kann ech him de Schlëssel ginn.','If you are not at home, I can give him the key.'],
['G','Rufft mech wann ech gelift bis Méindeg zréck. Merci an Äddi.','Please call me back by Monday. Thanks and goodbye.']],
qs:[
{q:['Firwat rifft d\'Madame Klein un?','Why is Mrs Klein calling?'],o:[['Wéinst dem Loyer','About the rent'],['Wéinst der Heizung','About the heating'],['Wéinst dem Schlëssel','About the key']],a:1,why:'"Ech ruffen un wéinst der Heizung".'},
{q:['Wéini kënnt den Techniker?','When is the technician coming?'],o:[['Mëttwoch, 15. Januar, 10-12 Auer','Wednesday 15 January, 10 am-12'],['Méindeg, 15. Januar','Monday 15 January'],['Mëttwoch, 5. Januar, mëttes','Wednesday 5 January, afternoon']],a:0,why:'"de Mëttwoch, de fofzéngte Januar, tëscht zéng Auer a Mëtteg". Méindeg is the deadline to call back.'},
{q:['Wat soll de Mieter maachen?','What should the tenant do?'],o:[['D\'Heizung flécken','Repair the heating'],['Bis Méindeg zréckruffen','Call back by Monday'],['De Schlëssel bréngen','Bring the key']],a:1,why:'"Rufft mech wann ech gelift bis Méindeg zréck".'}]},

{id:'t11',lv:3,kind:'talk',t:'The Luxembourgish language',lines:[
['N','Lëtzebuergesch ass zënter nonzénghonnertvéieranachtzeg déi national Sprooch vu Lëtzebuerg.','Since 1984 Luxembourgish has been the national language of Luxembourg.'],
['N','Méi wéi dräihonnertdausend Leit schwätzen d\'Sprooch.','More than three hundred thousand people speak the language.'],
['N','Am Alldag benotzen d\'Lëtzebuerger dacks dräi Sproochen: Lëtzebuergesch, Franséisch an Däitsch.','In everyday life Luxembourgers often use three languages: Luxembourgish, French and German.'],
['N','An der Grondschoul léieren d\'Kanner als éischt op Däitsch liesen a schreiwen.','In primary school children first learn to read and write in German.'],
['N','Haut schreiwen ëmmer méi Leit Lëtzebuergesch, virun allem op de soziale Netzwierker.','Today more and more people write in Luxembourgish, especially on social networks.'],
['N','Fir déi lëtzebuergesch Nationalitéit muss een e Sproochentest maachen.','For Luxembourgish nationality you have to take a language test.']],
qs:[
{q:['Zënter wéini ass Lëtzebuergesch national Sprooch?','Since when has Luxembourgish been the national language?'],o:[['1948','1948'],['1984','1984'],['1994','1994']],a:1,why:'"nonzénghonnertvéieranachtzeg" = 1984 (véier an achtzeg = four and eighty).'},
{q:['Wéi vill Leit schwätzen d\'Sprooch?','How many people speak the language?'],o:[['Méi wéi 300.000','More than 300,000'],['Ongeféier 30.000','About 30,000'],['Méi wéi 3 Milliounen','More than 3 million']],a:0,why:'"Méi wéi dräihonnertdausend Leit".'},
{q:['A wéi enger Sprooch léieren d\'Kanner fir d\'éischt liesen?','In which language do children first learn to read?'],o:[['Lëtzebuergesch','Luxembourgish'],['Franséisch','French'],['Däitsch','German']],a:2,why:'"als éischt op Däitsch liesen a schreiwen".'},
{q:['Wou schreiwen d\'Leit ëmmer méi Lëtzebuergesch?','Where are people writing more and more Luxembourgish?'],o:[['Op de soziale Netzwierker','On social networks'],['An der Zeitung','In the newspaper'],['Op der Aarbecht','At work']],a:0,why:'"virun allem op de soziale Netzwierker".'}]},

{id:'t12',lv:3,kind:'talk',t:'Radio interview: free public transport',lines:[
['F','Zënter e puer Joer ass den ëffentlechen Transport zu Lëtzebuerg gratis. Mir schwätze mam Här Schmit. Här Schmit, huelt Dir elo méi dacks de Bus?','For a few years public transport in Luxembourg has been free. We are talking to Mr Schmit. Mr Schmit, do you take the bus more often now?'],
['M','Jo, ganz kloer. Virdrun sinn ech all Dag mam Auto op d\'Aarbecht gefuer. Elo huelen ech den Tram. Ech spueren Suen an ech brauch keng Parkplaz méi ze sichen.','Yes, definitely. Before, I drove to work every day. Now I take the tram. I save money and I no longer need to look for a parking space.'],
['F','Gëtt et och Nodeeler?','Are there disadvantages too?'],
['M','Muerges sinn d\'Bussen dacks voll, an um Land fueren se net sou oft. Owes no zéng Auer ass et schwéier, heem ze kommen.','In the mornings the buses are often full, and in the countryside they don\'t run so often. In the evening after ten it is hard to get home.'],
['F','Wat wënscht Dir Iech fir d\'Zukunft?','What do you wish for the future?'],
['M','Méi Bussen um Land an en Zuch, deen och an der Nuecht fiert.','More buses in the countryside and a train that also runs at night.']],
qs:[
{q:['Wéi ass den Här Schmit fréier op d\'Aarbecht gefuer?','How did Mr Schmit use to get to work?'],o:[['Mam Auto','By car'],['Mam Bus','By bus'],['Mam Velo','By bike']],a:0,why:'"Virdrun sinn ech all Dag mam Auto op d\'Aarbecht gefuer".'},
{q:['Wat ass fir hien e Virdeel?','What is an advantage for him?'],o:[['Hie spuert Suen','He saves money'],['Hie schléift méi laang','He sleeps longer'],['Hien ass méi séier','He is faster']],a:0,why:'"Ech spueren Suen an ech brauch keng Parkplaz méi ze sichen".'},
{q:['Wat ass e Problem?','What is a problem?'],o:[['D\'Bussen si muerges dacks voll','Buses are often full in the morning'],['Den Tram ass ze deier','The tram is too expensive'],['Den Tram ass ze lues','The tram is too slow']],a:0,why:'"Muerges sinn d\'Bussen dacks voll". It is free, so it cannot be too expensive.'},
{q:['Wat wënscht hie sech?','What does he wish for?'],o:[['Méi Parkplazen','More parking spaces'],['Méi Bussen um Land an en Nuetszuch','More country buses and a night train'],['Méi bëlleg Ticketen','Cheaper tickets']],a:1,why:'"Méi Bussen um Land an en Zuch, deen och an der Nuecht fiert".'}]},

{id:'t13',lv:3,kind:'conv',t:'Registering at the town hall',lines:[
['G','Moien, wat kann ech fir Iech maachen?','Hello, what can I do for you?'],
['M','Moien, ech si nei an der Gemeng an ech wëll mech umellen.','Hello, I am new in the municipality and I want to register.'],
['G','Ok. Hutt Dir Äre Pass an Äre Locatiounskontrakt dobäi?','OK. Do you have your passport and your rental contract with you?'],
['M','De Pass hunn ech, mee de Kontrakt hunn ech doheem vergiess.','I have the passport, but I forgot the contract at home.'],
['G','Dat ass schued. Ouni Kontrakt kann ech Iech net umellen. Mir si bis véier Auer op, a freides bis siwen Auer owes.','That\'s a pity. Without a contract I can\'t register you. We are open until four, and on Fridays until seven in the evening.'],
['M','Da kommen ech haut de Mëtteg nach eng Kéier zréck. Brauch ech nach eppes?','Then I\'ll come back again this afternoon. Do I need anything else?'],
['G','Wann Är Fra an d\'Kanner och hei wunnen, bréngt wann ech gelift hir Päss oder Identitéitskaarte mat.','If your wife and children also live here, please bring their passports or ID cards.'],
['M','Alles kloer, merci.','All clear, thank you.']],
qs:[
{q:['Firwat ass de Mann op der Gemeng?','Why is the man at the town hall?'],o:[['Hie wëll sech umellen','He wants to register'],['Hie sicht eng Wunneng','He is looking for a flat'],['Hie wëll e Pass','He wants a passport']],a:0,why:'"ech wëll mech umellen".'},
{q:['Wat feelt him?','What is he missing?'],o:[['De Pass','The passport'],['De Locatiounskontrakt','The rental contract'],['D\'Identitéitskaart','The ID card']],a:1,why:'"de Kontrakt hunn ech doheem vergiess".'},
{q:['Bis wéini ass d\'Gemeng freides op?','Until when is the town hall open on Fridays?'],o:[['Bis 16 Auer','Until 4 pm'],['Bis 17 Auer','Until 5 pm'],['Bis 19 Auer','Until 7 pm']],a:2,why:'"a freides bis siwen Auer owes". Four o\'clock is the normal closing time.'},
{q:['Wat soll hie fir seng Famill matbréngen?','What should he bring for his family?'],o:[['Hir Päss oder Identitéitskaarten','Their passports or ID cards'],['Hir Gebuertsakten','Their birth certificates'],['Näischt','Nothing']],a:0,why:'"bréngt ... hir Päss oder Identitéitskaarte mat".'}]},

{id:'t14',lv:3,kind:'talk',t:'The Schueberfouer fair',lines:[
['F','D\'Schueberfouer ass déi gréisst Fouer am Land.','The Schueberfouer is the biggest fair in the country.'],
['F','Si fënnt all Joer Enn August um Glacis an der Stad statt an dauert ongeféier dräi Wochen.','It takes place every year at the end of August on the Glacis in the city and lasts about three weeks.'],
['F','Et gëtt Karussellen, Spiller a vill ze iessen, zum Beispill Gromperekichelcher a Fësch.','There are rides, games and lots to eat, for example potato fritters and fish.'],
['F','D\'Fouer huet eng laang Traditioun: Si gouf am Joer dräizénghonnertvéierzeg vum Jang dem Blannen gegrënnt.','The fair has a long tradition: it was founded in 1340 by John the Blind.'],
['F','Den Hämmelsmarsch ass eng Traditioun, wou Museker mat Schof duerch d\'Stad ginn.','The Hämmelsmarsch is a tradition where musicians walk through the city with sheep.']],
qs:[
{q:['Wou ass d\'Schueberfouer?','Where is the Schueberfouer?'],o:[['Um Glacis','At the Glacis'],['Op der Place d\'Armes','On the Place d\'Armes'],['Zu Esch','In Esch']],a:0,why:'"um Glacis an der Stad".'},
{q:['Wéi laang dauert se?','How long does it last?'],o:[['Eng Woch','One week'],['Dräi Wochen','Three weeks'],['Ee Mount','One month']],a:1,why:'"dauert ongeféier dräi Wochen".'},
{q:['Wien huet d\'Fouer gegrënnt?','Who founded the fair?'],o:[['De Jang de Blannen','John the Blind'],['D\'Stad Lëtzebuerg','The City of Luxembourg'],['D\'Museker','The musicians']],a:0,why:'"vum Jang dem Blannen gegrënnt", in 1340.'},
{q:['Wat ass den Hämmelsmarsch?','What is the Hämmelsmarsch?'],o:[['E Fësch-Iessen','A fish dinner'],['Museker mat Schof','Musicians with sheep'],['E Karussell','A ride']],a:1,why:'"Museker mat Schof duerch d\'Stad ginn".'}]},

{id:'t15',lv:3,kind:'conv',t:'Working from home',lines:[
['G','Schaffs du nach ëmmer doheem?','Do you still work from home?'],
['M','Zwee Deeg d\'Woch, jo. Dënschdes an donneschdes sinn ech doheem, déi aner Deeg am Büro.','Two days a week, yes. On Tuesdays and Thursdays I am at home, the other days at the office.'],
['G','A wat ass besser fir dech?','And what is better for you?'],
['M','Doheem sinn ech méi roueg a spueren eng Stonn am Stau. Mee ech gesi meng Kolleege manner, an dat feelt mir.','At home I am calmer and I save an hour in traffic. But I see my colleagues less, and I miss that.'],
['G','Ech verstinn. Ech kann net doheem schaffen, ech sinn Infirmière.','I understand. I can\'t work from home, I am a nurse.'],
['M','Dat ass richteg, an engem Spidol geet dat net. Schaffs du och nuets?','That\'s true, in a hospital that\'s not possible. Do you work nights too?'],
['G','Jo, eng Woch pro Mount hunn ech Nuetsdéngscht. Dat ass ustrengend, mee ech hunn dann méi Congé.','Yes, one week a month I do night shifts. It is tiring, but then I get more time off.']],
qs:[
{q:['Wéi vill Deeg schafft de Mann doheem?','How many days does the man work from home?'],o:[['Een Dag','One day'],['Zwee Deeg','Two days'],['Dräi Deeg','Three days']],a:1,why:'"Zwee Deeg d\'Woch ... Dënschdes an donneschdes".'},
{q:['Wat ass fir hien den Nodeel?','What is the disadvantage for him?'],o:[['Hie gesäit seng Kolleege manner','He sees his colleagues less'],['Hien ass méi midd','He is more tired'],['Hie steet méi am Stau','He is in traffic more']],a:0,why:'"ech gesi meng Kolleege manner, an dat feelt mir".'},
{q:['Wat schafft d\'Fra?','What is the woman\'s job?'],o:[['Si ass Enseignante','She is a teacher'],['Si ass Infirmière','She is a nurse'],['Si ass Doktesch','She is a doctor']],a:1,why:'"ech sinn Infirmière".'},
{q:['Wéi dacks huet si Nuetsdéngscht?','How often does she work nights?'],o:[['All Woch','Every week'],['Eng Woch pro Mount','One week a month'],['Ni','Never']],a:1,why:'"eng Woch pro Mount hunn ech Nuetsdéngscht".'}]}
];

// Exam sets: 3 texts each (radio message, everyday conversation, exchange or presentation), played twice, B1.
window.EXAMS = [
{id:'A',t:'Exam set A',texts:[
{id:'xa1',lv:3,kind:'radio',t:'Message from the municipality',lines:[
['F','Informatioun vun der Gemeng Bartreng.','Information from the municipality of Bertrange.'],
['F','Wéinst de Feierdeeg gëtt den Offall dës Woch net e Mëttwoch, mee eréischt e Freideg ofgeholl.','Because of the holidays, the rubbish will not be collected on Wednesday this week, but only on Friday.'],
['F','De Recyclingszenter ass den zweeten an den drëtte Januar zou.','The recycling centre is closed on the second and third of January.'],
['F','Vum véierte Januar un sinn d\'Ëffnungszäite wéi ëmmer: vu méindes bis samschdes vun aacht bis sechs Auer.','From the fourth of January the opening hours are as usual: Monday to Saturday from eight until six.'],
['F','Chrëschtbeem kënnt Dir bis den zwanzegste Januar virun d\'Dier stellen.','You can put Christmas trees outside your door until the twentieth of January.']],
qs:[
{q:['Wéini gëtt den Offall dës Woch ofgeholl?','When is the rubbish collected this week?'],o:[['E Mëttwoch','On Wednesday'],['E Freideg','On Friday'],['E Samschdeg','On Saturday']],a:1,why:'"net e Mëttwoch, mee eréischt e Freideg".'},
{q:['Wéini ass de Recyclingszenter zou?','When is the recycling centre closed?'],o:[['Den 2. an 3. Januar','On 2 and 3 January'],['Den 4. Januar','On 4 January'],['All Sonndeg','Every Sunday']],a:0,why:'"den zweeten an den drëtte Januar zou".'},
{q:['Wéini ass e normalerweis op?','When is it normally open?'],o:[['Méindes bis samschdes, 8-18 Auer','Mon to Sat, 8 am-6 pm'],['All Dag, 8-16 Auer','Every day, 8 am-4 pm'],['Méindes bis freides, 6-18 Auer','Mon to Fri, 6 am-6 pm']],a:0,why:'"vu méindes bis samschdes vun aacht bis sechs Auer".'},
{q:['Bis wéini kann een de Chrëschtbaam erausstellen?','Until when can you put the Christmas tree out?'],o:[['Bis den 2. Januar','Until 2 January'],['Bis den 20. Januar','Until 20 January'],['Bis den 12. Januar','Until 12 January']],a:1,why:'"bis den zwanzegste Januar".'}]},
{id:'xa2',lv:3,kind:'conv',t:'Looking for a flat',lines:[
['G','Moien Luca! Wéi geet et mat der Wunnengssich?','Hi Luca! How is the flat hunting going?'],
['M','Ëch, net gutt. D\'Wunnengen an der Stad sinn ze deier. Ech hu gëschter eng gesinn: zwee Zëmmer fir zweedausend Euro de Mount!','Oh, not well. Flats in the city are too expensive. I saw one yesterday: two rooms for two thousand euros a month!'],
['G','Dat ass vill. Hues du schonn ausserhalb gesicht, zum Beispill zu Ettelbréck?','That\'s a lot. Have you looked outside the city, for example in Ettelbruck?'],
['M','Jo, do ass et méi bëlleg. Mee ech schaffen um Kierchbierg, an da brauch ech all Dag eng Stonn mam Zuch.','Yes, it\'s cheaper there. But I work in Kirchberg, and then I need an hour by train every day.'],
['G','Mam Zuch kanns du awer liesen oder Lëtzebuergesch léieren!','But on the train you can read or learn Luxembourgish!'],
['M','Dat stëmmt. Ech hunn e Samschdeg e Rendez-vous fir eng Wunneng zu Miersch. Dräi Zëmmer, mat Balkon, fir dausendaachthonnert Euro.','That\'s true. On Saturday I have an appointment for a flat in Mersch. Three rooms, with a balcony, for one thousand eight hundred euros.'],
['G','Miersch ass flott, an et ass just eng hallef Stonn vun der Stad. Soll ech mat dir goen?','Mersch is nice, and it\'s only half an hour from the city. Shall I go with you?'],
['M','Gären, merci!','Yes please, thanks!']],
qs:[
{q:['Wat ass dem Luca säi Problem?','What is Luca\'s problem?'],o:[['D\'Wunnengen an der Stad si ze deier','Flats in the city are too expensive'],['Hien huet keng Aarbecht','He has no job'],['Den Zuch ass ze deier','The train is too expensive']],a:0,why:'"D\'Wunnengen an der Stad sinn ze deier".'},
{q:['Wou schafft de Luca?','Where does Luca work?'],o:[['Zu Ettelbréck','In Ettelbruck'],['Um Kierchbierg','In Kirchberg'],['Zu Miersch','In Mersch']],a:1,why:'"ech schaffen um Kierchbierg".'},
{q:['Wéi ass d\'Wunneng zu Miersch?','What is the flat in Mersch like?'],o:[['3 Zëmmer, Balkon, 1.800 €','3 rooms, balcony, 1,800 €'],['2 Zëmmer, 2.000 €','2 rooms, 2,000 €'],['3 Zëmmer, Gaart, 1.800 €','3 rooms, garden, 1,800 €']],a:0,why:'"Dräi Zëmmer, mat Balkon, fir dausendaachthonnert Euro". The 2,000 € flat is the one in the city.'},
{q:['Wat proposéiert d\'Frëndin?','What does his friend offer?'],o:[['Hien ze fueren','To drive him'],['Mat him d\'Wunneng kucken ze goen','To go and see the flat with him'],['Him Suen ze léinen','To lend him money']],a:1,why:'"Soll ech mat dir goen?"'}]},
{id:'xa3',lv:3,kind:'talk',t:'Radio interview: Saint Nicholas',lines:[
['F','Haut schwätze mir iwwer de Kleeschen. Bei eis am Studio ass den Här Hoffmann, Enseignant an der Grondschoul. Här Hoffmann, wat ass de Kleeschen fir d\'Kanner?','Today we are talking about Saint Nicholas. With us in the studio is Mr Hoffmann, a primary school teacher. Mr Hoffmann, what does Saint Nicholas mean for children?'],
['N','De Kleeschen ass e ganz wichtegt Fest fir d\'Kanner zu Lëtzebuerg. Et ass de sechsten Dezember. Den Owend virdru stellen d\'Kanner hir Schlappen virun d\'Dier. An der Nuecht bréngt de Kleesche Séissegkeeten, Uebst a kleng Kaddoen.','Saint Nicholas is a very important celebration for children in Luxembourg. It is on the sixth of December. The evening before, children put their slippers outside the door. During the night Saint Nicholas brings sweets, fruit and small presents.'],
['F','An den Houseker?','And the Houseker?'],
['N','Den Houseker ass de Begleeder vum Kleeschen. Hien ass schwaarz gekleet an huet eng Rutt. Fréier huet hien déi stout Kanner bestrooft. Haut ass hie vill méi frëndlech.','The Houseker is Saint Nicholas\'s companion. He is dressed in black and carries a switch. In the past he punished naughty children. Today he is much friendlier.'],
['F','Kréien d\'Kanner dann nach Kaddoe fir Chrëschtdag?','Do children still get presents at Christmas then?'],
['N','Jo, an de meeschte Famillen gëtt et zweemol Kaddoen: beim Kleeschen eppes Klenges, a fir Chrëschtdag de grousse Kaddo. An der Schoul kënnt de Kleeschen och op Besuch, an d\'Kanner sangen him e Lidd.','Yes, in most families there are presents twice: something small from Saint Nicholas, and the big present at Christmas. Saint Nicholas also visits the school, and the children sing him a song.']],
qs:[
{q:['Wéini ass de Kleeschen?','When is Saint Nicholas?'],o:[['De 6. Dezember','6 December'],['De 24. Dezember','24 December'],['De 16. Dezember','16 December']],a:0,why:'"Et ass de sechsten Dezember".'},
{q:['Wat maachen d\'Kanner den Owend virdrun?','What do children do the evening before?'],o:[['Si sangen e Lidd','They sing a song'],['Si stellen hir Schlappen virun d\'Dier','They put their slippers outside the door'],['Si schreiwen e Bréif','They write a letter']],a:1,why:'"Den Owend virdru stellen d\'Kanner hir Schlappen virun d\'Dier". The song is at school.'},
{q:['Wien ass den Houseker?','Who is the Houseker?'],o:[['Dem Kleeschen säi Begleeder','Saint Nicholas\'s companion'],['En Enseignant','A teacher'],['Dem Kleeschen säi Bruder','Saint Nicholas\'s brother']],a:0,why:'"Den Houseker ass de Begleeder vum Kleeschen".'},
{q:['Wéi dacks kréien d\'Kanner an de meeschte Famillen Kaddoen?','How many times do children in most families get presents?'],o:[['Eemol','Once'],['Zweemol','Twice'],['Dräimol','Three times']],a:1,why:'"gëtt et zweemol Kaddoen": something small on 6 December and a big present at Christmas.'}]}]},
{id:'B',t:'Exam set B',texts:[
{id:'xb1',lv:3,kind:'radio',t:'Weather warning',lines:[
['G','An elo d\'Wieder.','And now the weather.'],
['G','Haut den Owend kënnt kal Loft aus dem Norden op Lëtzebuerg. An der Nuecht falen d\'Temperaturen op minus fënnef Grad, an et kann iwwerall glat ginn.','This evening cold air comes to Luxembourg from the north. During the night temperatures fall to minus five degrees, and it can be icy everywhere.'],
['G','Meteolux huet eng giel Warnung erausginn. Fuert wann ech gelift virsiichteg.','Meteolux has issued a yellow warning. Please drive carefully.'],
['G','Muer de Moien bleift et kal, mee dréchen. Iwwer Mëtteg schéngt d\'Sonn, an et gëtt maximal zwee Grad.','Tomorrow morning it stays cold but dry. Around midday the sun shines, and it reaches at most two degrees.'],
['G','Fir de Weekend ass Reen gemellt, bei Temperaturen ëm aacht Grad.','For the weekend rain is forecast, with temperatures around eight degrees.']],
qs:[
{q:['Wéi kal gëtt et an der Nuecht?','How cold will it get at night?'],o:[['Minus 5 Grad','Minus 5 degrees'],['Plus 5 Grad','Plus 5 degrees'],['Minus 2 Grad','Minus 2 degrees']],a:0,why:'"falen d\'Temperaturen op minus fënnef Grad".'},
{q:['Firwat soll ee virsiichteg fueren?','Why should people drive carefully?'],o:[['Et ass Stau','There are traffic jams'],['Et kann glat ginn','It can get icy'],['Et gëtt vill Wand','It will be very windy']],a:1,why:'"et kann iwwerall glat ginn ... Fuert wann ech gelift virsiichteg".'},
{q:['Wéi ass d\'Wieder muer iwwer Mëtteg?','What is the weather like tomorrow around midday?'],o:[['Reen, 8 Grad','Rain, 8 degrees'],['Sonn, maximal 2 Grad','Sun, at most 2 degrees'],['Schnéi, 0 Grad','Snow, 0 degrees']],a:1,why:'"Iwwer Mëtteg schéngt d\'Sonn, an et gëtt maximal zwee Grad". Rain and 8 degrees are for the weekend.'},
{q:['Wat ass fir de Weekend gemellt?','What is forecast for the weekend?'],o:[['Reen','Rain'],['Schnéi','Snow'],['Sonn','Sun']],a:0,why:'"Fir de Weekend ass Reen gemellt".'}]},
{id:'xb2',lv:3,kind:'conv',t:'At the pharmacy',lines:[
['F','Moien, wat kann ech fir Iech maachen?','Hello, what can I do for you?'],
['M','Moien. Ech hunn zënter dräi Deeg e schlëmmen Houscht an ech schlofe schlecht.','Hello. For three days I have had a bad cough and I am sleeping badly.'],
['F','Hutt Dir och Féiwer?','Do you also have a fever?'],
['M','Nee, Féiwer hunn ech net, mee mäin Hals deet wéi.','No, I don\'t have a fever, but my throat hurts.'],
['F','Da ginn ech Iech e Sirop géint den Houscht. Huelt dräimol am Dag e Läffel, no dem Iessen. An drénkt vill waarmen Téi.','Then I\'ll give you a cough syrup. Take one spoonful three times a day, after meals. And drink lots of hot tea.'],
['M','A wann et net besser gëtt?','And if it doesn\'t get better?'],
['F','Wann Dir no enger Woch nach ëmmer houscht, oder wann Dir Féiwer kritt, da gitt wann ech gelift bei den Dokter.','If you are still coughing after a week, or if you get a fever, then please go to the doctor.'],
['M','Wat kascht de Sirop?','How much is the syrup?'],
['F','Néng Euro achtzeg.','Nine euros eighty.']],
qs:[
{q:['Zënter wéini ass de Mann krank?','How long has the man been ill?'],o:[['Zënter dräi Deeg','For three days'],['Zënter enger Woch','For a week'],['Zënter gëschter','Since yesterday']],a:0,why:'"zënter dräi Deeg". "No enger Woch" is the advice about when to see a doctor.'},
{q:['Wat huet hien NET?','What does he NOT have?'],o:[['Houscht','A cough'],['Halswéi','A sore throat'],['Féiwer','A fever']],a:2,why:'"Féiwer hunn ech net".'},
{q:['Wéi soll hien de Sirop huelen?','How should he take the syrup?'],o:[['Dräimol am Dag no dem Iessen','Three times a day after meals'],['Eemol owes','Once in the evening'],['Dräimol am Dag virum Iessen','Three times a day before meals']],a:0,why:'"dräimol am Dag e Läffel, no dem Iessen".'},
{q:['Wat kascht de Sirop?','How much does the syrup cost?'],o:[['9,80 €','9.80 €'],['8,90 €','8.90 €'],['19,80 €','19.80 €']],a:0,why:'"Néng Euro achtzeg".'}]},
{id:'xb3',lv:3,kind:'talk',t:'Presentation: the Repair Café',lines:[
['G','Moien alleguer. Ech heeschen Nathalie an ech presentéieren haut eise Repair Café zu Déifferdeng.','Hello everyone. My name is Nathalie and today I am presenting our Repair Café in Differdange.'],
['G','All éischte Samschdeg am Mount treffe mir eis am Kulturzenter.','Every first Saturday of the month we meet at the cultural centre.'],
['G','D\'Leit kënnen hir futti Saache matbréngen: Radioen, Kaffismaschinnen, Velosen oder och Kleeder. Eis Benevolle probéieren, dës Saache gratis ze flécken.','People can bring their broken things: radios, coffee machines, bikes or clothes too. Our volunteers try to repair these things for free.'],
['G','Eist Zil ass et, manner ze geheien an Offall ze vermeiden. Lescht Joer hu mir méi wéi aachthonnert Saache gefléckt.','Our goal is to throw away less and avoid waste. Last year we repaired more than eight hundred things.'],
['G','Mir sichen nach Leit, déi sech mat Elektronik auskennen. Wann Dir Loscht hutt, kommt laanscht!','We are still looking for people who know about electronics. If you are interested, come along!']],
qs:[
{q:['Wéini ass de Repair Café?','When is the Repair Café?'],o:[['All Samschdeg','Every Saturday'],['All éischte Samschdeg am Mount','Every first Saturday of the month'],['All éischte Sonndeg am Mount','Every first Sunday of the month']],a:1,why:'"All éischte Samschdeg am Mount".'},
{q:['Wat kascht eng Reparatur?','How much does a repair cost?'],o:[['Näischt','Nothing'],['Fënnef Euro','Five euros'],['Et hänkt dovun of','It depends']],a:0,why:'"gratis ze flécken".'},
{q:['Wéi vill Saachen hu si lescht Joer gefléckt?','How many things did they repair last year?'],o:[['Méi wéi 80','More than 80'],['Méi wéi 800','More than 800'],['Ongeféier 8.000','About 8,000']],a:1,why:'"méi wéi aachthonnert Saache".'},
{q:['Wien sicht de Repair Café?','Whom is the Repair Café looking for?'],o:[['Leit, déi sech mat Elektronik auskennen','People who know about electronics'],['Leit mat Velosen','People with bikes'],['E Lokal','A venue']],a:0,why:'"Mir sichen nach Leit, déi sech mat Elektronik auskennen".'}]}]}
];
