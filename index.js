const stations = [
  { id: 1, name: "10th & Cambie", latitude: 49.26251672810542, longitude: -123.1143460431168 },
  { id: 2, name: "10th & Columbia", latitude: 49.262251481902595, longitude: -123.10906944741416 },
  { id: 3, name: "10th & Commercial", latitude: 49.262033152082026, longitude: -123.06997325511242 },
  { id: 4, name: "10th & Fraser", latitude: 49.26200011791869, longitude: -123.08941300113702 },
  { id: 5, name: "10th & Granville", latitude: 49.26266798699629, longitude: -123.13901756460334 },
  { id: 6, name: "10th & Kingsway", latitude: 49.26216904591224, longitude: -123.0972930176156 },
  { id: 7, name: "10th & Main", latitude: 49.26216904591224, longitude: -123.0972930176156 },
  { id: 8, name: "10th & Ontario", latitude: 49.262258045582705, longitude: -123.10476329755427 },
  { id: 9, name: "11th & Kingsway", latitude: 49.26115542803931, longitude: -123.0975621940408 },
  { id: 10, name: "12th & Yukon (City Hall)", latitude: 49.261021362609696, longitude: -123.11364187712265 },
  { id: 11, name: "13th & Cambie", latitude: 49.25971901106322, longitude: -123.11473681857903 },
  { id: 13, name: "13th & St George", latitude: 49.25968394397548, longitude: -123.11471536130418 },
  { id: 14, name: "14th & Alder", latitude: 49.2617700067377, longitude: -123.13146937230162 },
  { id: 15, name: "14th & Cambie", latitude: 49.25880984783198, longitude: -123.11535497285855 },
  { id: 16, name: "14th & Fraser", latitude: 49.259344046875164, longitude: -123.11991142386081 },
  { id: 17, name: "14th & Granville", latitude: 49.25901839842152, longitude: -123.13933255439115 },
  { id: 18, name: "14th & Main", latitude: 49.258593051482286, longitude: -123.10074908693257 },
  { id: 19, name: "14th & Oak", latitude: 49.258943125902775, longitude: -123.12713527809748 },
  { id: 20, name: "14th & Ontario", latitude: 49.25855301928998, longitude: -123.1048097299724 },
  { id: 21, name: "15th & Knight", latitude: 49.25656599565284, longitude: -123.07545819159164 },
  { id: 23, name: "15th & Victoria (Trout Lake)", latitude: 49.25699701878639, longitude: -123.06565673392078 },
  { id: 24, name: "18th & Cambie", latitude: 49.25499306639099, longitude: -123.11475282279847 },
  { id: 25, name: "18th & Main", latitude: 49.25559134644699, longitude: -123.10113151022486 },
  { id: 26, name: "1st & Chestnut", latitude: 49.272905080308604, longitude: -123.14583178181584 },
  { id: 27, name: "1st & Fir", latitude: 49.2711823804879, longitude: -123.14149743365412 },
  { id: 28, name: "1st & Manitoba", latitude: 49.27247600291411, longitude: -123.10622231109855 },
  { id: 29, name: "1st & Scotia", latitude: 49.27033326160343, longitude: -123.0984976509535 },
  { id: 30, name: "20th & Main", latitude: 49.25268995478363, longitude: -123.10126580343531 },
  { id: 31, name: "22nd & Cambie", latitude: 49.25245058080553, longitude: -123.11537951022487 },
  { id: 32, name: "22nd & Main", latitude: 49.25138541922171, longitude: -123.10126229406588 },
  { id: 33, name: "27th & Main", latitude: 49.2475746399439, longitude: -123.10160562304671 },
  { id: 34, name: "28th & Willow", latitude: 49.2463550334297, longitude: -123.12439446275714 },
  { id: 35, name: "29th & Cambie", latitude: 49.24557711150341, longitude: -123.11617624949189 },
  { id: 36, name: "2nd & Commercial", latitude: 49.269106047340465, longitude: -123.0701653931862 },
  { id: 37, name: "30th & Ontario", latitude: 49.243459022825924, longitude: -123.10493508974508 },
  { id: 38, name: "4th & Commercial", latitude: 49.26724203609021, longitude: -123.06995735823925 },
  { id: 39, name: "5th & Arbutus", latitude: 49.26775406620466, longitude: -123.15332867046236 },
  { id: 40, name: "5th & Main", latitude: 49.26660417149423, longitude: -123.10026880324928 },
  { id: 41, name: "6th & Carolina", latitude: 49.265353095076385, longitude: -123.09086000693226 },
  { id: 42, name: "6th & Prince Edward", latitude: 49.265704176362696, longitude: -123.0957057471616 },
  { id: 43, name: "7th &  Alder", latitude: 49.26533233605306, longitude: -123.13102626024086 },
  { id: 44, name: "7th & Arbutus", latitude: 49.26602506650995, longitude: -123.1527376636402 },
  { id: 45, name: "7th & Granville", latitude: 49.26552053672683, longitude: -123.13805635610736 },
  { id: 46, name: "7th & Heather", latitude: 49.26549506859704, longitude: -123.11955374716159 },
  { id: 47, name: "7th & Laurel", latitude: 49.265938035797376, longitude: -123.12366800452499 },
  { id: 48, name: "7th & Woodland", latitude: 49.26441903164395, longitude: -123.07385290227406 },
  { id: 49, name: "8th & Ash", latitude: 49.26476084749804, longitude: -123.11738491174488 },
  { id: 50, name: "8th & Commercial", latitude: 49.26384412305436, longitude: -123.0703493397709 },
  { id: 51, name: "8th & Fraser", latitude: 49.26398412134609, longitude: -123.08849377840474 },
  { id: 52, name: "8th & Macdonald", latitude: 49.26602028047029, longitude: -123.16781041022483 },
  { id: 53, name: "8th & Ontario", latitude: 49.263970097611086, longitude: -123.10512998974316 },
  { id: 54, name: "8th & Prince Edward", latitude: 49.26384358652084, longitude: -123.0957316045608 },
  { id: 55, name: "8th & Scotia", latitude: 49.26398506964926, longitude: -123.09915017045394 },
  { id: 56, name: "8th & Yukon", latitude: 49.26442408835032, longitude: -123.11283557784466 },
  { id: 57, name: "Abbott & Cordova", latitude: 49.28401773156574, longitude: -123.10781968952334 },
  { id: 58, name: "Adanac & Lakewood", latitude: 49.27935781990721, longitude: -123.06125734318196 },
  { id: 59, name: "Adanac & McLean", latitude: 49.277665, longitude: -123.073653 },
  { id: 60, name: "Agronomy & East Mall", latitude: 49.261827093246545, longitude: -123.24649073392033 },
  { id: 61, name: "Alberni & Jervis", latitude: 49.28776079680804, longitude: -123.12723004455658 },
  { id: 62, name: "Alder & 11th", latitude: 49.261945048488066, longitude: -123.13156593125156 },
  { id: 63, name: "Alexander & Dunlevy", latitude: 49.28436293540187, longitude: -123.095054085227 },
  { id: 64, name: "Alexander & Main", latitude: 49.28425073084798, longitude: -123.09988206273194 },
  { id: 65, name: "Alexander & Railway", latitude: 49.284138968890176, longitude: -123.09133484659307 },
  { id: 66, name: "Alma & Point Grey", latitude: 49.27265900407069, longitude: -123.18542842386084 },
  { id: 67, name: "Anderson & 2nd", latitude: 49.27025706934674, longitude: -123.13790583977926 },
  { id: 68, name: "Aquatic Centre", latitude: 49.27927388966553, longitude: -123.13697200454813 },
  { id: 69, name: "Arbutus & 10th", latitude: 49.26295752664609, longitude: -123.15270110213193 },
  { id: 70, name: "Arbutus & 16th", latitude: 49.25779054400594, longitude: -123.15322272911963 },
  { id: 71, name: "Arbutus & Nanton", latitude: 49.24795902613234, longitude: -123.15336836090935 },
  { id: 72, name: "Arbutus Greenway & 14th", latitude: 49.25927410306926, longitude: -123.1527198471616 },
  { id: 73, name: "Arbutus Greenway & Fir", latitude: 49.26699327367053, longitude: -123.14089789690641 },
  { id: 74, name: "Balaclava & 6th", latitude: 49.26702198461581, longitude: -123.17385973391993 },
  { id: 75, name: "Balaclava & Broadway", latitude: 49.26461952511236, longitude: -123.17381881193043 },
  { id: 76, name: "Balsam & Cornwall", latitude: 49.2737530036843, longitude: -123.15983466250313 },
  { id: 77, name: "Beach & Broughton", latitude: 49.28162294885202, longitude: -123.1389363397709 },
  { id: 78, name: "Beach & Cardero", latitude: 49.28383362547659, longitude: -123.14172584330205 },
  { id: 79, name: "Beach & Hornby", latitude: 49.276195969042014, longitude: -123.1331985471616 },
  { id: 80, name: "Beach & Seymour", latitude: 49.27367512061207, longitude: -123.12972241082991 },
  { id: 81, name: "Beatty & Nelson", latitude: 49.27611298003595, longitude: -123.11670540908783 },
  { id: 82, name: "Bidwell & Burnaby", latitude: 49.28539293985237, longitude: -123.14196983761354 },
  { id: 83, name: "Blenheim & 4th", latitude: 49.27151909862148, longitude: -123.1772997937204 },
  { id: 84, name: "Britannia Parking Lot", latitude: 49.275993966151084, longitude: -123.07189719158974 },
  { id: 85, name: "Brock Commons", latitude: 49.26929811121782, longitude: -123.25274708693249 },
  { id: 86, name: "Broughton & Davie", latitude: 49.284022043220446, longitude: -123.13606862755623 },
  { id: 87, name: "Burrard & 14th", latitude: 49.2597211716761, longitude: -123.1455892585235 },
  { id: 88, name: "Burrard & 4th", latitude: 49.269819190232745, longitude: -123.1457820045481 },
  { id: 89, name: "Burrard & 7th", latitude: 49.26689223360102, longitude: -123.14664041271752 },
  { id: 90, name: "Burrard & Drake", latitude: 49.27838581978495, longitude: -123.13063309166502 },
  { id: 91, name: "Burrard Station (Melville & Dunsmuir)", latitude: 49.28627264772684, longitude: -123.1212358186493 },
  { id: 92, name: "Bute & Barclay", latitude: 49.28552275208016, longitude: -123.12855625511239 },
  { id: 93, name: "Bute & Comox", latitude: 49.28375823073233, longitude: -123.13117409727683 },
  { id: 96, name: "Bute and Davie", latitude: 49.28216355273401, longitude: -123.13304500301925 },
  { id: 97, name: "Cambie & Water", latitude: 49.28626986924887, longitude: -123.10860181418332 },
  { id: 98, name: "Campbell & Hastings", latitude: 49.2808276958888, longitude: -123.08479748137793 },
  { id: 99, name: "Canada Place", latitude: 49.28769787422768, longitude: -123.11242210283416 },
  { id: 100, name: "Cardero & Bayshore", latitude: 49.29161265150413, longitude: -123.12915465754539 },
  { id: 101, name: "Cardero & Davie", latitude: 49.285560988168584, longitude: -123.13841072997242 },
  { id: 102, name: "Cardero & Robson", latitude: 49.28934644035896, longitude: -123.13271379296673 },
  { id: 103, name: "Carolina & Great Northern Way", latitude: 49.26730366926324, longitude: -123.09077472626139 },
  { id: 104, name: "Carrall & Hastings", latitude: 49.28164592491115, longitude: -123.10441900227406 },
  { id: 105, name: "Carrall & Seawall", latitude: 49.27635358606361, longitude: -123.10660769102384 },
  { id: 106, name: "Charles & Commercial", latitude: 49.27319768691532, longitude: -123.06995384892721 },
  { id: 107, name: "Charles & Woodland", latitude: 49.273147771175545, longitude: -123.07320469238024 },
  { id: 108, name: "Charleson Park", latitude: 49.26771911098217, longitude: -123.12776237358081 },
  { id: 109, name: "Chestnut & McNicoll", latitude: 49.27611532373828, longitude: -123.14594978164212 },
  { id: 110, name: "Chilco & Barclay", latitude: 49.29202095835754, longitude: -123.14067008920662 },
  { id: 111, name: "Chilco & Beach", latitude: 49.28965899117512, longitude: -123.14411331401311 },
  { id: 112, name: "Chilco & Robson", latitude: 49.29331118200933, longitude: -123.13851293658506 },
  { id: 113, name: "Columbia & 14th", latitude: 49.259088117230256, longitude: -123.1096301669388 },
  { id: 114, name: "Columbia & 1st", latitude: 49.26999000155273, longitude: -123.1096444588078 },
  { id: 115, name: "Columbia & 5th", latitude: 49.26641212183619, longitude: -123.10939777017146 },
  { id: 116, name: "Commercial & 20th", latitude: 49.252774265104314, longitude: -123.06804392543677 },
  { id: 117, name: "Commercial & Adanac", latitude: 49.27750599454483, longitude: -123.07046991761557 },
  { id: 118, name: "Commercial & Pandora", latitude: 49.28328697228099, longitude: -123.0704162749748 },
  { id: 119, name: "Comox & Broughton", latitude: 49.28530014014853, longitude: -123.1343296242493 },
  { id: 120, name: "Comox & Denman", latitude: 49.28848948631031, longitude: -123.13931028863807 },
  { id: 121, name: "Cordova & Bute", latitude: 49.28918480318768, longitude: -123.1219985100722 },
  { id: 122, name: "Cordova & Granville", latitude: 49.28568529677224, longitude: -123.11255184499262 },
  { id: 123, name: "Creekside Park North", latitude: 49.27563496998597, longitude: -123.10267173391898 },
  { id: 124, name: "Cypress & 10th", latitude: 49.262771417867, longitude: -123.14801050910866 },
  { id: 125, name: "Cypress & 14th", latitude: 49.25918299795105, longitude: -123.14830018707463 },
  { id: 126, name: "Cypress & 16th", latitude: 49.25743906340715, longitude: -123.14852543176374 },
  { id: 127, name: "Cypress & 4th", latitude: 49.26830624215673, longitude: -123.14790896504925 },
  { id: 128, name: "Cypress & Cornwall", latitude: 49.27282538107247, longitude: -123.14776893682507 },
  { id: 129, name: "David Lam Park", latitude: 49.27094697369731, longitude: -123.12601673391946 },
  { id: 130, name: "Davie & Beach", latitude: 49.28756965496661, longitude: -123.14213585933625 },
  { id: 131, name: "Denman & Bayshore", latitude: 49.29331295186735, longitude: -123.132871733917375 },
  { id: 132, name: "Dunbar & 6th", latitude: 49.26670600987045, longitude: -123.18366090113702 },
  { id: 133, name: "Dunbar & Broadway", latitude: 49.264589501924696, longitude: -123.18374072911963 },
  { id: 134, name: "Dunsmuir & Beatty", latitude: 49.27983462247831, longitude: -123.1101673975771 },
  { id: 135, name: "Dunsmuir & Richards", latitude: 49.28219978168167, longitude: -123.11419078536679 },
  { id: 136, name: "East Blvd & 37th", latitude: 49.238132991542635, longitude: -123.15497673392251 },
  { id: 137, name: "Expo & Carrall", latitude: 49.27803199750743, longitude: -123.10570681988963 },
  { id: 138, name: "Expo & Smithe", latitude: 49.276090501236204, longitude: -123.11448537233986 },
  { id: 139, name: "Franklin & Nanaimo", latitude: 49.282093970198176, longitude: -123.05694119158923 },
  { id: 140, name: "Georgia & Homer", latitude: 49.28085409727572, longitude: -123.11527761325756 },
  { id: 141, name: "Georgia & Main", latitude: 49.278568487740934, longitude: -123.10012252280549 },
  { id: 142, name: "Glen & Broadway", latitude: 49.26238897110445, longitude: -123.08143055504355 },
  { id: 143, name: "Glen & Union", latitude: 49.27748322777172, longitude: -123.08132445910105 },
  { id: 144, name: "Grandview & Commercial", latitude: 49.26386781797336, longitude: -123.06997712324885 },
  { id: 145, name: "Grant & Commercial", latitude: 49.27149600528415, longitude: -123.06943745823926 },
  { id: 146, name: "Granville & Georgia", latitude: 49.282412391772084, longitude: -123.11857258381903 },
  { id: 149, name: "Granville Island", latitude: 49.2703777247629, longitude: -123.13505731551261 },
  { id: 150, name: "Haro & Denman", latitude: 49.29060809277431, longitude: -123.13629291591002 },
  { id: 151, name: "Harwood & Bute", latitude: 49.280276498114674, longitude: -123.13527415994479 },
  { id: 152, name: "Hastings & Broughton", latitude: 49.290174978903046, longitude: -123.12712637358084 },
  { id: 153, name: "Hawks & Union", latitude: 49.27741461067827, longitude: -123.08731903229693 },
  { id: 154, name: "Heather & 10th", latitude: 49.262270807268706, longitude: -123.11995433913876 },
  { id: 155, name: "Heather & 14th", latitude: 49.259209384654824, longitude: -123.12011640604335 },
  { id: 156, name: "Heather & 16th", latitude: 49.2568522669736, longitude: -123.1201273508356 },
  { id: 157, name: "Heather & 18th", latitude: 49.25518136203915, longitude: -123.12028374970541 },
  { id: 158, name: "Heather & 29th", latitude: 49.24562943896591, longitude: -123.1206297504923 },
  { id: 159, name: "Helmcken & Burrard", latitude: 49.27993460239038, longitude: -123.12749897670678 },
  { id: 160, name: "Highbury & 8th", latitude: 49.265437168420384, longitude: -123.18774709173373 },
  { id: 161, name: "Homer & Robson (Vancouver Public Library)", latitude: 49.27980196355229, longitude: -123.11625100508329 },
  { id: 162, name: "Hornby & Drake", latitude: 49.27730399076827, longitude: -123.13004291647853 },
  { id: 164, name: "Hornby & Nelson", latitude: 49.280592859373044, longitude: -123.12483393535454 },
  { id: 165, name: "Hornby & Pender", latitude: 49.28621595036346, longitude: -123.11664545994483 },
  { id: 166, name: "IK Barber Learning Centre", latitude: 49.267962622713014, longitude: -123.25239839095352 },
  { id: 167, name: "Jericho Beach", latitude: 49.27126297342837, longitude: -123.19114363391948 },
  { id: 168, name: "Jervis & Robson", latitude: 49.28667046492708, longitude: -123.12925892717112 },
  { id: 169, name: "Keefer & Abbott", latitude: 49.27986999382251, longitude: -123.10802010056854 },
  { id: 170, name: "Keefer & Columbia", latitude: 49.279420103550294, longitude: -123.10188350411507 },
  { id: 171, name: "Keefer & Hawks", latitude: 49.279284094404545, longitude: -123.08754945823931 },
  { id: 172, name: "Keefer & Princess", latitude: 49.27947345856043, longitude: -123.09125099744264 },
  { id: 173, name: "Keith & 6th", latitude: 49.26508901460968, longitude: -123.07958828949083 },
  { id: 174, name: "King Edward & Cambie", latitude: 49.249268112938594, longitude: -123.11615173392147 },
  { id: 175, name: "Kitsilano Beach Park", latitude: 49.276321702979146, longitude: -123.15062473889122 },
  { id: 176, name: "Lakewood & Oxford", latitude: 49.28562405950577, longitude: -123.06153208974119 },
  { id: 177, name: "Lakewood & Triumph", latitude: 49.28402398822757, longitude: -123.06167937414934 },
  { id: 178, name: "Maple Tree Square", latitude: 49.28356616896856, longitude: -123.1037516990355 },
  { id: 179, name: "Marinaside & Cooperage", latitude: 49.27384102093989, longitude: -123.11440283957484 },
  { id: 180, name: "Marinaside & Davie", latitude: 49.2734781000216, longitude: -123.11803745994484 },
  { id: 181, name: "McLean & Pender", latitude: 49.280496187001866, longitude: -123.07408177415488 },
  { id: 182, name: "McNicoll & Arbutus", latitude: 49.27646602198466, longitude: -123.1505532635191 },
  { id: 183, name: "Melville & Bute", latitude: 49.287865947221725, longitude: -123.12396073391788 },
  { id: 184, name: "Morton & Denman", latitude: 49.28808598361526, longitude: -123.14222083182005 },
  { id: 185, name: "Napier & Commercial", latitude: 49.27491000257861, longitude: -123.0693501773714 },
  { id: 186, name: "Nelson & Denman", latitude: 49.28909159342009, longitude: -123.13840740056851 },
  { id: 187, name: "Nelson & Mainland", latitude: 49.276470743915944, longitude: -123.11868681803671 },
  { id: 188, name: "Nelson & Richards", latitude: 49.27789299578654, longitude: -123.12096335823925 },
  { id: 189, name: "Nicola & Robson", latitude: 49.28678408940503, longitude: -123.12917756588055 },
  { id: 190, name: "Olympic Village Station", latitude: 49.26638398172432, longitude: -123.11601100508452 },
  { id: 191, name: "Ontario & 16th", latitude: 49.25688681903374, longitude: -123.10530297528638 },
  { id: 192, name: "Ontario & 23rd", latitude: 49.24974298156496, longitude: -123.1050070983392 },
  { id: 193, name: "Ontario & 5th", latitude: 49.26689202322254, longitude: -123.10478108693253 },
  { id: 194, name: "Ontario & Seawall", latitude: 49.27185879033891, longitude: -123.10424467049639 },
  { id: 195, name: "Orchard Commons", latitude: 49.26002710772683, longitude: -123.25088054460332 },
  { id: 196, name: "Pacific & Richards", latitude: 49.27369406623954, longitude: -123.12714311244282 },
  { id: 197, name: "Pender & Burrard", latitude: 49.287070997155496, longitude: -123.11856273491622 },
  { id: 198, name: "Pender & Commerical", latitude: 49.28053223426519, longitude: -123.06997673050923 },
  { id: 199, name: "Pender & Gore", latitude: 49.280325994313735, longitude: -123.09705210113701 },
  { id: 200, name: "Pender & Victoria", latitude: 49.28023306166792, longitude: -123.06587976624355 },
  { id: 201, name: "Pharmaceutical Sciences (UBC)", latitude: 49.26268651479257, longitude: -123.24313755149237 },
  { id: 202, name: "Pine & 10th", latitude: 49.26295502895098, longitude: -123.14340145823928 },
  { id: 203, name: "Point Grey & Bayswater", latitude: 49.27107197285585, longitude: -123.17066100508403 },
  { id: 204, name: "Point Grey & Blenheim", latitude: 49.27152007351483, longitude: -123.177309905084 },
  { id: 205, name: "Prince Edward & 14th", latitude: 49.258379980057285, longitude: -123.09640137809758 },
  { id: 206, name: "Prince Edward & 16th", latitude: 49.256721980997945, longitude: -123.09662192042693 },
  { id: 207, name: "Princess & Union", latitude: 49.27772696221635, longitude: -123.09168619158962 },
  { id: 208, name: "qəlɬaləməcən leləm | Orca House", latitude: 49.26879897621736, longitude: -123.25011510693201 },
  { id: 209, name: "Quebec & 1st", latitude: 49.27044417875103, longitude: -123.10274014741341 },
  { id: 210, name: "Quebec & 3rd", latitude: 49.26857050429519, longitude: -123.1026404197861 },
  { id: 211, name: "Richards & Cordova", latitude: 49.284567996896506, longitude: -123.11107391647857 },
  { id: 212, name: "Richards & Davie", latitude: 49.27574858207008, longitude: -123.1244011722345 },
  { id: 213, name: "Richards & Helmcken", latitude: 49.27718996788352, longitude: -123.12262119158966 },
  { id: 214, name: "Richards & Robson", latitude: 49.27978272620087, longitude: -123.1182814523712 },
  { id: 215, name: "Richards & Smithe", latitude: 49.27892063686009, longitude: -123.11940746574702 },
  { id: 216, name: "Robson & Beatty", latitude: 49.278164993609636, longitude: -123.1147707318201 },
  { id: 217, name: "Robson & Granville", latitude: 49.28152349720148, longitude: -123.12012245795503 },
  { id: 218, name: "Robson & Hornby", latitude: 49.282764617837024, longitude: -123.12204410508294 },
  { id: 219, name: "Rogers Tower", latitude: 49.288695557941296, longitude: -123.11817559320073 },
  { id: 220, name: "Rolston & Granville", latitude: 49.27426697095641, longitude: -123.12998727624834 },
  { id: 221, name: "Sasamat & 10th", latitude: 49.264081983626454, longitude: -123.20918673392012 },
  { id: 222, name: "Science World", latitude: 49.273704221550545, longitude: -123.10223174917714 },
  { id: 223, name: "Seymour & Cordova", latitude: 49.28512941646556, longitude: -123.11242326736966 },
  { id: 224, name: "Smithe & Burrard", latitude: 49.28253109495337, longitude: -123.12471845880776 },
  { id: 225, name: "Spanish Banks East", latitude: 49.2759706002678, longitude: -123.214829033054 },
  { id: 226, name: "Spyglass & Seawall", latitude: 49.27096797638672, longitude: -123.11513519159028 },
  { id: 227, name: "St Catherines & 7th", latitude: 49.264563989498136, longitude: -123.08518300508466 },
  { id: 228, name: "St George & Broadway", latitude: 49.2623279730001, longitude: -123.09306000508492 },
  { id: 229, name: "Stamps Landing", latitude: 49.26894892892812, longitude: -123.11813314187042 },
  { id: 230, name: "Stanley Park - Information Booth", latitude: 49.29795595759725, longitude: -123.13073947624618 },
  { id: 231, name: "Stanley Park - Second Beach South", latitude: 49.29795595759725, longitude: -123.13073947624618 },
  { id: 232, name: "Stanley Park - Second Beach North", latitude: 49.29542430088964, longitude: -123.15043180383215 },
  { id: 233, name: "Stanley Park - Third Beach Parking Lot", latitude: 49.30279804455749, longitude: -123.15559457783029 },
  { id: 234, name: "Stanley Park - Totem Poles", latitude: 49.298706746508486, longitude: -123.12117600508142 },
  { id: 235, name: "Stanley Park - Vancouver Aquarium", latitude: 49.29939190672163, longitude: -123.13031704777336 },
  { id: 236, name: "Station & Terminal", latitude: 49.27238210574646, longitude: -123.09810674716161 },
  { id: 237, name: "Strangway Building", latitude: 49.26612270213169, longitude: -123.24570265823924 },
  { id: 238, name: "šxʷƛ̓ənəq Xwtl'e7énḵ Square - Vancouver Art Gallery", latitude: 49.28325506594599, longitude: -123.1205416804887 },
  { id: 239, name: "Thornton & National", latitude: 49.273797971329785, longitude: -123.09274446275462 },
  { id: 240, name: "Thunderbird & Thunderbird", latitude: 49.25980201178782, longitude: -123.24794281591004 },
  { id: 241, name: "Thunderbird Parkade", latitude: 49.26177603921898, longitude: -123.24192401387928 },
  { id: 242, name: "Thurlow & Pendrell", latitude: 49.2809159662395, longitude: -123.13067200508316 },
  { id: 243, name: "Totem Park", latitude: 49.258524604633045, longitude: -123.25211658050532 },
  { id: 244, name: "Trafalgar & Broadway", latitude: 49.2643889832344, longitude: -123.16472510508468 },
  { id: 245, name: "Trafalgar & Cornwall", latitude: 49.27300994254927, longitude: -123.16434533917169 },
  { id: 246, name: "Trimble & 8th", latitude: 49.26589098575119, longitude: -123.20599219159072 },
  { id: 247, name: "Triumph & Victoria", latitude: 49.28398257943636, longitude: -123.06527017925904 },
  { id: 248, name: "UBC Bookstore", latitude: 49.26529798684502, longitude: -123.25013900508465 },
  { id: 249, name: "Union & Dunlevy", latitude: 49.27761596970486, longitude: -123.09587292042498 },
  { id: 250, name: "Vanier Park", latitude: 49.27577152386492, longitude: -123.14262072210546 },
  { id: 251, name: "Victoria & 10th", latitude: 49.26125098724107, longitude: -123.06604119159114 },
  { id: 252, name: "Vine & 4th", latitude: 49.26835297289607, longitude: -123.15748592042588 },
  { id: 253, name: "Wall & Eton", latitude: 49.28753395171267, longitude: -123.06074954741187 },
  { id: 254, name: "Wallace & 4th", latitude: 49.268957372473984, longitude: -123.19064189744657 },
  { id: 255, name: "War Memorial Gym", latitude: 49.26666127535871, longitude: -123.24858585849982 },
  { id: 256, name: "Wesbrook Village - Berton & Shrum", latitude: 49.254828990089926, longitude: -123.23621000508562 },
  { id: 257, name: "West Mall Swing Space Building", latitude: 49.26294708621906, longitude: -123.25429058114865 },
  { id: 258, name: "Windsor & 14th", latitude: 49.25805509354036, longitude: -123.08339819159137 },
  { id: 259, name: "Woodland & 10th", latitude: 49.261304981904566, longitude: -123.07368554741429 },
  { id: 260, name: "Woodland & 4th", latitude: 49.26681400874099, longitude: -123.07349027230161 },
  { id: 261, name: "Woodland & Graveley", latitude: 49.27074790900621, longitude: -123.07359763523174 },
  { id: 262, name: "Wylie & 2nd", latitude: 49.26787901818435, longitude: -123.113110001137 },
  { id: 263, name: "Yaletown-Roundhouse Station", latitude: 49.27458337951978, longitude: -123.12162724349581 },
  { id: 264, name: "Yew & Broadway", latitude: 49.26357198140823, longitude: -123.15525627624936 },
  { id: 265, name: "York & Yew", latitude: 49.27179700210918, longitude: -123.15542100113699 },
  { id: 266, name: "Yukon & 6th", latitude: 49.265980977924535, longitude: -123.11293219159073 }


  // Add more stations here
];

