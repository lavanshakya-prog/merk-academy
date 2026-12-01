/* Pack and Seal Academy: Practice Zone (customer simulator, price drill, which-product challenge).
   index.html calls PZinit({...}) with its helpers and gets back the views. */
window.PZinit=function(API){
const {L,save,render,esc,rs,doneCount,TOT,QC,U}=API;const gS=API.S;
const PRU={
 title:['Practice Zone','පුහුණු කලාපය','பயிற்சி மண்டலம்'],
 sub:['Keep practising. The more you play, the faster and surer you will be on real calls.','දිගටම පුහුණු වන්න. වැඩියෙන් කරන තරමට සැබෑ ඇමතුම් වලදී ඔබ වේගවත් හා විශ්වාසවන්ත වේ.','தொடர்ந்து பயிற்சி செய்யுங்கள். அதிகம் பயிற்சி செய்யும்போது உண்மையான அழைப்புகளில் வேகமும் நம்பிக்கையும் கூடும்.'],
 card:['Practice Zone','පුහුණු කලාපය','பயிற்சி மண்டலம்'],
 cardd:['Customer simulator, price drill and product challenge. Play as often as you like.','පාරිභෝගික සිමියුලේටරය, මිල පුහුණුව සහ නිෂ්පාදන අභියෝගය. කැමති තරම් වාර ගණනක් කරන්න.','வாடிக்கையாளர் சிமுலேட்டர், விலைப் பயிற்சி, தயாரிப்புச் சவால். எத்தனை முறையும் விளையாடலாம்.'],
 sim:['Customer simulator','පාරිභෝගික සිමියුලේටරය','வாடிக்கையாளர் சிமுலேட்டர்'],
 simd:['Real chats. Pick the best reply at each step and see why.','සැබෑ කතාබස්. සෑම පියවරකදීම හොඳම පිළිතුර තෝරා, ඇයි දැයි බලන්න.','உண்மையான உரையாடல்கள். ஒவ்வொரு படியிலும் சிறந்த பதிலைத் தேர்ந்தெடுத்து, ஏன் என்று பாருங்கள்.'],
 price:['Price drill','මිල පුහුණුව','விலைப் பயிற்சி'],
 priced:['Endless questions from the real price list. Build your streak!','සැබෑ මිල ලැයිස්තුවෙන් නිමක් නැති ප්‍රශ්න. ඔබේ streak එක වැඩි කරන්න!','உண்மையான விலைப் பட்டியலிலிருந்து முடிவில்லா கேள்விகள். உங்கள் streak-ஐ உயர்த்துங்கள்!'],
 match:['Which product?','කුමන නිෂ්පාදනයද?','எந்தத் தயாரிப்பு?'],
 matchd:['A customer describes a need. Pick the right product.','පාරිභෝගිකයෙක් අවශ්‍යතාවයක් කියයි. නිවැරදි නිෂ්පාදනය තෝරන්න.','வாடிக்கையாளர் ஒரு தேவையைச் சொல்கிறார். சரியான தயாரிப்பைத் தேர்ந்தெடுங்கள்.'],
 locked:['The Practice Zone opens when all 18 modules are sealed.','මොඩියුල 18ම සම්පූර්ණ කළ පසු පුහුණු කලාපය විවෘත වේ.','18 பாடப்பிரிவுகளும் முடிந்ததும் பயிற்சி மண்டலம் திறக்கும்.'],
 back:['Practice Zone','පුහුණු කලාපය','பயிற்சி மண்டலம்'],
 pick:['Choose a customer','පාරිභෝගිකයෙකු තෝරන්න','ஒரு வாடிக்கையாளரைத் தேர்ந்தெடுங்கள்'],
 cust:['Customer','පාරිභෝගිකයා','வாடிக்கையாளர்'],
 you:['You','ඔබ','நீங்கள்'],
 best:['Best reply!','හොඳම පිළිතුර!','சிறந்த பதில்!'],
 notbest:['Not the best reply.','මෙය හොඳම පිළිතුර නොවේ.','இது சிறந்த பதில் அல்ல.'],
 cont:['Continue','ඉදිරියට','தொடரவும்'],
 simdone:(s,n)=>[`Chat finished. Best reply on the first try: ${s} of ${n}.`,`කතාබස අවසන්. පළමු උත්සාහයේදීම හොඳම පිළිතුර: ${n}න් ${s}යි.`,`உரையாடல் முடிந்தது. முதல் முயற்சியில் சிறந்த பதில்: ${n}இல் ${s}.`],
 bestsc:(s,n)=>[`Your best: ${s}/${n}`,`ඔබේ හොඳම: ${s}/${n}`,`உங்கள் சிறந்தது: ${s}/${n}`],
 again:['Play again','නැවත කරන්න','மீண்டும் விளையாடு'],
 other:['Another customer','වෙනත් පාරිභෝගිකයෙක්','வேறு வாடிக்கையாளர்'],
 streak:n=>[`Streak: ${n}`,`Streak: ${n}`,`Streak: ${n}`],
 top:n=>[`Best streak: ${n}`,`හොඳම streak: ${n}`,`சிறந்த streak: ${n}`],
 howmuch:['How much is it?','මිල කීයද?','விலை என்ன?'],
 howpriced:['How is this product priced?','මෙම නිෂ්පාදනයේ මිල කියන්නේ කෙසේද?','இந்தத் தயாரிப்பின் விலை எப்படிச் சொல்லப்படுகிறது?'],
 tierq:['A customer orders 250 pieces. Which unit price applies?','පාරිභෝගිකයෙක් 250ක් ඇණවුම් කරයි. අදාළ වන ඒකක මිල කුමක්ද?','வாடிக்கையாளர் 250 ஆர்டர் செய்கிறார். எந்த அலகு விலை பொருந்தும்?'],
 right:['Correct!','නිවැරදියි!','சரி!'],
 wrong:['Not quite. The correct answer is highlighted.','නිවැරදි නැත. නිවැරදි පිළිතුර සලකුණු කර ඇත.','சரியில்லை. சரியான பதில் குறிக்கப்பட்டுள்ளது.'],
 next:['Next question','ඊළඟ ප්‍රශ්නය','அடுத்த கேள்வி'],
 matchq:['Which product do you recommend?','ඔබ නිර්දේශ කරන්නේ කුමන නිෂ්පාදනයද?','நீங்கள் எந்தத் தயாரிப்பைப் பரிந்துரைப்பீர்கள்?'],
 qn:(i,n)=>[`Question ${i} of ${n}`,`ප්‍රශ්නය ${i} / ${n}`,`கேள்வி ${i} / ${n}`],
 msc:(s,n)=>[`You scored ${s} / ${n}`,`ඔබේ ලකුණු ${s} / ${n}`,`உங்கள் மதிப்பெண் ${s} / ${n}`],
 tip:['Tip: on a real call, always ask the six questions before you recommend.','ඉඟිය: සැබෑ ඇමතුමකදී, නිර්දේශ කිරීමට පෙර සැමවිටම ප්‍රශ්න හය අසන්න.','குறிப்பு: உண்மையான அழைப்பில், பரிந்துரைக்கும் முன் எப்போதும் ஆறு கேள்விகளையும் கேளுங்கள்.']
};

/* ---------- Customer simulator ---------- */
const SIMS=[
{id:'s1',ic:'👕',t:['Online clothing seller','Online ඇඳුම් විකුණුම්කරු','Online ஆடை விற்பனையாளர்'],ch:['WhatsApp','WhatsApp','WhatsApp'],steps:[
 {c:['Hi, do you have bags? How much?','ආයුබෝවන්, බෑග් තියෙනවද? කීයද?','வணக்கம், பைகள் இருக்கிறதா? விலை என்ன?'],
  o:[['Yes! Here is our full price list. Let me know what you want.','ඔව්! මෙන්න අපේ සම්පූර්ණ මිල ලැයිස්තුව. ඕන දේ කියන්න.','ஆம்! இதோ எங்கள் முழு விலைப் பட்டியல். என்ன வேண்டும் என்று சொல்லுங்கள்.'],
     ['Hello, thank you for contacting Pack and Seal! What do you sell, and roughly what size and how many do you need?','ආයුබෝවන්, Pack and Seal අමතීම ගැන ස්තූතියි! ඔබ විකුණන්නේ මොනවාද, ආසන්න වශයෙන් කුමන ප්‍රමාණයක් සහ කීයක් අවශ්‍යද?','வணக்கம், Pack and Seal-ஐத் தொடர்பு கொண்டதற்கு நன்றி! நீங்கள் என்ன விற்கிறீர்கள், தோராயமாக என்ன அளவு, எத்தனை தேவை?'],
     ['Our cheapest bag is Rs 6.50.','අපේ ලාභම බෑගය Rs 6.50යි.','எங்கள் மலிவான பை Rs 6.50.']],a:1,
  why:['“Bags” could mean ten different products. Greet warmly, then ask what they sell, the size and the quantity. Then you can advise the right bag.','“බෑග්” කියන්නේ නිෂ්පාදන දහයක් විය හැක. උණුසුම්ව ආචාර කර, ඔවුන් විකුණන දේ, ප්‍රමාණය සහ ගණන අසන්න. එවිට නිවැරදි බෑගය උපදෙස් දිය හැක.','“பைகள்” என்பது பத்து வெவ்வேறு தயாரிப்புகளாக இருக்கலாம். அன்புடன் வரவேற்று, அவர்கள் என்ன விற்கிறார்கள், அளவு, எண்ணிக்கை ஆகியவற்றைக் கேளுங்கள். பிறகு சரியான பையைப் பரிந்துரைக்கலாம்.']},
 {c:['I sell T-shirts online. About 300 orders a month.','මම online T-shirt විකුණනවා. මාසෙට ඇණවුම් 300ක් විතර.','நான் online-இல் T-shirt விற்கிறேன். மாதத்துக்கு சுமார் 300 ஆர்டர்கள்.'],
  o:[['Great! Courier bags are best for posting T-shirts: light, waterproof and tamper-evident. Many sellers also put each shirt in a frosted ziplock first. What size is one folded T-shirt?','නියමයි! T-shirt තැපැල් කිරීමට කුරියර් බෑග් හොඳම යි: සැහැල්ලුයි, ජලය නොවදියි, කවුරුත් විවෘත කළොත් පේනවා. බොහෝ දෙනා එක් එක් shirt එක මුලින්ම frosted ziplock එකකට දමනවා. නවාපු T-shirt එකක ප්‍රමාණය කීයද?','அருமை! T-shirt அனுப்ப கூரியர் பைகளே சிறந்தவை: இலகுவானவை, நீர்புகாதவை, யாராவது திறந்தால் தெரியும். பலர் ஒவ்வொரு shirt-ஐயும் முதலில் frosted ziplock-இல் வைக்கிறார்கள். மடித்த ஒரு T-shirt-இன் அளவு என்ன?'],
     ['You should use corrugated boxes for everything.','හැම දේටම corrugated පෙට්ටි පාවිච්චි කරන්න.','எல்லாவற்றுக்கும் corrugated பெட்டிகளைப் பயன்படுத்துங்கள்.'],
     ['Textile bags are the cheapest, take those.','Textile බෑග් තමයි ලාභම, ඒවා ගන්න.','Textile பைகளே மலிவானவை, அவற்றை எடுங்கள்.']],a:0,
  why:['T-shirts are soft and not fragile, so a box is extra cost. Courier bags are made for posting clothes, and frosted ziplocks keep each shirt clean. Then confirm the size.','T-shirt මෘදුයි, බිඳෙන්නේ නැහැ, ඉතින් පෙට්ටියක් අමතර වියදමක්. කුරියර් බෑග් ඇඳුම් තැපැල් කිරීමටම හදපු ඒවා; frosted ziplock එක් එක් shirt එක පිරිසිදුව තබයි. ඊට පස්සේ ප්‍රමාණය තහවුරු කරන්න.','T-shirt மென்மையானது, உடையாது, எனவே பெட்டி கூடுதல் செலவு. கூரியர் பைகள் ஆடைகளை அனுப்பவே செய்யப்பட்டவை; frosted ziplock ஒவ்வொரு shirt-ஐயும் சுத்தமாக வைக்கும். பிறகு அளவை உறுதிப்படுத்துங்கள்.']},
 {c:['OK. I live in Kandy. How do I get them, and how do I pay?','හරි. මම ඉන්නේ මහනුවර. මට ඒවා ලැබෙන්නේ කොහොමද, ගෙවන්නේ කොහොමද?','சரி. நான் கண்டியில் இருக்கிறேன். எனக்கு எப்படிக் கிடைக்கும், எப்படிப் பணம் செலுத்துவது?'],
  o:[['We only deliver inside Colombo, sorry.','සමාවෙන්න, අපි බෙදාහරින්නේ කොළඹ ඇතුළත පමණයි.','மன்னிக்கவும், கொழும்புக்குள் மட்டுமே விநியோகிக்கிறோம்.'],
     ['Pay cash when the courier arrives.','කුරියර් එක ආවම මුදල් ගෙවන්න.','கூரியர் வந்ததும் பணமாகச் செலுத்துங்கள்.'],
     ['We deliver islandwide! The cheapest way is by train or Pettah transport; courier is faster but costs more. The charge depends on location, size and weight. Payment is by bank transfer, and I will send you the account details with the total.','අපි දිවයින පුරා බෙදාහරිනවා! ලාභම ක්‍රමය දුම්රිය හෝ පිටකොටුව ප්‍රවාහනය; කුරියර් වේගවත් නමුත් මිල වැඩියි. ගාස්තුව ස්ථානය, ප්‍රමාණය සහ බර අනුව වෙනස් වේ. ගෙවීම බැංකු මාරුවකින්; මුළු මුදල සමඟ ගිණුම් විස්තර එවන්නම්.','நாங்கள் நாடு முழுவதும் விநியோகிக்கிறோம்! மலிவான வழி ரயில் அல்லது புறக்கோட்டை போக்குவரத்து; கூரியர் வேகமானது ஆனால் விலை அதிகம். கட்டணம் இடம், அளவு, எடையைப் பொறுத்தது. பணம் வங்கிப் பரிமாற்றம் மூலம்; மொத்தத் தொகையுடன் கணக்கு விவரங்களை அனுப்புகிறேன்.']],a:2,
  why:['We deliver islandwide in three ways. Offer the cheapest first (train or Pettah transport), explain what the charge depends on, and remember: payment is by bank transfer.','අපි ක්‍රම තුනකින් දිවයින පුරා බෙදාහරිනවා. ලාභම ක්‍රමය (දුම්රිය හෝ පිටකොටුව) මුලින් කියන්න, ගාස්තුව රඳා පවතින දේ පැහැදිලි කරන්න, ගෙවීම බැංකු මාරුවකින් බව මතක තබා ගන්න.','நாங்கள் மூன்று வழிகளில் நாடு முழுவதும் விநியோகிக்கிறோம். மலிவான வழியை (ரயில் அல்லது புறக்கோட்டை) முதலில் சொல்லுங்கள், கட்டணம் எதைப் பொறுத்தது என்று விளக்குங்கள், பணம் வங்கிப் பரிமாற்றம் மூலம் என்பதை நினைவில் கொள்ளுங்கள்.']}]},
{id:'s2',ic:'🕯️',t:['Candle maker with glass jars','වීදුරු භාජන ඉටිපන්දම් නිෂ්පාදකයා','கண்ணாடி ஜாடி மெழுகுவர்த்தி தயாரிப்பாளர்'],ch:['Phone call','දුරකථන ඇමතුම','தொலைபேசி அழைப்பு'],steps:[
 {c:['I make candles in glass jars and send them by courier. Some arrive broken. Can you help?','මම වීදුරු භාජනවල ඉටිපන්දම් හදලා කුරියර් කරනවා. සමහර ඒවා කැඩිලා යනවා. උදව් කරන්න පුළුවන්ද?','நான் கண்ணாடி ஜாடிகளில் மெழுகுவர்த்தி செய்து கூரியரில் அனுப்புகிறேன். சில உடைந்து போய்ச் சேர்கின்றன. உதவ முடியுமா?'],
  o:[['Sorry to hear that. Yes, we can help. How big is one jar, how many go in one parcel, and how many do you send a month?','එය අහන්න කනගාටුයි. ඔව්, අපට උදව් කළ හැක. එක් භාජනයක ප්‍රමාණය කීයද, එක පාර්සලයකට කීයක් යනවද, මාසෙට කීයක් යවනවද?','கேட்க வருத்தமாக உள்ளது. ஆம், உதவ முடியும். ஒரு ஜாடியின் அளவு என்ன, ஒரு பார்சலில் எத்தனை, மாதத்துக்கு எத்தனை அனுப்புகிறீர்கள்?'],
     ['Use a courier bag, it is cheapest.','කුරියර් බෑගයක් පාවිච්චි කරන්න, ඒක ලාභම යි.','கூரியர் பையைப் பயன்படுத்துங்கள், அது மலிவானது.'],
     ['That is the courier’s problem, not ours.','ඒක කුරියර් එකේ ප්‍රශ්නයක්, අපේ නෙවෙයි.','அது கூரியரின் பிரச்சினை, எங்களுடையது அல்ல.']],a:0,
  why:['Show you care, then ask the six questions: size, quantity per parcel, quantity per month. A courier bag alone will not protect glass.','ඔබ සැලකිලිමත් බව පෙන්වා, ප්‍රශ්න හය අසන්න: ප්‍රමාණය, පාර්සලයකට ගණන, මාසෙට ගණන. කුරියර් බෑගයක් පමණක් වීදුරු ආරක්ෂා කරන්නේ නැහැ.','அக்கறை காட்டி, ஆறு கேள்விகளைக் கேளுங்கள்: அளவு, ஒரு பார்சலில் எத்தனை, மாதத்துக்கு எத்தனை. கூரியர் பை மட்டும் கண்ணாடியைப் பாதுகாக்காது.']},
 {c:['Jars are about 3 inches. I send around 50 a month, one or two per parcel.','භාජන අඟල් 3ක් විතර. මාසෙට 50ක් විතර යවනවා, පාර්සලයකට එකක් හෝ දෙකක්.','ஜாடிகள் சுமார் 3 அங்குலம். மாதத்துக்கு சுமார் 50 அனுப்புகிறேன், ஒரு பார்சலில் ஒன்று அல்லது இரண்டு.'],
  o:[['Wrap them in stretch film only.','Stretch film එකෙන් විතරක් ඔතන්න.','Stretch film-ஆல் மட்டும் சுற்றுங்கள்.'],
     ['Use a small corrugated box, wrap each jar in bubble wrap or honeycomb paper so it cannot move, and seal the box with clear tape.','කුඩා corrugated පෙට්ටියක් ගන්න, එක් එක් භාජනය නොසෙල්වෙන සේ bubble wrap හෝ honeycomb කඩදාසියෙන් ඔතා, clear tape වලින් පෙට්ටිය වසන්න.','சிறிய corrugated பெட்டியைப் பயன்படுத்துங்கள், ஒவ்வொரு ஜாடியும் அசையாதபடி bubble wrap அல்லது honeycomb காகிதத்தால் சுற்றி, clear tape-ஆல் பெட்டியை மூடுங்கள்.'],
     ['Put them in a gift bag.','තෑගි බෑගයක දමන්න.','பரிசுப் பையில் வையுங்கள்.']],a:1,
  why:['Fragile items need three things: a box, cushioning so they cannot move (bubble wrap, or plastic-free honeycomb), and tape to seal it.','බිඳෙන භාණ්ඩ වලට දේවල් තුනක් ඕන: පෙට්ටියක්, නොසෙල්වෙන්න ආරක්ෂාවක් (bubble wrap, නැත්නම් ප්ලාස්ටික් නැති honeycomb), සහ වසන්න ටේප්.','உடையக்கூடிய பொருட்களுக்கு மூன்று தேவை: பெட்டி, அசையாமல் இருக்க மெத்தை (bubble wrap, அல்லது பிளாஸ்டிக் இல்லாத honeycomb), மூட டேப்.']},
 {c:['Can I come and see the boxes before I buy?','මිලදී ගන්න කලින් ඇවිත් පෙට්ටි බලන්න පුළුවන්ද?','வாங்குவதற்கு முன் வந்து பெட்டிகளைப் பார்க்கலாமா?'],
  o:[['Of course! Visit our showroom at No. 260, Avissawella Road, Mulleriyawa New Town. We are open 9 am to 6 pm, Monday to Saturday, closed on Sundays, Poya days and mercantile holidays.','ඇත්තෙන්ම! අංක 260, අවිස්සාවේල්ල පාර, මුල්ලේරියාව නව නගරයේ අපේ showroom එකට එන්න. අපි සඳුදා සිට සෙනසුරාදා පෙ.ව. 9 සිට ප.ව. 6 දක්වා විවෘතයි; ඉරිදා, පෝය සහ වෙළඳ නිවාඩු දිනවල වසා ඇත.','நிச்சயமாக! இல. 260, அவிசாவளை வீதி, முல்லேரியாவ புதிய நகரத்தில் உள்ள எங்கள் showroom-க்கு வாருங்கள். திங்கள் முதல் சனி வரை காலை 9 முதல் மாலை 6 வரை திறந்திருக்கும்; ஞாயிறு, போயா, வர்த்தக விடுமுறை நாட்களில் மூடப்படும்.'],
     ['No, we are online only.','නැහැ, අපි online විතරයි.','இல்லை, நாங்கள் online மட்டும்.'],
     ['Come any time, we are open every day.','ඕනෑම වෙලාවක එන්න, අපි හැමදාම ඇරලා.','எப்போது வேண்டுமானாலும் வாருங்கள், தினமும் திறந்திருக்கிறோம்.']],a:0,
  why:['Our new showroom is made for this! Give the address and the correct opening hours, including the days we are closed.','අපේ නව showroom එක හැදුවේම මේකට! ලිපිනය සහ වසා ඇති දින ඇතුළුව නිවැරදි විවෘත වේලාවන් කියන්න.','எங்கள் புதிய showroom இதற்காகவே! முகவரியையும், மூடப்படும் நாட்கள் உட்பட சரியான நேரங்களையும் சொல்லுங்கள்.']}]},
{id:'s3',ic:'🛍️',t:['Small shop asking for credit','ණයට ඉල්ලන කුඩා සාප්පුව','கடனில் கேட்கும் சிறிய கடை'],ch:['Phone call','දුරකථන ඇමතුම','தொலைபேசி அழைப்பு'],steps:[
 {c:['I want 300 white frosted ziplocks, 8 × 12 inch. Can I pay next month?','මට සුදු frosted ziplock 300ක් ඕන, 8 × 12 අඟල්. ලබන මාසේ ගෙවන්න පුළුවන්ද?','எனக்கு 300 வெள்ளை frosted ziplock வேண்டும், 8 × 12 அங்குலம். அடுத்த மாதம் பணம் செலுத்தலாமா?'],
  o:[['Sure, no problem.','හරි, කමක් නැහැ.','சரி, பரவாயில்லை.'],
     ['Thank you for the order! We work with bank transfer. Credit is only for big companies with manager approval, so payment is needed before dispatch.','ඇණවුමට ස්තූතියි! අපි වැඩ කරන්නේ බැංකු මාරු මගින්. ණය දෙන්නේ කළමනාකරු අනුමත කළ විශාල සමාගම් වලට පමණයි, ඒ නිසා යැවීමට පෙර ගෙවීම අවශ්‍යයි.','ஆர்டருக்கு நன்றி! நாங்கள் வங்கிப் பரிமாற்றம் மூலம் வேலை செய்கிறோம். கடன் மேலாளர் அனுமதியுடன் பெரிய நிறுவனங்களுக்கு மட்டுமே, எனவே அனுப்புவதற்கு முன் பணம் தேவை.'],
     ['Pay half now and half later.','දැන් බාගයක් ගෙවලා ඉතිරිය පස්සේ ගෙවන්න.','இப்போது பாதி, பிறகு பாதி செலுத்துங்கள்.']],a:1,
  why:['Be polite but clear: payment is by bank transfer, and credit is only for big companies with manager approval. You cannot make your own credit deals.','ආචාරශීලී නමුත් පැහැදිලි වන්න: ගෙවීම බැංකු මාරුවකින්; ණය කළමනාකරු අනුමත කළ විශාල සමාගම් වලට පමණයි. ඔබට ම ණය ගනුදෙනු කළ නොහැක.','மரியாதையாக ஆனால் தெளிவாக இருங்கள்: பணம் வங்கிப் பரிமாற்றம் மூலம்; கடன் மேலாளர் அனுமதியுடன் பெரிய நிறுவனங்களுக்கு மட்டும். நீங்களே கடன் ஒப்பந்தம் செய்ய முடியாது.']},
 {c:['Hmm. I saw cheaper bags on Daraz.','හ්ම්. මම Daraz එකේ ලාභ බෑග් දැක්කා.','ம்ம். Daraz-இல் மலிவான பைகளைப் பார்த்தேன்.'],
  o:[['Daraz sellers are cheating you.','Daraz විකුණුම්කරුවෝ ඔයාව රවට්ටනවා.','Daraz விற்பனையாளர்கள் உங்களை ஏமாற்றுகிறார்கள்.'],
     ['Then buy from Daraz.','එහෙනම් Daraz එකෙන් ගන්න.','அப்படியென்றால் Daraz-இல் வாங்குங்கள்.'],
     ['I understand. Our ziplocks are strong and reusable, you can see them in our showroom, and because you are buying 300 you already get our 200+ price of Rs 19 each instead of Rs 30.','මට තේරෙනවා. අපේ ziplock ශක්තිමත්, නැවත පාවිච්චි කළ හැකියි, අපේ showroom එකේ බලන්නත් පුළුවන්. ඔබ 300ක් ගන්න නිසා දැනටමත් Rs 30 වෙනුවට එකක් Rs 19ක 200+ මිල ලැබෙනවා.','புரிகிறது. எங்கள் ziplock-கள் உறுதியானவை, மீண்டும் பயன்படுத்தலாம், showroom-இல் பார்க்கவும் முடியும். நீங்கள் 300 வாங்குவதால் ஏற்கனவே Rs 30-க்குப் பதிலாக ஒன்று Rs 19 என்ற 200+ விலை கிடைக்கிறது.']],a:2,
  why:['Never criticise competitors or give up. Explain our value (quality, showroom, advice) and the bulk price they already qualify for.','තරඟකරුවන් විවේචනය කරන්න එපා, අත්හරින්නත් එපා. අපේ වටිනාකම (ගුණාත්මකභාවය, showroom, උපදෙස්) සහ ඔවුන්ට දැනටමත් ලැබෙන තොග මිල පැහැදිලි කරන්න.','போட்டியாளர்களை ஒருபோதும் குறை சொல்லாதீர்கள், விட்டுக்கொடுக்கவும் வேண்டாம். எங்கள் மதிப்பையும் (தரம், showroom, ஆலோசனை) அவர்களுக்கு ஏற்கனவே கிடைக்கும் மொத்த விலையையும் விளக்குங்கள்.']},
 {c:['OK, I will take them. What do I pay?','හරි, මම ගන්නම්. මම ගෙවන්න ඕන කීයද?','சரி, வாங்குகிறேன். நான் எவ்வளவு செலுத்த வேண்டும்?'],
  o:[['Let me confirm: 300 white frosted ziplocks, 8 × 12 inch, at Rs 19 each = Rs 5,700, plus the delivery charge for your area. Shall I send the bank details?','තහවුරු කරන්නම්: සුදු frosted ziplock 300, 8 × 12 අඟල්, එකක් Rs 19 = Rs 5,700, ඔබේ ප්‍රදේශයට බෙදාහැරීමේ ගාස්තුව අමතරව. බැංකු විස්තර එවන්නද?','உறுதிப்படுத்துகிறேன்: 300 வெள்ளை frosted ziplock, 8 × 12 அங்குலம், ஒன்று Rs 19 = Rs 5,700, உங்கள் பகுதிக்கான விநியோகக் கட்டணம் தனி. வங்கி விவரங்களை அனுப்பட்டுமா?'],
     ['Rs 9,000.','Rs 9,000.','Rs 9,000.'],
     ['Around five or six thousand.','පන්දාහක් හයදාහක් විතර.','ஐந்து அல்லது ஆறு ஆயிரம் அளவில்.']],a:0,
  why:['Before asking for payment, always repeat back the product, size, quantity, unit price, delivery charge and total. 300 × Rs 19 = Rs 5,700 (the 200+ price).','ගෙවීම ඉල්ලීමට පෙර, සැමවිටම නිෂ්පාදනය, ප්‍රමාණය, ගණන, ඒකක මිල, බෙදාහැරීමේ ගාස්තුව සහ මුළු මුදල නැවත කියන්න. 300 × Rs 19 = Rs 5,700 (200+ මිල).','பணம் கேட்பதற்கு முன், தயாரிப்பு, அளவு, எண்ணிக்கை, அலகு விலை, விநியோகக் கட்டணம், மொத்தம் ஆகியவற்றை எப்போதும் மீண்டும் சொல்லுங்கள். 300 × Rs 19 = Rs 5,700 (200+ விலை).']}]},
{id:'s4',ic:'🖨️',t:['Logo printing in a hurry','ඉක්මනින් ලාංඡන මුද්‍රණය','அவசர லோகோ அச்சிடுதல்'],ch:['WhatsApp','WhatsApp','WhatsApp'],steps:[
 {c:['I need 500 boxes with my logo printed by this Friday!','මට මේ සිකුරාදාට කලින් මගේ logo එක මුද්‍රණය කළ පෙට්ටි 500ක් ඕන!','இந்த வெள்ளிக்கிழமைக்குள் என் லோகோ அச்சிட்ட 500 பெட்டிகள் வேண்டும்!'],
  o:[['No problem, Friday is fine!','ප්‍රශ්නයක් නැහැ, සිකුරාදා හරි!','பிரச்சினை இல்லை, வெள்ளிக்கிழமை சரி!'],
     ['We can help with printed boxes. Printing is done by our partner supplier, so I will check the exact time with them. What size box, and how many colours is your logo?','මුද්‍රිත පෙට්ටි සඳහා අපට උදව් කළ හැක. මුද්‍රණය කරන්නේ අපේ හවුල්කාර සැපයුම්කරු, ඒ නිසා නිශ්චිත කාලය ඔවුන්ගෙන් අසා දැනගන්නම්. පෙට්ටියේ ප්‍රමාණය කීයද, logo එකේ වර්ණ කීයක් තියෙනවද?','அச்சிட்ட பெட்டிகளுக்கு உதவ முடியும். அச்சிடுவது எங்கள் கூட்டாளி சப்ளையர், எனவே சரியான நேரத்தை அவர்களிடம் கேட்டுச் சொல்கிறேன். பெட்டியின் அளவு என்ன, லோகோவில் எத்தனை வண்ணங்கள்?'],
     ['We don’t do printing.','අපි මුද්‍රණය කරන්නේ නැහැ.','நாங்கள் அச்சிடுவதில்லை.']],a:1,
  why:['We do offer custom printing through our partner suppliers, but the lead time comes from them. Never promise a date yourself. Collect the details they need.','අපි හවුල්කාර සැපයුම්කරුවන් හරහා මුද්‍රණය ලබා දෙනවා, නමුත් කාලය කියන්නේ ඔවුන්. ඔබම දිනයක් පොරොන්දු වෙන්න එපා. ඔවුන්ට අවශ්‍ය විස්තර එකතු කරන්න.','கூட்டாளி சப்ளையர்கள் மூலம் அச்சிடுதல் வழங்குகிறோம், ஆனால் காலத்தை அவர்களே சொல்வார்கள். நீங்களே தேதி வாக்களிக்காதீர்கள். அவர்களுக்குத் தேவையான விவரங்களைச் சேகரியுங்கள்.']},
 {c:['Just tell me yes or no, can you do Friday?','ඔව් ද නැද්ද කියන්න, සිකුරාදාට පුළුවන්ද?','ஆம் அல்லது இல்லை என்று சொல்லுங்கள், வெள்ளிக்கிழமை முடியுமா?'],
  o:[['Yes.','ඔව්.','ஆம்.'],
     ['I don’t want to promise something and let you down. Send me the size and your logo now, I will check with our printing partner today and call you back with a firm date.','ඔබව අසරණ කරන පොරොන්දුවක් දෙන්න මම කැමති නැහැ. දැන් ප්‍රමාණය සහ logo එක එවන්න, අද ම අපේ මුද්‍රණ හවුල්කරුගෙන් අසා ස්ථිර දිනයක් සමඟ ඔබට කතා කරන්නම්.','உங்களை ஏமாற்றும் வாக்குறுதியைத் தர விரும்பவில்லை. அளவையும் லோகோவையும் இப்போதே அனுப்புங்கள், இன்றே எங்கள் அச்சுக் கூட்டாளியிடம் கேட்டு உறுதியான தேதியுடன் அழைக்கிறேன்.'],
     ['Probably, I think so.','බොහෝ විට, මට හිතෙනවා.','அநேகமாக, அப்படித்தான் நினைக்கிறேன்.']],a:1,
  why:['Honesty keeps customers. A wrong promise loses them. Give a clear next step and a time you will call back.','අවංකභාවය පාරිභෝගිකයන් රඳවා ගනී. වැරදි පොරොන්දුවක් ඔවුන් නැති කරයි. පැහැදිලි ඊළඟ පියවරක් සහ නැවත කතා කරන වේලාවක් දෙන්න.','நேர்மை வாடிக்கையாளர்களைத் தக்கவைக்கும். தவறான வாக்குறுதி அவர்களை இழக்கச் செய்யும். தெளிவான அடுத்த படியையும், திரும்ப அழைக்கும் நேரத்தையும் சொல்லுங்கள்.']},
 {c:['And how much will the printing cost?','මුද්‍රණයට කීයක් යයිද?','அச்சிடுவதற்கு எவ்வளவு செலவாகும்?'],
  o:[['About Rs 50 per box.','පෙට්ටියකට Rs 50ක් විතර.','ஒரு பெட்டிக்கு சுமார் Rs 50.'],
     ['It depends on the box size, the quantity and the number of colours. I will get a quote from our partner and send it to you with the date.','එය පෙට්ටියේ ප්‍රමාණය, ගණන සහ වර්ණ ගණන අනුව වෙනස් වේ. අපේ හවුල්කරුගෙන් මිල ගණනක් ලබාගෙන දිනය සමඟ එවන්නම්.','அது பெட்டியின் அளவு, எண்ணிக்கை, வண்ணங்களின் எண்ணிக்கையைப் பொறுத்தது. எங்கள் கூட்டாளியிடம் விலை பெற்று தேதியுடன் அனுப்புகிறேன்.'],
     ['Printing is free.','මුද්‍රණය නොමිලේ.','அச்சிடுதல் இலவசம்.']],a:1,
  why:['Never guess a price. If it is not on the price list, get the real quote first.','කිසිදා මිලක් අනුමාන කරන්න එපා. මිල ලැයිස්තුවේ නැත්නම්, මුලින්ම සැබෑ මිල ගණන ලබා ගන්න.','விலையை ஒருபோதும் ஊகிக்காதீர்கள். விலைப் பட்டியலில் இல்லையெனில், முதலில் உண்மையான விலையைப் பெறுங்கள்.']}]},
{id:'s5',ic:'😠',t:['Unhappy customer','අසතුටු පාරිභෝගිකයා','அதிருப்தியான வாடிக்கையாளர்'],ch:['Phone call','දුරකථන ඇමතුම','தொலைபேசி அழைப்பு'],steps:[
 {c:['My order just arrived and half the boxes are crushed! This is unacceptable!','මගේ ඇණවුම දැන් ආවා, පෙට්ටි වලින් බාගයක් පොඩි වෙලා! මේක පිළිගන්න බැහැ!','என் ஆர்டர் இப்போது வந்தது, பாதி பெட்டிகள் நசுங்கியுள்ளன! இது ஏற்றுக்கொள்ள முடியாதது!'],
  o:[['That is not our fault, it is the courier.','ඒක අපේ වරදක් නෙවෙයි, කුරියර් එකේ.','அது எங்கள் தவறு அல்ல, கூரியரின் தவறு.'],
     ['I am really sorry this happened. Could you send me your order number and a few photos of the boxes on WhatsApp so I can look into it right away?','මෙය සිදුවීම ගැන මම ඇත්තටම කනගාටු වෙනවා. වහාම සොයා බලන්න ඔබේ ඇණවුම් අංකය සහ පෙට්ටි වල ඡායාරූප කිහිපයක් WhatsApp මගින් එවන්න පුළුවන්ද?','இது நடந்ததற்கு உண்மையில் வருந்துகிறேன். உடனே பார்க்க, உங்கள் ஆர்டர் எண்ணையும் பெட்டிகளின் சில புகைப்படங்களையும் WhatsApp-இல் அனுப்ப முடியுமா?'],
     ['Please calm down.','කරුණාකර සන්සුන් වෙන්න.','தயவுசெய்து அமைதியாக இருங்கள்.']],a:1,
  why:['First say sorry and show you will act. Never blame anyone. Ask for the order number and photos so you have the facts.','මුලින්ම සමාව ඉල්ලා ඔබ ක්‍රියා කරන බව පෙන්වන්න. කිසිවෙකුට දොස් පවරන්න එපා. කරුණු දැනගන්න ඇණවුම් අංකය සහ ඡායාරූප ඉල්ලන්න.','முதலில் மன்னிப்புக் கேட்டு, நீங்கள் நடவடிக்கை எடுப்பீர்கள் என்று காட்டுங்கள். யாரையும் குற்றம் சொல்லாதீர்கள். உண்மைகளை அறிய ஆர்டர் எண்ணையும் புகைப்படங்களையும் கேளுங்கள்.']},
 {c:['I sent the photos. So what are you going to do? I want a refund now!','මම ඡායාරූප එව්වා. දැන් ඔයා මොකද කරන්නේ? මට දැන්ම මුදල් ආපසු ඕන!','புகைப்படங்களை அனுப்பினேன். இப்போது என்ன செய்யப் போகிறீர்கள்? எனக்கு இப்போதே பணம் திரும்ப வேண்டும்!'],
  o:[['OK, I will refund you now.','හරි, මම දැන්ම මුදල් ආපසු දෙන්නම්.','சரி, இப்போதே பணம் திருப்பித் தருகிறேன்.'],
     ['Refunds are not possible.','මුදල් ආපසු දෙන්න බැහැ.','பணம் திருப்பித் தர முடியாது.'],
     ['Thank you for the photos. I am passing this to my supervisor right now and I will call you back before 4 pm today with a solution.','ඡායාරූප වලට ස්තූතියි. මම මෙය දැන්ම මගේ අධීක්ෂකට යොමු කරනවා, අද ප.ව. 4ට කලින් විසඳුමක් සමඟ ඔබට කතා කරන්නම්.','புகைப்படங்களுக்கு நன்றி. இதை இப்போதே என் மேற்பார்வையாளரிடம் அனுப்புகிறேன், இன்று மாலை 4 மணிக்கு முன் தீர்வுடன் உங்களை அழைக்கிறேன்.']],a:2,
  why:['Do not promise or refuse a refund yourself. Escalate to your supervisor, give a clear time, and make sure you call back on time.','මුදල් ආපසු දීම ඔබම පොරොන්දු වෙන්නවත් ප්‍රතික්ෂේප කරන්නවත් එපා. අධීක්ෂකට යොමු කර, පැහැදිලි වේලාවක් දී, ඒ වේලාවට නැවත කතා කරන්න.','பணம் திருப்பித் தருவதை நீங்களே வாக்களிக்கவோ மறுக்கவோ வேண்டாம். மேற்பார்வையாளரிடம் கொண்டு செல்லுங்கள், தெளிவான நேரம் சொல்லுங்கள், அந்த நேரத்தில் திரும்ப அழையுங்கள்.']}]},
{id:'s6',ic:'📦',t:['Price that is not on the list','ලැයිස්තුවේ නැති මිලක්','பட்டியலில் இல்லாத விலை'],ch:['Phone call','දුරකථන ඇමතුම','தொலைபேசி அழைப்பு'],steps:[
 {c:['How much for a 1,000 m roll of rope and 50 heavy-duty sacks?','කඹ මීටර් 1,000 රෝල් එකක් සහ heavy-duty ගෝනි 50ක් කීයද?','1,000 m கயிறு roll ஒன்றும் 50 heavy-duty சாக்குகளும் எவ்வளவு?'],
  o:[['Rope is about Rs 2,000 and sacks about Rs 100 each.','කඹ Rs 2,000ක් විතර, ගෝනි එකක් Rs 100ක් විතර.','கயிறு சுமார் Rs 2,000, சாக்கு ஒன்று சுமார் Rs 100.'],
     ['We have both. These prices are not on my list, so let me check with my manager and send you an exact quote within 30 minutes. Is WhatsApp OK?','දෙකම තියෙනවා. මේ මිල මගේ ලැයිස්තුවේ නැති නිසා කළමනාකරුගෙන් අසා විනාඩි 30ක් ඇතුළත නිවැරදි මිල ගණනක් එවන්නම්. WhatsApp හරිද?','இரண்டும் உள்ளன. இந்த விலைகள் என் பட்டியலில் இல்லை, எனவே மேலாளரிடம் கேட்டு 30 நிமிடங்களுக்குள் சரியான விலையை அனுப்புகிறேன். WhatsApp சரியா?'],
     ['We don’t sell those.','අපි ඒවා විකුණන්නේ නැහැ.','நாங்கள் அவற்றை விற்பதில்லை.']],a:1,
  why:['We do sell rope and sacks (other items), but the price is not on the list. Ask your manager before quoting, and promise a quick reply.','අපි කඹ සහ ගෝනි (වෙනත් භාණ්ඩ) විකුණනවා, නමුත් මිල ලැයිස්තුවේ නැහැ. මිල කීමට පෙර කළමනාකරුගෙන් අසා, ඉක්මන් පිළිතුරක් පොරොන්දු වන්න.','நாங்கள் கயிறு, சாக்குகளை (பிற பொருட்கள்) விற்கிறோம், ஆனால் விலை பட்டியலில் இல்லை. விலை சொல்லும் முன் மேலாளரிடம் கேளுங்கள், விரைவான பதிலை வாக்களியுங்கள்.']},
 {c:['Actually I will just come to the shop. I can be there at 6.30 this evening.','ඇත්තටම මම කඩේට එන්නම්. අද හවස 6.30ට එන්න පුළුවන්.','உண்மையில் கடைக்கே வருகிறேன். இன்று மாலை 6.30க்கு வர முடியும்.'],
  o:[['Sure, see you at 6.30.','හරි, 6.30ට හමුවෙමු.','சரி, 6.30க்குச் சந்திப்போம்.'],
     ['We close at 6 pm. Could you come tomorrow from 9 am? I will keep your quote ready.','අපි ප.ව. 6ට වහනවා. හෙට පෙ.ව. 9 සිට එන්න පුළුවන්ද? ඔබේ මිල ගණන සූදානම් කර තබන්නම්.','நாங்கள் மாலை 6 மணிக்கு மூடுகிறோம். நாளை காலை 9 மணி முதல் வர முடியுமா? உங்கள் விலையைத் தயாராக வைத்திருக்கிறேன்.'],
     ['We are closed today.','අද අපි වහලා.','இன்று மூடியுள்ளோம்.']],a:1,
  why:['Know the opening hours: 9 am to 6 pm, Monday to Saturday. Offer a better time so the customer is not disappointed.','විවෘත වේලාවන් දැනගන්න: සඳුදා සිට සෙනසුරාදා පෙ.ව. 9 සිට ප.ව. 6. පාරිභෝගිකයා කලකිරෙන්නේ නැති වෙන්න වඩා හොඳ වේලාවක් යෝජනා කරන්න.','திறந்திருக்கும் நேரம் தெரிந்திருக்க வேண்டும்: திங்கள் முதல் சனி, காலை 9 முதல் மாலை 6. வாடிக்கையாளர் ஏமாறாமல் இருக்க சிறந்த நேரத்தைப் பரிந்துரையுங்கள்.']}]},
{id:'s7',ic:'🏨',t:['Big company wanting credit','ණය ඉල්ලන විශාල සමාගම','கடன் கேட்கும் பெரிய நிறுவனம்'],ch:['Phone call','දුරකථන ඇමතුම','தொலைபேசி அழைப்பு'],steps:[
 {c:['We are a hotel group. We want boxes and tape every month, on 30-day credit.','අපි හෝටල් සමූහයක්. අපිට හැම මාසෙම පෙට්ටි සහ ටේප් ඕන, දින 30 ණයට.','நாங்கள் ஒரு ஹோட்டல் குழுமம். ஒவ்வொரு மாதமும் பெட்டிகளும் டேப்பும் வேண்டும், 30 நாள் கடனில்.'],
  o:[['Yes, 30 days credit is fine.','ඔව්, දින 30 ණය හරි.','ஆம், 30 நாள் கடன் சரி.'],
     ['Thank you for choosing us! Credit is possible for big companies with my manager’s approval. May I take your company name, contact person, and the products and monthly quantities? I will pass it to my manager today.','අපව තෝරා ගැනීමට ස්තූතියි! කළමනාකරුගේ අනුමැතිය සමඟ විශාල සමාගම් වලට ණය දිය හැක. ඔබේ සමාගමේ නම, සම්බන්ධ කරගත යුතු පුද්ගලයා, නිෂ්පාදන සහ මාසික ප්‍රමාණ ලබා ගන්නද? අදම මගේ කළමනාකරුට යොමු කරන්නම්.','எங்களைத் தேர்ந்தெடுத்ததற்கு நன்றி! மேலாளர் அனுமதியுடன் பெரிய நிறுவனங்களுக்குக் கடன் வழங்க முடியும். உங்கள் நிறுவனப் பெயர், தொடர்பு நபர், தயாரிப்புகள், மாதாந்த அளவுகளைப் பெறலாமா? இன்றே என் மேலாளரிடம் அனுப்புகிறேன்.'],
     ['We never give credit.','අපි කිසිම විටෙක ණය දෙන්නේ නැහැ.','நாங்கள் ஒருபோதும் கடன் கொடுப்பதில்லை.']],a:1,
  why:['Big companies can get credit, but only with manager approval. Never approve it yourself and never refuse it outright. Collect the details and pass them on.','විශාල සමාගම් වලට ණය ලැබිය හැක, නමුත් කළමනාකරුගේ අනුමැතිය සමඟ පමණයි. ඔබම අනුමත කරන්නත්, එකවරම ප්‍රතික්ෂේප කරන්නත් එපා. විස්තර එකතු කර යොමු කරන්න.','பெரிய நிறுவனங்களுக்குக் கடன் கிடைக்கலாம், ஆனால் மேலாளர் அனுமதியுடன் மட்டும். நீங்களே அனுமதிக்கவோ, நேரடியாக மறுக்கவோ வேண்டாம். விவரங்களைச் சேகரித்து அனுப்புங்கள்.']},
 {c:['Good. Can you email us a quotation?','හොඳයි. අපිට quotation එකක් email කරන්න පුළුවන්ද?','நல்லது. எங்களுக்கு quotation ஒன்றை email செய்ய முடியுமா?'],
  o:[['Just check the prices on our website.','අපේ website එකේ මිල බලන්න.','எங்கள் website-இல் விலைகளைப் பாருங்கள்.'],
     ['I will guess the prices and send it now.','මම මිල අනුමාන කරලා දැන්ම එවන්නම්.','விலைகளை ஊகித்து இப்போதே அனுப்புகிறேன்.'],
     ['Of course. Please give me your email address. I will confirm the items, sizes and quantities with you, check the prices with my manager, and send the quotation today.','ඇත්තෙන්ම. කරුණාකර ඔබේ email ලිපිනය දෙන්න. භාණ්ඩ, ප්‍රමාණ සහ ගණන් ඔබ සමඟ තහවුරු කර, කළමනාකරු සමඟ මිල පරීක්ෂා කර, අදම quotation එක එවන්නම්.','நிச்சயமாக. உங்கள் email முகவரியைத் தாருங்கள். பொருட்கள், அளவுகள், எண்ணிக்கைகளை உங்களுடன் உறுதிப்படுத்தி, மேலாளரிடம் விலைகளைச் சரிபார்த்து, இன்றே quotation அனுப்புகிறேன்.']],a:2,
  why:['A big customer deserves a proper quotation. Confirm the details first, check prices for a large order with your manager, and give a clear time.','විශාල පාරිභෝගිකයෙකුට නිසි quotation එකක් ලැබිය යුතුයි. මුලින් විස්තර තහවුරු කර, විශාල ඇණවුමක මිල කළමනාකරු සමඟ පරීක්ෂා කර, පැහැදිලි වේලාවක් දෙන්න.','பெரிய வாடிக்கையாளருக்குச் சரியான quotation தேவை. முதலில் விவரங்களை உறுதிப்படுத்தி, பெரிய ஆர்டருக்கான விலைகளை மேலாளரிடம் சரிபார்த்து, தெளிவான நேரத்தைச் சொல்லுங்கள்.']}]},
{id:'s8',ic:'📷',t:['Customer who sends only a photo','ඡායාරූපයක් පමණක් එවන පාරිභෝගිකයා','புகைப்படம் மட்டும் அனுப்பும் வாடிக்கையாளர்'],ch:['WhatsApp','WhatsApp','WhatsApp'],steps:[
 {c:['[Photo of a brown box] Price?','[දුඹුරු පෙට්ටියක ඡායාරූපයක්] මිල?','[பழுப்புப் பெட்டியின் புகைப்படம்] விலை?'],
  o:[['Rs 110.','Rs 110.','Rs 110.'],
     ['Thank you! This looks like our corrugated box. Boxes come in many sizes. What will you pack in it, and what size and how many do you need?','ස්තූතියි! මෙය අපේ corrugated පෙට්ටියක් වගේ. පෙට්ටි ප්‍රමාණ ගොඩක් තියෙනවා. ඔබ ඇතුළට දමන්නේ මොනවාද, කුමන ප්‍රමාණයක් සහ කීයක් අවශ්‍යද?','நன்றி! இது எங்கள் corrugated பெட்டி போல் தெரிகிறது. பெட்டிகள் பல அளவுகளில் உள்ளன. உள்ளே என்ன வைப்பீர்கள், என்ன அளவு, எத்தனை தேவை?'],
     ['Please call us instead.','ඒ වෙනුවට අපිට call කරන්න.','அதற்குப் பதிலாக எங்களை அழையுங்கள்.']],a:1,
  why:['A photo does not show the size. Never quote a price from a photo alone. Ask the six questions in the same chat, where the customer already is.','ඡායාරූපයකින් ප්‍රමාණය පේන්නේ නැහැ. ඡායාරූපයක් පමණක් බලා කිසිදා මිල කියන්න එපා. පාරිභෝගිකයා දැනටමත් සිටින chat එකේම ප්‍රශ්න හය අසන්න.','புகைப்படத்தில் அளவு தெரியாது. புகைப்படத்தை மட்டும் பார்த்து விலை சொல்லாதீர்கள். வாடிக்கையாளர் ஏற்கனவே இருக்கும் அதே chat-இல் ஆறு கேள்விகளையும் கேளுங்கள்.']},
 {c:['For books. About 12 × 9 × 4 inches. 50 boxes.','පොත් වලට. අඟල් 12 × 9 × 4 විතර. පෙට්ටි 50ක්.','புத்தகங்களுக்கு. சுமார் 12 × 9 × 4 அங்குலம். 50 பெட்டிகள்.'],
  o:[['Any box will do for books.','පොත් වලට ඕනෑම පෙට්ටියක් හරි.','புத்தகங்களுக்கு எந்தப் பெட்டியும் சரி.'],
     ['Sorry, we don’t have that exact size.','සමාවෙන්න, අපිට ඒ හරියටම ප්‍රමාණය නැහැ.','மன்னிக்கவும், அந்தச் சரியான அளவு எங்களிடம் இல்லை.'],
     ['Thank you. Let me find the closest size on our price list and send you the price per piece, the total for 50 and the delivery charge for your area.','ස්තූතියි. අපේ මිල ලැයිස්තුවේ ආසන්නම ප්‍රමාණය සොයා, එකක මිල, 50ක මුළු මුදල සහ ඔබේ ප්‍රදේශයට බෙදාහැරීමේ ගාස්තුව එවන්නම්.','நன்றி. எங்கள் விலைப் பட்டியலில் மிக நெருக்கமான அளவைக் கண்டுபிடித்து, ஒன்றின் விலை, 50க்கான மொத்தம், உங்கள் பகுதிக்கான விநியோகக் கட்டணம் ஆகியவற்றை அனுப்புகிறேன்.']],a:2,
  why:['Match their size to the nearest box we stock, then give a full, clear answer: unit price, total and delivery.','ඔවුන්ගේ ප්‍රමාණයට අප සතු ආසන්නම පෙට්ටිය ගළපා, සම්පූර්ණ පැහැදිලි පිළිතුරක් දෙන්න: ඒකක මිල, මුළු මුදල සහ බෙදාහැරීම.','அவர்களின் அளவுக்கு எங்களிடம் உள்ள மிக நெருக்கமான பெட்டியைப் பொருத்தி, முழுமையான தெளிவான பதில் தாருங்கள்: அலகு விலை, மொத்தம், விநியோகம்.']}]},
{id:'s9',ic:'📏',t:['A size we don’t stock','අප සතු නැති ප්‍රමාණයක්','எங்களிடம் இல்லாத அளவு'],ch:['Phone call','දුරකථන ඇමතුම','தொலைபேசி அழைப்பு'],steps:[
 {c:['Do you have a 20 × 20 × 20 inch box?','අඟල් 20 × 20 × 20 පෙට්ටියක් තියෙනවද?','20 × 20 × 20 அங்குலப் பெட்டி இருக்கிறதா?'],
  o:[['Yes, we have everything.','ඔව්, අපි ළඟ හැම දේම තියෙනවා.','ஆம், எங்களிடம் எல்லாம் உள்ளது.'],
     ['That size is not on our standard list. Let me check the nearest sizes we have, and ask my manager if we can get it made for you. How many do you need?','එම ප්‍රමාණය අපේ සම්මත ලැයිස්තුවේ නැහැ. අප සතු ආසන්නම ප්‍රමාණ බලා, ඔබට එය සාදා ගත හැකිදැයි කළමනාකරුගෙන් අසන්නම්. ඔබට කීයක් අවශ්‍යද?','அந்த அளவு எங்கள் வழக்கமான பட்டியலில் இல்லை. எங்களிடம் உள்ள நெருக்கமான அளவுகளைப் பார்த்து, உங்களுக்காகச் செய்து தர முடியுமா என்று மேலாளரிடம் கேட்கிறேன். உங்களுக்கு எத்தனை தேவை?'],
     ['No.','නැහැ.','இல்லை.']],a:1,
  why:['Never say yes if you are not sure, and never just say no. Offer the nearest size and check whether it can be arranged.','විශ්වාස නැත්නම් කිසිදා ඔව් කියන්න එපා, නිකම්ම නැහැ කියන්නත් එපා. ආසන්නම ප්‍රමාණය යෝජනා කර, එය සූදානම් කළ හැකිදැයි පරීක්ෂා කරන්න.','உறுதியில்லாவிட்டால் ஒருபோதும் ஆம் சொல்லாதீர்கள், வெறுமனே இல்லை என்றும் சொல்லாதீர்கள். நெருக்கமான அளவைப் பரிந்துரைத்து, ஏற்பாடு செய்ய முடியுமா என்று சரிபாருங்கள்.']},
 {c:['I need 30 of them by Saturday.','මට ඒවා 30ක් සෙනසුරාදාට කලින් ඕන.','சனிக்கிழமைக்குள் 30 வேண்டும்.'],
  o:[['Done, Saturday for sure.','හරි, සෙනසුරාදා අනිවාර්යයෙන්ම.','சரி, சனிக்கிழமை நிச்சயம்.'],
     ['I will confirm whether we can do it and the date with my manager today, then call you back. I don’t want to promise until it is confirmed.','අපට එය කළ හැකිද සහ දිනය අදම මගේ කළමනාකරු සමඟ තහවුරු කර ඔබට කතා කරන්නම්. තහවුරු වන තුරු පොරොන්දු වෙන්න මම කැමති නැහැ.','எங்களால் செய்ய முடியுமா, எந்தத் தேதி என்பதை இன்றே மேலாளரிடம் உறுதிப்படுத்தி அழைக்கிறேன். உறுதியாகும் வரை வாக்களிக்க விரும்பவில்லை.'],
     ['That is impossible.','ඒක කරන්න බැහැ.','அது சாத்தியமில்லை.']],a:1,
  why:['Special sizes take time. Check first, then call back with a confirmed answer.','විශේෂ ප්‍රමාණ වලට කාලය ගතවේ. මුලින් පරීක්ෂා කර, තහවුරු කළ පිළිතුරක් සමඟ නැවත කතා කරන්න.','சிறப்பு அளவுகளுக்கு நேரம் எடுக்கும். முதலில் சரிபார்த்து, உறுதியான பதிலுடன் திரும்ப அழையுங்கள்.']}]},
{id:'s10',ic:'🧾',t:['Company asking for an invoice','ඉන්වොයිසියක් ඉල්ලන සමාගම','விலைப்பட்டியல் கேட்கும் நிறுவனம்'],ch:['Email or WhatsApp','Email හෝ WhatsApp','Email அல்லது WhatsApp'],steps:[
 {c:['For our accounts we need a proper invoice with our company name.','අපේ ගිණුම් වලට අපේ සමාගමේ නම සහිත නිසි ඉන්වොයිසියක් ඕන.','எங்கள் கணக்குகளுக்கு நிறுவனப் பெயருடன் சரியான விலைப்பட்டியல் வேண்டும்.'],
  o:[['We don’t give invoices.','අපි ඉන්වොයිසි දෙන්නේ නැහැ.','நாங்கள் விலைப்பட்டியல் தருவதில்லை.'],
     ['Just use this WhatsApp message as your receipt.','මේ WhatsApp පණිවිඩය receipt එක ලෙස පාවිච්චි කරන්න.','இந்த WhatsApp செய்தியை ரசீதாகப் பயன்படுத்துங்கள்.'],
     ['Of course. Please send me your company name, address and contact person, and I will arrange the invoice with our team.','ඇත්තෙන්ම. කරුණාකර ඔබේ සමාගමේ නම, ලිපිනය සහ සම්බන්ධ කරගත යුතු පුද්ගලයා එවන්න; අපේ කණ්ඩායම සමඟ ඉන්වොයිසිය සකස් කරන්නම්.','நிச்சயமாக. உங்கள் நிறுவனப் பெயர், முகவரி, தொடர்பு நபர் ஆகியவற்றை அனுப்புங்கள்; எங்கள் குழுவுடன் விலைப்பட்டியலை ஏற்பாடு செய்கிறேன்.']],a:2,
  why:['Business customers need correct paperwork. Collect the exact details so the invoice is right the first time.','ව්‍යාපාරික පාරිභෝගිකයන්ට නිවැරදි ලියකියවිලි අවශ්‍යයි. පළමු වතාවේම ඉන්වොයිසිය නිවැරදි වන ලෙස නිශ්චිත විස්තර එකතු කරන්න.','வணிக வாடிக்கையாளர்களுக்குச் சரியான ஆவணங்கள் தேவை. முதல் முறையிலேயே விலைப்பட்டியல் சரியாக இருக்க, சரியான விவரங்களைச் சேகரியுங்கள்.']},
 {c:['Can we pay after we receive the goods and the invoice?','භාණ්ඩ සහ ඉන්වොයිසිය ලැබුණාට පස්සේ ගෙවන්න පුළුවන්ද?','பொருட்களும் விலைப்பட்டியலும் கிடைத்த பிறகு பணம் செலுத்தலாமா?'],
  o:[['Payment is by bank transfer before dispatch. If you are a large company that orders regularly, I can ask my manager about credit for you.','ගෙවීම යැවීමට පෙර බැංකු මාරුවකින්. ඔබ නිතිපතා ඇණවුම් කරන විශාල සමාගමක් නම්, ඔබට ණය ගැන මගේ කළමනාකරුගෙන් අසන්න පුළුවන්.','அனுப்புவதற்கு முன் வங்கிப் பரிமாற்றம் மூலம் பணம் செலுத்த வேண்டும். நீங்கள் தொடர்ந்து ஆர்டர் செய்யும் பெரிய நிறுவனமாக இருந்தால், கடன் பற்றி மேலாளரிடம் கேட்கலாம்.'],
     ['Yes, pay whenever you like.','ඔව්, කැමති වෙලාවක ගෙවන්න.','ஆம், விரும்பும் நேரத்தில் செலுத்துங்கள்.'],
     ['No, and we don’t give credit to anyone.','නැහැ, අපි කාටවත් ණය දෙන්නේ නැහැ.','இல்லை, யாருக்கும் கடன் தருவதில்லை.']],a:0,
  why:['Same rule every time: bank transfer; credit only for big companies, and only with manager approval.','සෑම විටම එකම නීතිය: බැංකු මාරුව; ණය විශාල සමාගම් වලට පමණයි, කළමනාකරුගේ අනුමැතිය සමඟ පමණයි.','எப்போதும் ஒரே விதி: வங்கிப் பரிமாற்றம்; கடன் பெரிய நிறுவனங்களுக்கு மட்டும், மேலாளர் அனுமதியுடன் மட்டும்.']}]},
{id:'s11',ic:'⏰',t:['Urgent order for today','අද සඳහා හදිසි ඇණවුමක්','இன்றைக்கான அவசர ஆர்டர்'],ch:['Phone call','දුරකථන ඇමතුම','தொலைபேசி அழைப்பு'],steps:[
 {c:['I need 200 courier bags today! I am in Maharagama.','මට අදම කුරියර් බෑග් 200ක් ඕන! මම ඉන්නේ මහරගම.','இன்றே 200 கூரியர் பைகள் வேண்டும்! நான் மஹரகமவில் இருக்கிறேன்.'],
  o:[['Sure, they will be with you in one hour.','හරි, පැයකින් ඔබට ලැබෙයි.','சரி, ஒரு மணி நேரத்தில் கிடைக்கும்.'],
     ['We can help! The fastest way is to collect them from our showroom in Mulleriyawa today, we are open until 6 pm. Or I can check how soon a courier could reach you. Which suits you?','අපට උදව් කළ හැක! වේගවත්ම ක්‍රමය අද මුල්ලේරියාවේ අපේ showroom එකෙන් ලබා ගැනීමයි; අපි ප.ව. 6 දක්වා විවෘතයි. නැත්නම් කුරියර් එකකට කොච්චර ඉක්මනින් ඔබට ළඟා විය හැකිදැයි බලන්නම්. ඔබට ගැළපෙන්නේ කුමක්ද?','உதவ முடியும்! வேகமான வழி இன்றே முல்லேரியாவில் உள்ள எங்கள் showroom-இல் பெற்றுக்கொள்வது; மாலை 6 வரை திறந்திருக்கும். அல்லது கூரியர் எவ்வளவு விரைவில் வரும் என்று பார்க்கிறேன். எது உங்களுக்குப் பொருத்தம்?'],
     ['Not possible today.','අද කරන්න බැහැ.','இன்று முடியாது.']],a:1,
  why:['Find a real way to help, but only promise what is true. Collecting from the showroom is the fastest option.','උදව් කිරීමට සැබෑ ක්‍රමයක් සොයන්න, නමුත් සත්‍ය දේ පමණක් පොරොන්දු වන්න. showroom එකෙන් ලබා ගැනීම වේගවත්ම ක්‍රමයයි.','உதவ உண்மையான வழியைக் கண்டுபிடியுங்கள், ஆனால் உண்மையானதை மட்டுமே வாக்களியுங்கள். showroom-இல் பெற்றுக்கொள்வதே வேகமான வழி.']},
 {c:['I will come and collect. What should I do?','මම ඇවිත් ගන්නම්. මම මොකද කරන්න ඕන?','நான் வந்து பெற்றுக்கொள்கிறேன். நான் என்ன செய்ய வேண்டும்?'],
  o:[['Just come and find them on the shelves.','ඇවිත් රාක්ක වල තියෙන ඒවා හොයාගන්න.','வந்து அலமாரிகளில் தேடிக்கொள்ளுங்கள்.'],
     ['Tell me the size you need and I will keep 200 ready at the counter with your name. We are at No. 260, Avissawella Road, Mulleriyawa New Town, and we close at 6 pm.','ඔබට අවශ්‍ය ප්‍රමාණය කියන්න; ඔබේ නමින් 200ක් counter එකේ සූදානම් කර තබන්නම්. අපි ඉන්නේ අංක 260, අවිස්සාවේල්ල පාර, මුල්ලේරියාව නව නගරයේ; ප.ව. 6ට වසනවා.','உங்களுக்குத் தேவையான அளவைச் சொல்லுங்கள்; உங்கள் பெயரில் 200 பைகளை counter-இல் தயாராக வைக்கிறேன். நாங்கள் இல. 260, அவிசாவளை வீதி, முல்லேரியாவ புதிய நகரத்தில் இருக்கிறோம்; மாலை 6 மணிக்கு மூடுவோம்.'],
     ['Come tomorrow instead.','ඒ වෙනුවට හෙට එන්න.','அதற்குப் பதிலாக நாளை வாருங்கள்.']],a:1,
  why:['Make it easy: confirm the size, keep the order ready, and give the address and closing time.','පහසු කරන්න: ප්‍රමාණය තහවුරු කර, ඇණවුම සූදානම් කර තබා, ලිපිනය සහ වසන වේලාව කියන්න.','எளிதாக்குங்கள்: அளவை உறுதிப்படுத்தி, ஆர்டரைத் தயாராக வைத்து, முகவரியையும் மூடும் நேரத்தையும் சொல்லுங்கள்.']}]},
{id:'s12',ic:'🔁',t:['“Same as last time”','“කලින් වතාවේ වගේම”','“கடந்த முறை போலவே”'],ch:['WhatsApp','WhatsApp','WhatsApp'],steps:[
 {c:['Hi, send me the same bags as last time.','ආයුබෝවන්, කලින් වතාවේ වගේම බෑග් එවන්න.','வணக்கம், கடந்த முறை போலவே பைகளை அனுப்புங்கள்.'],
  o:[['Sure, same as last time!','හරි, කලින් වතාවේ වගේම!','சரி, கடந்த முறை போலவே!'],
     ['Sorry, I don’t know you.','සමාවෙන්න, මම ඔබව දන්නේ නැහැ.','மன்னிக்கவும், உங்களைத் தெரியாது.'],
     ['Welcome back, and thank you! So I get it exactly right, could you tell me the product and size from last time, or send a photo of the bag or your last invoice?','නැවත සාදරයෙන් පිළිගනිමු, ස්තූතියි! හරියටම නිවැරදිව කරන්න, කලින් වතාවේ නිෂ්පාදනය සහ ප්‍රමාණය කියන්න, නැත්නම් බෑගයේ හෝ අවසන් ඉන්වොයිසියේ ඡායාරූපයක් එවන්න පුළුවන්ද?','மீண்டும் வரவேற்கிறோம், நன்றி! சரியாகச் செய்ய, கடந்த முறை வாங்கிய தயாரிப்பையும் அளவையும் சொல்லுங்கள், அல்லது பையின் அல்லது கடைசி விலைப்பட்டியலின் புகைப்படத்தை அனுப்ப முடியுமா?']],a:2,
  why:['Thank returning customers warmly, but never guess. A wrong repeat order wastes their money and our time.','නැවත එන පාරිභෝගිකයන්ට උණුසුම්ව ස්තූති කරන්න, නමුත් කිසිදා අනුමාන කරන්න එපා. වැරදි නැවත ඇණවුමක් ඔවුන්ගේ මුදලත් අපේ කාලයත් නාස්ති කරයි.','மீண்டும் வரும் வாடிக்கையாளர்களுக்கு அன்புடன் நன்றி சொல்லுங்கள், ஆனால் ஒருபோதும் ஊகிக்காதீர்கள். தவறான மறு ஆர்டர் அவர்களின் பணத்தையும் எங்கள் நேரத்தையும் வீணாக்கும்.']},
 {c:['It was normal 9 × 13 inch textile bags, 10 packs.','ඒ සාමාන්‍ය අඟල් 9 × 13 textile බෑග්, පැකට් 10ක්.','அது சாதாரண 9 × 13 அங்குல textile பைகள், 10 பொதிகள்.'],
  o:[['10 bags = Rs 2,900.','බෑග් 10ක් = Rs 2,900.','10 பைகள் = Rs 2,900.'],
     ['Let me confirm: normal 9 × 13 inch textile bags, 10 packs of 100, at Rs 290 per pack = Rs 2,900, plus delivery. Shall I send the bank details?','තහවුරු කරන්නම්: සාමාන්‍ය අඟල් 9 × 13 textile බෑග්, 100 පැකට් 10ක්, පැකට් එකක් Rs 290 = Rs 2,900, බෙදාහැරීම අමතරව. බැංකු විස්තර එවන්නද?','உறுதிப்படுத்துகிறேன்: சாதாரண 9 × 13 அங்குல textile பைகள், 100 கொண்ட 10 பொதிகள், ஒரு பொதி Rs 290 = Rs 2,900, விநியோகம் தனி. வங்கி விவரங்களை அனுப்பட்டுமா?'],
     ['Rs 290 total.','මුළු මුදල Rs 290.','மொத்தம் Rs 290.']],a:1,
  why:['Textile bags are sold in packs of 100. 10 packs = 1,000 bags. Repeat everything back before asking for payment.','Textile බෑග් විකුණන්නේ 100 පැකට් වශයෙන්. පැකට් 10 = බෑග් 1,000. ගෙවීම ඉල්ලීමට පෙර සියල්ල නැවත කියන්න.','Textile பைகள் 100 கொண்ட பொதிகளாக விற்கப்படுகின்றன. 10 பொதிகள் = 1,000 பைகள். பணம் கேட்பதற்கு முன் எல்லாவற்றையும் மீண்டும் சொல்லுங்கள்.']}]}
];

/* ---------- Which product? (product = [family index, product index] in FAMS) ---------- */
const MATCH=[
 {n:['I sell clothes online and post them to customers.','මම online ඇඳුම් විකුණලා පාරිභෝගිකයන්ට තැපැල් කරනවා.','நான் online-இல் ஆடைகள் விற்று வாடிக்கையாளர்களுக்கு அனுப்புகிறேன்.'],a:[1,0],d:[[4,1],[6,0]]},
 {n:['I send glass bottles by courier and they keep breaking.','මම කුරියර් මගින් වීදුරු බෝතල් යවනවා, ඒවා කැඩෙනවා.','நான் கூரியரில் கண்ணாடி போத்தல்கள் அனுப்புகிறேன், அவை உடைகின்றன.'],a:[4,0],d:[[3,0],[3,2]]},
 {n:['I make chilli powder and need an airtight, food-safe pack.','මම මිරිස් කුඩු හදනවා, වාතය නොයන, ආහාරයට ආරක්ෂිත ඇසුරුමක් ඕන.','நான் மிளகாய்த் தூள் தயாரிக்கிறேன், காற்றுப் புகாத, உணவுக்குப் பாதுகாப்பான பொதி வேண்டும்.'],a:[2,2],d:[[1,0],[3,1]]},
 {n:['Our warehouse needs to hold a stack of boxes tightly together on a pallet.','අපේ ගබඩාවට pallet එකක් මත පෙට්ටි ගොඩක් තදින් එකට තියාගන්න ඕන.','எங்கள் களஞ்சியத்தில் pallet மீது பெட்டிகளை இறுக்கமாக ஒன்றாக வைக்க வேண்டும்.'],a:[4,1],d:[[4,2],[2,1]]},
 {n:['My brand is plastic-free. I need cushioning inside my boxes.','මගේ brand එක ප්ලාස්ටික් රහිතයි. පෙට්ටි ඇතුළට ආරක්ෂිත ඇසුරුමක් ඕන.','என் brand பிளாஸ்டிக் இல்லாதது. பெட்டிகளுக்குள் மெத்தை வேண்டும்.'],a:[4,2],d:[[4,0],[4,1]]},
 {n:['I run a boutique and want premium shopping bags for my customers.','මට boutique එකක් තියෙනවා, පාරිභෝගිකයන්ට premium shopping බෑග් ඕන.','நான் boutique நடத்துகிறேன், வாடிக்கையாளர்களுக்கு premium shopping பைகள் வேண்டும்.'],a:[3,1],d:[[1,0],[5,2]]},
 {n:['I want my products to look special when customers open the box, with no tape.','පාරිභෝගිකයන් පෙට්ටිය විවෘත කරද්දී මගේ නිෂ්පාදන විශේෂ ලෙස පෙනෙන්න ඕන, ටේප් නැතුව.','வாடிக்கையாளர்கள் பெட்டியைத் திறக்கும்போது என் தயாரிப்புகள் சிறப்பாகத் தெரிய வேண்டும், டேப் இல்லாமல்.'],a:[0,1],d:[[0,0],[1,0]]},
 {n:['I sell small cosmetics on Daraz and need a light pack that still protects them.','මම Daraz එකේ කුඩා රූපලාවණ්‍ය භාණ්ඩ විකුණනවා, සැහැල්ලු නමුත් ආරක්ෂා කරන ඇසුරුමක් ඕන.','நான் Daraz-இல் சிறிய அழகுசாதனப் பொருட்கள் விற்கிறேன், இலகுவான ஆனால் பாதுகாக்கும் பொதி வேண்டும்.'],a:[1,1],d:[[3,0],[3,1]]},
 {n:['I run a gift shop and need nice bags for wrapped gifts.','මට තෑගි සාප්පුවක් තියෙනවා, ඔතපු තෑගි වලට ලස්සන බෑග් ඕන.','நான் பரிசுக் கடை நடத்துகிறேன், சுற்றிய பரிசுகளுக்கு அழகான பைகள் வேண்டும்.'],a:[3,2],d:[[4,1],[1,0]]},
 {n:['I want each garment kept clean and neat inside the parcel, and the bag can be reused.','පාර්සලය ඇතුළේ එක් එක් ඇඳුම පිරිසිදුව සහ පිළිවෙලට තියෙන්න ඕන, බෑගය නැවත පාවිච්චි කරන්නත් පුළුවන් වෙන්න ඕන.','பார்சலுக்குள் ஒவ்வொரு ஆடையும் சுத்தமாகவும் நேர்த்தியாகவும் இருக்க வேண்டும், பையை மீண்டும் பயன்படுத்தவும் வேண்டும்.'],a:[2,0],d:[[5,1],[6,0]]},
 {n:['Our office needs paper for the printer.','අපේ කාර්යාලයට printer එකට කඩදාසි ඕන.','எங்கள் அலுவலகத்துக்கு printer-க்குக் காகிதம் வேண்டும்.'],a:[6,0],d:[[5,2],[2,1]]},
 {n:['I bought boxes. What do I seal them with?','මම පෙට්ටි ගත්තා. ඒවා වසන්නේ මොකෙන්ද?','நான் பெட்டிகள் வாங்கினேன். அவற்றை எதால் மூடுவது?'],a:[5,0],d:[[5,1],[4,2]]},
 {n:['We send heavy cartons by lorry and need to bind them tightly.','අපි බර කාටන් ලොරියෙන් යවනවා, ඒවා තදින් බඳින්න ඕන.','நாங்கள் கனமான பெட்டிகளை லொறியில் அனுப்புகிறோம், அவற்றை இறுக்கமாகக் கட்ட வேண்டும்.'],a:[5,1],d:[[5,0],[3,2]]},
 {n:['My shop needs polythene to pack loose items, in different widths.','මගේ කඩේට ලිහිල් භාණ්ඩ ඇසුරුම් කරන්න විවිධ පළල් වල පොලිතීන් ඕන.','என் கடைக்கு உதிரிப் பொருட்களைப் பொதி செய்ய வெவ்வேறு அகலங்களில் பொலித்தீன் வேண்டும்.'],a:[5,2],d:[[4,0],[0,1]]},
 {n:['A clothing store wants low-cost carry bags with handles for every sale.','ඇඳුම් සාප්පුවකට හැම විකිණීමකටම අත්පටි සහිත අඩු මිල carry bag ඕන.','ஆடைக் கடைக்கு ஒவ்வொரு விற்பனைக்கும் கைப்பிடியுடன் குறைந்த விலை carry bag வேண்டும்.'],a:[3,0],d:[[1,1],[4,1]]},
 {n:['A bookbinder needs glue and strong rope.','පොත් බඳින්නෙකුට මැලියම් සහ ශක්තිමත් කඹ ඕන.','புத்தகக் கட்டுநருக்குப் பசையும் உறுதியான கயிறும் வேண்டும்.'],a:[6,1],d:[[5,0],[2,1]]},
 {n:['I need clear bags I can close by peeling and sticking, no machine.','ගලවා ඇලවීමෙන් වසන්න පුළුවන් විනිවිද බෑග් ඕන, යන්ත්‍රයක් නැතුව.','உரித்து ஒட்டி மூடக்கூடிய தெளிவான பைகள் வேண்டும், இயந்திரம் இல்லாமல்.'],a:[2,1],d:[[2,2],[5,0]]},
 {n:['I ship heavy items and need a strong box I can tape closed.','මම බර භාණ්ඩ යවනවා, ටේප් කරලා වසන්න පුළුවන් ශක්තිමත් පෙට්ටියක් ඕන.','நான் கனமான பொருட்களை அனுப்புகிறேன், டேப்பால் மூடக்கூடிய உறுதியான பெட்டி வேண்டும்.'],a:[0,0],d:[[0,1],[1,1]]},
 {n:['I bake cookies and want food-safe bags that customers can open and close again.','මම cookies හදනවා, පාරිභෝගිකයන්ට ආයෙත් විවෘත කර වසන්න පුළුවන් ආහාරයට ආරක්ෂිත බෑග් ඕන.','நான் cookies செய்கிறேன், வாடிக்கையாளர்கள் மீண்டும் திறந்து மூடக்கூடிய உணவுக்குப் பாதுகாப்பான பைகள் வேண்டும்.'],a:[2,2],d:[[1,0],[4,0]]},
 {n:['I post small jewellery items and want protection without using a box.','මම කුඩා ස්වර්ණාභරණ තැපැල් කරනවා, පෙට්ටියක් නැතුව ආරක්ෂාවක් ඕන.','நான் சிறிய நகைகளை அனுப்புகிறேன், பெட்டி இல்லாமல் பாதுகாப்பு வேண்டும்.'],a:[1,1],d:[[0,0],[3,0]]},
 {n:['My shoe shop sends shoes by courier and they must not get squashed.','මගේ සපත්තු සාප්පුව කුරියර් මගින් සපත්තු යවනවා, ඒවා පොඩි වෙන්න බැහැ.','என் காலணிக் கடை கூரியரில் காலணிகளை அனுப்புகிறது, அவை நசுங்கக்கூடாது.'],a:[0,0],d:[[2,1],[3,2]]},
 {n:['We export machine parts and need to wrap them against shocks.','අපි යන්ත්‍ර කොටස් අපනයනය කරනවා, ගැස්සීම් වලින් ආරක්ෂා කරන්න ඔතන්න ඕන.','நாங்கள் இயந்திர பாகங்களை ஏற்றுமதி செய்கிறோம், அதிர்ச்சியிலிருந்து பாதுகாக்கச் சுற்ற வேண்டும்.'],a:[4,0],d:[[3,1],[5,0]]},
 {n:['We are moving furniture and want to wrap it so it does not get scratched.','අපි ගෘහ භාණ්ඩ ගෙන යනවා, සීරීම් නොවෙන්න ඒවා ඔතන්න ඕන.','நாங்கள் தளபாடங்களை இடம் மாற்றுகிறோம், கீறல் விழாதபடி சுற்ற வேண்டும்.'],a:[4,1],d:[[1,0],[2,0]]},
 {n:['A florist wants a nice bag with long handles for small gifts.','මල් වෙළෙන්දෙකුට කුඩා තෑගි වලට දිගු අත්පටි සහිත ලස්සන බෑගයක් ඕන.','பூக்கடைக்காரருக்குச் சிறிய பரிசுகளுக்கு நீண்ட கைப்பிடியுடன் அழகான பை வேண்டும்.'],a:[3,2],d:[[5,2],[0,0]]},
 {n:['I need narrow tape for small parcels and office use.','කුඩා පාර්සල් සහ කාර්යාල භාවිතයට පටු ටේප් ඕන.','சிறிய பார்சல்களுக்கும் அலுவலகப் பயன்பாட்டுக்கும் குறுகிய டேப் வேண்டும்.'],a:[5,0],d:[[5,1],[5,2]]},
 {n:['A school needs heavy-duty sacks and cotton rope.','පාසලකට heavy-duty ගෝනි සහ කපු කඹ ඕන.','பாடசாலைக்கு heavy-duty சாக்குகளும் பருத்திக் கயிறும் வேண்டும்.'],a:[6,1],d:[[2,1],[1,0]]},
 {n:['A clothing brand wants a premium bag with rope handles for its store.','ඇඳුම් brand එකකට ඔවුන්ගේ store එකට කඹ අත්පටි සහිත premium බෑගයක් ඕන.','ஆடை brand ஒன்றுக்கு அதன் கடைக்குக் கயிற்றுக் கைப்பிடியுடன் premium பை வேண்டும்.'],a:[3,1],d:[[3,0],[1,0]]},
 {n:['I want a clear bag for each shirt that closes with a sticky strip, no zip.','එක් එක් shirt එකට zip නැති, ඇලෙන පටියකින් වැසෙන විනිවිද බෑගයක් ඕන.','ஒவ்வொரு shirt-க்கும் zip இல்லாமல் ஒட்டும் பட்டையால் மூடும் தெளிவான பை வேண்டும்.'],a:[2,1],d:[[2,0],[4,1]]},
 {n:['Our subscription-box company wants a box that looks great when it is opened.','අපේ subscription-box සමාගමට විවෘත කරන විට ලස්සනට පෙනෙන පෙට්ටියක් ඕන.','எங்கள் subscription-box நிறுவனத்துக்குத் திறக்கும்போது அழகாகத் தெரியும் பெட்டி வேண்டும்.'],a:[0,1],d:[[0,0],[3,2]]},
 {n:['A grocery shop needs low-cost carry bags with handles for every customer.','සිල්ලර කඩයකට හැම පාරිභෝගිකයෙකුටම අත්පටි සහිත අඩු මිල carry bag ඕන.','மளிகைக் கடைக்கு ஒவ்வொரு வாடிக்கையாளருக்கும் கைப்பிடியுடன் குறைந்த விலை carry bag வேண்டும்.'],a:[3,0],d:[[3,1],[2,2]]},
 {n:['A furniture factory ties large bundles of wooden panels for transport.','ගෘහ භාණ්ඩ කර්මාන්තශාලාවක් ප්‍රවාහනය සඳහා ලී පුවරු මිටි තදින් බඳිනවා.','தளபாடத் தொழிற்சாலை போக்குவரத்துக்காக மரப் பலகைக் கட்டுகளைக் கட்டுகிறது.'],a:[5,1],d:[[5,0],[4,0]]},
 {n:['A pottery maker wants plastic-free cushioning for mugs and bowls.','මැටි භාණ්ඩ නිෂ්පාදකයෙකුට කෝප්ප සහ බඳුන් සඳහා ප්ලාස්ටික් රහිත ආරක්ෂාවක් ඕන.','மட்பாண்டத் தயாரிப்பாளருக்குக் கோப்பைகளுக்கும் கிண்ணங்களுக்கும் பிளாஸ்டிக் இல்லாத மெத்தை வேண்டும்.'],a:[4,2],d:[[4,0],[1,1]]},
 {n:['A hardware shop packs loose nails and screws in polythene bought by weight.','හාඩ්වෙයාර් කඩයක් ලිහිල් ඇණ සහ ඉස්කුරුප්පු බරට ගත් පොලිතීන් වල ඇසුරුම් කරනවා.','வன்பொருள் கடை உதிரி ஆணிகளையும் திருகுகளையும் எடைக்கு வாங்கிய பொலித்தீனில் பொதி செய்கிறது.'],a:[5,2],d:[[2,1],[1,0]]}
];

/* ---------- state ---------- */
const PR={sim:null,step:0,picked:null,first:0,tries:{},pq:null,pans:null,streak:0,mq:null,mi:0,mans:null,msc:0};
const prS=()=>{const S=gS();return S.pr||(S.pr={sim:{},top:0,mtop:0})};
const prOpen=()=>QC||doneCount()>=TOT;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const prodAt=([f,p])=>window.FAMS[f].prods[p];
const backBtn=to=>`<button class="crumb" style="color:var(--green)" data-go="${to}">← ${L(to==='home'?U.back:PRU.back)}</button>`;

/* price drill question generator */
function prItems(){const out=[];for(const f of window.FAMS)for(const p of f.prods){if(p.noprice)continue;const np=p.tier?2:1;
 p.rows.forEach(r=>{const pr=r[r.length-np];if(typeof pr!=='number')return;const lab=r.slice(0,r.length-np).filter(x=>x&&x!=='—').join(' · ');out.push({p,r,lab,pr})})}return out}
function newPQ(){const it=prItems();const x=it[Math.floor(Math.random()*it.length)];const p=x.p;const r=Math.random();
 if(p.tier&&r<0.35){const hi=x.r[x.r.length-2],lo=x.r[x.r.length-1];const o=shuf([hi,lo,Math.round(lo*0.5*100)/100].filter((v,i,a)=>a.indexOf(v)===i));
  return {head:`${L(p.n)} · ${x.lab}`,q:L(PRU.tierq),opts:o.map(v=>`${rs(v)} ${L(window.UNIT.pc)}`),a:o.indexOf(lo)}}
 if(r<0.55){const units=shuf(Object.keys(window.UNIT).filter(u=>u!==p.unit&&u!=='ream')).slice(0,2).concat(p.unit);const o=shuf(units);
  return {head:L(p.n),q:L(PRU.howpriced),opts:o.map(u=>L(window.UNIT[u])),a:o.indexOf(p.unit)}}
 const others=[...new Set(p.rows.map(rr=>rr[rr.length-(p.tier?2:1)]).filter(v=>typeof v==='number'&&v!==x.pr))];
 let d=shuf(others).slice(0,2);const fill=[Math.round(x.pr*1.5*100)/100,Math.round(x.pr*0.6*100)/100,Math.round(x.pr*10)];
 for(const v of fill){if(d.length>=2)break;if(v!==x.pr&&!d.includes(v))d.push(v)}
 const o=shuf([x.pr,...d]);
 return {head:`${L(p.n)} · ${x.lab}${p.tier?' (1–199)':''}`,q:L(PRU.howmuch),opts:o.map(v=>`${rs(v)} ${L(window.UNIT[p.unit])}`),a:o.indexOf(x.pr)}}

/* ---------- views ---------- */
function viewPractice(h){
 if(!prOpen())return `<div class="wrap band">${backBtn('home')}<h1>${L(PRU.title)}</h1><p class="sub">🔒 ${L(PRU.locked)}</p></div>`;
 const part=h.split('-')[1]||'';
 if(part==='sim')return viewSim();if(part==='price')return viewPrice();if(part==='match')return viewMatch();
 const st=prS();const done=Object.keys(st.sim).length;
 const tile=(go,ic,t,d,extra)=>`<button class="pzt" data-go="${go}"><span class="pzi">${ic}</span><h3>${L(t)}</h3><p>${L(d)}</p><span class="pzx">${extra}</span></button>`;
 return `<div class="wrap band">${backBtn('home')}<h1>${L(PRU.title)}</h1><p class="sub">${L(PRU.sub)}</p>
 <div class="pzg">${tile('practice-sim','💬',PRU.sim,PRU.simd,`${done} / ${SIMS.length} ✓`)}${tile('practice-price','💰',PRU.price,PRU.priced,L(PRU.top(st.top||0)))}${tile('practice-match','🎯',PRU.match,PRU.matchd,st.mtop?L(PRU.bestsc(st.mtop,MATCH.length)):'')}</div>
 <p class="note">${L(PRU.tip)}</p></div>`}

function viewSim(){const st=prS();
 if(!PR.sim){return `<div class="wrap band">${backBtn('practice')}<h1>${L(PRU.sim)}</h1><p class="sub">${L(PRU.pick)}</p><div class="pzg">${SIMS.map(s=>`<button class="pzt" data-prsim="${s.id}"><span class="pzi">${s.ic}</span><h3>${L(s.t)}</h3><p>${L(s.ch)} · ${s.steps.length} ${L(['steps','පියවර','படிகள்'])}</p><span class="pzx">${st.sim[s.id]!=null?L(PRU.bestsc(st.sim[s.id],s.steps.length)):''}</span></button>`).join('')}</div></div>`}
 const s=SIMS.find(x=>x.id===PR.sim);let chat='';
 for(let i=0;i<PR.step;i++){const k=s.steps[i];chat+=`<div class="bub c"><b>${L(PRU.cust)}</b>${esc(L(k.c))}</div><div class="bub y"><b>${L(PRU.you)}</b>${esc(L(k.o[k.a]))}</div>`}
 let body='';
 if(PR.step<s.steps.length){const k=s.steps[PR.step];chat+=`<div class="bub c"><b>${L(PRU.cust)}</b>${esc(L(k.c))}</div>`;
  const ans=PR.picked!=null&&PR.picked===k.a;
  body=`<div class="quiz"><div class="q"><p class="qt">${L(['Your reply:','ඔබේ පිළිතුර:','உங்கள் பதில்:'])}</p><div class="o">${k.o.map((o,j)=>`<button data-prr="${j}" class="${PR.picked==null?'':(j===k.a&&ans?'right':(j===PR.picked?'wrong':''))}" ${ans?'disabled':''}>${esc(L(o))}</button>`).join('')}</div></div></div>
  ${PR.picked!=null?`<div class="card ${ans?'dk':'warm'}" style="margin-top:12px"><h3>${L(ans?PRU.best:PRU.notbest)}</h3><p>${esc(L(k.why))}</p></div>${ans?`<div class="navrow"><button class="go" id="prnext">${L(PRU.cont)} →</button></div>`:`<p class="note">${L(['Try another reply.','වෙනත් පිළිතුරක් උත්සාහ කරන්න.','வேறு பதிலை முயற்சி செய்யுங்கள்.'])}</p>`}`:''}`}
 else{const sc=PR.first;body=`<div class="card dk" style="margin-top:12px"><h3>${L(PRU.simdone(sc,s.steps.length))}</h3></div><div class="navrow"><button class="go" data-prsim="${s.id}">${L(PRU.again)}</button><button class="go ghost" id="prsims">${L(PRU.other)} →</button></div>`}
 return `<div class="wrap band"><button class="crumb" style="color:var(--green)" id="prsims">← ${L(PRU.sim)}</button><h1>${s.ic} ${L(s.t)}</h1><p class="sub">${L(s.ch)}</p><div class="chat">${chat}</div>${body}</div>`}

function viewPrice(){const st=prS();if(!PR.pq)PR.pq=newPQ();const q=PR.pq;const done=PR.pans!=null;const ok=done&&PR.pans===q.a;
 return `<div class="wrap band">${backBtn('practice')}<h1>${L(PRU.price)}</h1><div class="pzs"><span class="pill">🔥 ${L(PRU.streak(PR.streak))}</span><span class="pill">🏆 ${L(PRU.top(st.top||0))}</span></div>
 <div class="quiz"><div class="q"><p class="qt"><b>${esc(q.head)}</b><br>${q.q}</p><div class="o">${q.opts.map((o,j)=>`<button data-prp="${j}" class="${!done?'':(j===q.a?'right':(j===PR.pans?'wrong':''))}" ${done?'disabled':''}>${esc(o)}</button>`).join('')}</div></div></div>
 ${done?`<div class="card ${ok?'dk':'warm'}" style="margin-top:12px"><h3>${L(ok?PRU.right:PRU.wrong)}</h3></div><div class="navrow"><button class="go" id="prpnext">${L(PRU.next)} →</button></div>`:''}</div>`}

function viewMatch(){const st=prS();if(!PR.mq){PR.mq=shuf(MATCH).slice(0,10);PR.mi=0;PR.msc=0;PR.mans=null}
 const n=PR.mq.length;
 if(PR.mi>=n)return `<div class="wrap band">${backBtn('practice')}<h1>${L(PRU.match)}</h1><div class="card dk"><p class="big">${L(PRU.msc(PR.msc,n))}</p></div><div class="navrow"><button class="go" id="prmagain">${L(PRU.again)}</button></div></div>`;
 const m=PR.mq[PR.mi];if(!m.o){const o=shuf([m.a,...m.d]);m.o=o;m.ai=o.indexOf(m.a)}
 const done=PR.mans!=null;const ok=done&&PR.mans===m.ai;const rp=prodAt(m.a);
 return `<div class="wrap band">${backBtn('practice')}<h1>${L(PRU.match)}</h1><p class="sub">${L(PRU.qn(PR.mi+1,n))} · ${L(PRU.msc(PR.msc,n))}</p>
 <div class="chat"><div class="bub c"><b>${L(PRU.cust)}</b>${esc(L(m.n))}</div></div>
 <div class="quiz"><div class="q"><p class="qt">${L(PRU.matchq)}</p><div class="o">${m.o.map((x,j)=>`<button data-prm="${j}" class="${!done?'':(j===m.ai?'right':(j===PR.mans?'wrong':''))}" ${done?'disabled':''}>${esc(L(prodAt(x).n))}</button>`).join('')}</div></div></div>
 ${done?`<div class="card ${ok?'dk':'warm'}" style="margin-top:12px"><h3>${L(ok?PRU.right:PRU.wrong)}</h3><p><b>${esc(L(rp.n))}:</b> ${esc(L(rp.what))}</p></div><div class="navrow"><button class="go" id="prmnext">${L(PRU.next)} →</button></div>`:''}</div>`}

/* ---------- clicks ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.dataset.prsim){PR.sim=t.dataset.prsim;PR.step=0;PR.picked=null;PR.first=0;PR.tries={};render();return}
 if(t.id==='prsims'){PR.sim=null;render();return}
 if(t.dataset.prr!=null){const s=SIMS.find(x=>x.id===PR.sim);const k=s.steps[PR.step];const j=+t.dataset.prr;
  if(!PR.tries[PR.step]){PR.tries[PR.step]=1;if(j===k.a)PR.first++}PR.picked=j;
  if(j===k.a&&PR.step===s.steps.length-1){} render(true);return}
 if(t.id==='prnext'){const s=SIMS.find(x=>x.id===PR.sim);PR.step++;PR.picked=null;
  if(PR.step>=s.steps.length){const st=prS();st.sim[s.id]=Math.max(st.sim[s.id]||0,PR.first);save()}render(true);return}
 if(t.dataset.prp!=null){const q=PR.pq;PR.pans=+t.dataset.prp;if(PR.pans===q.a){PR.streak++;const st=prS();if(PR.streak>(st.top||0)){st.top=PR.streak;save()}}else PR.streak=0;render(true);return}
 if(t.id==='prpnext'){PR.pq=newPQ();PR.pans=null;render(true);return}
 if(t.dataset.prm!=null){const m=PR.mq[PR.mi];PR.mans=+t.dataset.prm;if(PR.mans===m.ai)PR.msc++;render(true);return}
 if(t.id==='prmnext'){PR.mi++;PR.mans=null;if(PR.mi>=PR.mq.length){const st=prS();if(PR.msc>(st.mtop||0)){st.mtop=PR.msc;save()}}render(true);return}
 if(t.id==='prmagain'){PR.mq.forEach(m=>{delete m.o});PR.mq=null;render(true);return}
});
document.head.insertAdjacentHTML('beforeend',`<style>
.pzg{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;margin:22px 0}
.pzt{text-align:left;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:22px;cursor:pointer;font:inherit;color:inherit;display:flex;flex-direction:column;gap:6px;transition:transform .15s,box-shadow .15s}
.pzt:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(0,0,0,.08)}
.pzt h3{margin:4px 0 0}.pzt p{margin:0;color:var(--soft);font-size:15px}
.pzi{font-size:34px}.pzx{margin-top:auto;padding-top:8px;font-weight:700;color:var(--green);font-size:14px}
.parcel.pz{background:linear-gradient(135deg,#133018,#2F7A16);color:#fff}.parcel.pz .b{color:#fff}.parcel.pz .n,.parcel.pz .m{color:#CFE8B8}
.chat{display:flex;flex-direction:column;gap:10px;margin:18px 0;max-width:760px}
.bub{padding:12px 16px;border-radius:16px;max-width:85%;line-height:1.5}
.bub b{display:block;font-size:12px;text-transform:uppercase;letter-spacing:.04em;opacity:.7;margin-bottom:2px}
.bub.c{background:var(--card);border:1px solid var(--line);align-self:flex-start;border-bottom-left-radius:4px}
.bub.y{background:#DCF3C8;color:#0D2112;align-self:flex-end;border-bottom-right-radius:4px}
.pzs{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}
</style>`);
return {viewPractice,prOpen,PRU};
};