const startSelect = document.getElementById("startStation");
const endSelect = document.getElementById("endStation");

// populating the station dropdowns
function populateStations() {
  stations.forEach(station => {
    const option = document.createElement("option");
    option.value = station.id;
    option.textContent = station.name;

    //browser automatically uses .textContent 

    //duplicate option with all the text and attributes and put it into the parent, which is startSelect//
    startSelect.appendChild(option.cloneNode(true));
    //duplicate option with all the text and attributes and put it into the parent, which is endSelect//
    endSelect.appendChild(option.cloneNode(true));
    //select initial stations//
    startSelect.value = "5"
    endSelect.value = "220"
  });
}
populateStations()

//async is a function that waits for stuff//
async function calculateTrip(start, end) {
  const startStationId = document.getElementById("startStation").value;
  const endStationId = document.getElementById("endStation").value;

  //Find station based on ID
  const startStation = stations.find(station => station.id == startStationId);
  const endStation = stations.find(station => station.id == endStationId);

  //Get station name
  const startStationName = startStation.name
  const endStationName = endStation.name
  

  //Get the coordinate
  const startCoords = {
    latitude: startStation.latitude,
    longitude: startStation.longitude
  };

  const endCoords = {
    latitude: endStation.latitude,
    longitude: endStation.longitude
  };

  const apiKey = "Enter API Key"
  const url = `https://api.openrouteservice.org/v2/directions/cycling-regular?api_key=${apiKey}&start=${startCoords.longitude},${startCoords.latitude}&end=${endCoords.longitude},${endCoords.latitude}`;


  

  
  //fetch makes http request.
  //url is address we are trying to get
  //{} is how we control the address
  //GET is trying to make a GET REQUEST (receive data)
  //headers: extra info. 
  // AUTHORIZATION to prove who you are. 
  // content type:  tell server its in json format
  fetch(url, {
    method: "GET",
    headers: {
      "Authorization": apiKey,
      "Content-Type": "application/json"
    },
  })
  // .then(res => res.json()) takes server response and turns it into usable data
  //Array.isArray(data.features) checks if data.features is an array
  // why use feature[0]. its actually the first array in features that we want to acces.
    .then(res => res.json()).then(data => {
      if (data && data.features && Array.isArray(data.features) && data.features.length > 0) {
        const durationSeconds = data.features[0].properties.summary.duration;
        const durationMinutes = Math.round(durationSeconds / 60);
        const cost = durationMinutes * 0.29 + 1;
        const formattedCost = cost.toFixed(2); // keeps 2 decimals
        
        result.innerText = `The cost of your trip from ${startStationName} to ${endStationName} is $${formattedCost}`
      }

    })
}