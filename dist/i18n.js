// Source-language text stays available so language switching is reversible.
const translations = {
'Canlı ağ bilgileri':'Live network information','Sorgu türü':'Query type','#7.092':'#7,092','7.092':'7,092',
'QMS Compass · Testnet Yardımcısı':'QMS Compass · Testnet Helper',
'ÇALIŞMA ALANI':'WORKSPACE','Blok keşfet':'Explore blocks','Adres bakiyesi':'Address balance','İşlem kontrolü':'Transaction check','Bağlantı rehberi':'Connection guide',
'Keşfet. Kontrol et.':'Explore. Check.','Nasıl çalıştığını öğren.':'Learn how it works.','QMS dokümantasyonu':'QMS documentation','◉ Salt okunur':'◉ Read only','↻ Yenile':'↻ Refresh',
'QMS TESTNET YARDIMCISI':'QMS TESTNET HELPER','Ağı anlamanın':'Understanding the network,','daha kolay yolu.':'made easier.',
'Blokları keşfet, bakiyeni öğren ve işlemlerini kontrol et.':'Explore blocks, check your balance and track transactions.',
'Cüzdan bağlantısı gerekmeden, doğrudan ağdan.':'Directly from the network. No wallet connection needed.',
'RPC BAĞLANTISI':'RPC CONNECTION','Kontrol ediliyor':'Checking','Herkese açık QMS endpoint’i':'Public QMS endpoint','SON BLOK':'LATEST BLOCK','Henüz güncellenmedi':'Not updated yet','KESİNLEŞEN BLOK':'FINALIZED BLOCK','RPC finalized verisi':'RPC finalized data','AĞ KİMLİĞİ':'CHAIN ID','Beklenen Chain ID: 19480':'Expected Chain ID: 19480',
'Blok':'Block','Adres':'Address','İşlem':'Transaction','Yardım':'Help',
'Bir bloğun içini keşfet.':'Look inside a block.',
'Blok numarasını gir. Zaman damgasını, işlemleri ve kesinleşme durumunu birlikte görelim.':'Enter a block number to explore its timestamp, transactions and finality status.',
'Blok numarası':'Block number','Örn. 7092 veya 0x1bb4':'E.g. 7092 or 0x1bb4','Bloğu getir':'Get block','Hızlı dene':'Quick examples','Son blok':'Latest block',
'Bakiyeni doğrudan ağdan öğren.':'Check your balance on the network.',
'Herkese açık cüzdan adresini gir. Bakiyeni ve gönderilen işlem sayısını kontrol et.':'Enter a public wallet address to check its balance and outgoing transaction count.',
'Cüzdan adresi':'Wallet address','0x ile başlayan 42 karakterli adres':'42-character address starting with 0x','Adresi kontrol et':'Check address',
'İşlemin hangi aşamada?':'Where is your transaction?',
'İşlem numarasını gir. Ağa ulaşıp ulaşmadığını ve sonucunu kontrol edelim.':'Enter a transaction hash to check whether it reached the network and see its outcome.',
'İşlem numarası (hash)':'Transaction hash','0x ile başlayan 66 karakterli işlem numarası':'66-character transaction hash starting with 0x','İşlemi kontrol et':'Check transaction',
'Takıldığın yeri birlikte bulalım.':'Let’s find where you’re stuck.',
'Belirtiyi seçerek ilk kontrol adımlarını görebilirsin.':'Choose a symptom to see the first troubleshooting steps.',
'MetaMask açılmadan swap hata veriyor':'Swap fails before MetaMask opens',
'QWAP bağlantısını kes. MetaMask’ın kilidini açıp QMS Testnet’i seç. Sayfayı yenileyip cüzdanı yeniden bağla. Birden fazla cüzdan eklentisi varsa doğru olanı seçtiğini kontrol et. Bu belirti tek başına hatanın nedenini göstermez.':'Disconnect from QWAP. Unlock MetaMask and select QMS Testnet. Refresh the page and reconnect your wallet. If several wallet extensions are installed, check that you selected the intended wallet. This symptom alone does not identify the cause.',
'Testnet sıfırlandıktan sonra işlem bekliyor':'Transaction pending after a testnet reset',
'Explorer’da önce işlem numarasını kontrol et. Eski işlemler görünmüyorsa MetaMask’ta doğru hesap ve QMS ağı seçiliyken Settings → Developer tools → Delete activity and nonce data yolunu kullan. Mobilde Settings → Advanced → Reset account. Ardından tekrar dene.':'First check the transaction hash in the explorer. If previous transactions are missing, select the correct account and QMS network in MetaMask, then use Settings → Developer tools → Delete activity and nonce data. On mobile, use Settings → Advanced → Reset account. Then try again.',
'Faucet sonrası bakiye sıfır görünüyor':'Balance still zero after using the faucet',
'Adres bakiyesini bu araçtan ve explorer’dan kontrol et. Transfer görünüyorsa cüzdanda başka ağa geçip geri dön. Transfer yoksa faucet isteği tamamlanmamış olabilir. Resmî rehbere göre 24 saatte dört istek sınırı var.':'Check the address balance here and in the explorer. If the transfer appears, switch to another network in your wallet and back. If it does not appear, the faucet request may not have completed. The official guide lists a limit of four requests in 24 hours.',
'RPC yanıt vermiyor veya kullanım sınırı var':'RPC unavailable or rate limited',
'Bir süre bekleyip tekrar dene. VPN ya da ortak internet kullananlar aynı kullanım sınırını paylaşabilir. Ağ durum sayfasını kontrol et. Bu araç RPC’ye ulaşamazsa ağın tamamen kapalı olduğunu varsaymaz.':'Wait a moment and try again. People using a VPN or shared connection may share a rate limit. Check the network status page. An RPC connection failure does not necessarily mean the entire network is down.',
'Resmî sorun giderme rehberini aç':'Open the official troubleshooting guide',
'Yalnızca herkese açık ağ verileri okunur. Özel anahtar, kurtarma kelimeleri veya işlem imzası istenmez.':'Only public network data is read. No private keys, recovery phrases or transaction signatures are requested.',
'KÜÇÜK BİR İPUCU':'A QUICK TIP','Bir sayı, iki gösterim.':'One number, two formats.',
'RPC, sayıları onaltılık biçimde döndürür. Compass hem ham değeri hem anlaşılır karşılığını gösterir.':'The RPC returns numbers in hexadecimal. Compass shows both the raw value and its readable equivalent.',
'İhtiyacın olan bağlantılar':'Useful links','▧ Blok gezgini':'▧ Block explorer','◉ Test tokenı al':'◉ Get test tokens','◷ Ağ durum sayfası':'◷ Network status','⌘ RPC rehberi':'⌘ RPC guide',
'Bağımsız topluluk demosu':'Independent community demo','Test tokenlarının parasal değeri yoktur.':'Test tokens have no monetary value.',
'Bağlı':'Connected','Farklı ağ':'Wrong network','Beklenmeyen ağ kimliği':'Unexpected chain ID','Ulaşılamadı':'Unreachable','Bağlantıyı yeniden dene':'Try connecting again','Blok bilgisi alınamadı':'Block data unavailable','Alınamadı':'Unavailable',
'Kesinleşme bilgisi yok':'Finality unavailable','Kesinleşti':'Finalized','Henüz kesinleşmedi':'Not finalized yet','TIMESTAMP · HAM RPC DEĞERİ':'TIMESTAMP · RAW RPC VALUE','Kopyala':'Copy','Kopyalandı':'Copied',
'Discord görevinde ham değeri kullanabilirsin.':'Use the raw value for the Discord challenge.','Tarih (UTC)':'Date (UTC)','Unix saniye':'Unix seconds','İşlem sayısı':'Transactions','Gas kullanımı':'Gas used','Blok hash':'Block hash',
'Adres özeti':'Address overview','Ağdan okundu':'Read from network','QMS bakiyesi':'QMS balance','Hesaptan gönderilen işlem sayısı (nonce)':'Outgoing transaction count (nonce)','Sözleşme kodu':'Contract code','Yok':'None','Var':'Present','Sorgulanan blok':'Block queried',
'Bu alan yalnızca yerel QMS bakiyesini gösterir. USDC gibi token bakiyeleri ve işlem geçmişi bu sürüme dahil değil.':'This shows the native QMS balance only. Token balances such as USDC and transaction history are not included in this version.',
'Explorer’da incele':'View in explorer','İşlem beklemede':'Transaction pending','Beklemede':'Pending','İşlem ağda görülüyor fakat henüz makbuz oluşmamış. Biraz sonra yeniden sorgula.':'The transaction is visible on the network but has no receipt yet. Check again shortly.',
'Gönderen':'From','Alıcı':'To','Sözleşme oluşturma':'Contract creation','İşlem başarılı':'Transaction successful','İşlem başarısız':'Transaction failed','Başarılı':'Successful','Başarısız':'Failed','Kesinleşme':'Finality','Bilgi alınamadı':'Unavailable','Blok onayı':'Block confirmations','Gönderilen QMS':'QMS sent','İşlem ücreti':'Transaction fee','Bilgi yok':'Unavailable',
'Makbuz işlemin başarısız olduğunu gösteriyor. Kesin neden bu veriden anlaşılamaz; uygulama veya cüzdan hata ayrıntısını kontrol et.':'The receipt shows that the transaction failed. This data does not reveal the exact cause; check the application or wallet error details.',
'Sorgulanıyor…':'Looking up…','Canlı ağ verisi alınıyor…':'Fetching live network data…',
'Kullanım sınırına ulaşıldı. Biraz bekleyip tekrar dene.':'Rate limit reached. Wait a moment and try again.',
'RPC sorgusu tamamlanamadı.':'The RPC request could not be completed.',
'RPC zamanında yanıt vermedi. Biraz sonra tekrar dene.':'The RPC request timed out. Please try again shortly.',
'RPC bağlantısı kurulamadı. İnternet, tarayıcı erişimi veya servis kaynaklı olabilir. Ağ durum sayfasını kontrol et.':'Could not connect to the RPC. This may be caused by your connection, browser access or the service. Check the network status page.',
'Geçerli bir blok numarası gir. Örnek: 7092 veya 0x1bb4.':'Enter a valid block number, such as 7092 or 0x1bb4.',
'Bu blok bulunamadı. Numara henüz üretilmemiş veya önceki testnete ait olabilir.':'Block not found. It may not have been produced yet or may belong to a previous testnet.',
'Adres 0x ile başlamalı ve toplam 42 karakter olmalı. Özel anahtar girme.':'The address must start with 0x and contain 42 characters. Do not enter a private key.',
'İşlem numarası 0x ile başlamalı ve toplam 66 karakter olmalı.':'The transaction hash must start with 0x and contain 66 characters.',
'İşlem bu RPC üzerinde bulunamadı. İşlem numarasını ve ağı kontrol et. İşlem henüz yayılmamış, ağdan düşmüş veya önceki testnete ait olabilir.':'Transaction not found on this RPC. Check the hash and network. It may not have propagated yet, may have been dropped or may belong to a previous testnet.',
'Tarayıcı kopyalamaya izin vermedi. Timestamp değerini seçip elle kopyalayabilirsin.':'The browser did not allow copying. Select the timestamp and copy it manually.'
};
let language='tr';try{language=localStorage.getItem('qms-language')==='en'?'en':'tr';}catch{}
const locale=()=>language==='en'?'en-US':'tr-TR';
function translate(text){if(language!=='en')return text;const trimmed=text.trim();let translated=translations[trimmed];if(translated===undefined){if(/^Blok #/.test(trimmed))translated=trimmed.replace(/^Blok #/,'Block #');else if(/^Son kontrol /.test(trimmed))translated=trimmed.replace(/^Son kontrol /,'Last checked ');else if(/^RPC HTTP \d+ yanıtı verdi\.$/.test(trimmed))translated=trimmed.replace(/RPC HTTP (\d+) yanıtı verdi\./,'RPC returned HTTP $1.');else if(trimmed.includes('Bağımsız topluluk demosu'))translated=trimmed.replace('Bağımsız topluluk demosu','Independent community demo');}return translated===undefined?text:text.replace(trimmed,translated);}
const originalNodes=new WeakMap(),originalAttrs=new WeakMap();
function applyLanguage(){observer.disconnect();document.documentElement.lang=language;document.title=translate('QMS Compass · Testnet Yardımcısı');document.querySelector('meta[name="description"]').content=language==='en'?'Explore QMS Testnet blocks, balances and transactions.':'QMS Testnet üzerinde adres, işlem ve blok bilgilerini kolayca keşfet.';
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(/^(SCRIPT|STYLE|CODE)$/.test(node.parentElement?.tagName)||node.parentElement?.closest('[data-language]'))continue;const old=originalNodes.get(node);const source=old&&node.nodeValue===old.rendered?old.source:node.nodeValue;const rendered=translate(source);originalNodes.set(node,{source,rendered});if(node.nodeValue!==rendered)node.nodeValue=rendered;}
document.querySelectorAll('[placeholder],[aria-label]').forEach(el=>{let saved=originalAttrs.get(el)||{};for(const attr of ['placeholder','aria-label']){if(!el.hasAttribute(attr))continue;const value=el.getAttribute(attr),old=saved[attr],source=old&&value===old.rendered?old.source:value;const rendered=translate(source);saved[attr]={source,rendered};if(value!==rendered)el.setAttribute(attr,rendered);}originalAttrs.set(el,saved);});
document.querySelectorAll('[data-language]').forEach(button=>{button.classList.toggle('selected',button.dataset.language===language);button.setAttribute('aria-pressed',String(button.dataset.language===language));});observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label']});}
const observer=new MutationObserver(applyLanguage);
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.language===language)return;language=button.dataset.language;try{localStorage.setItem('qms-language',language);}catch{}applyLanguage();document.dispatchEvent(new Event('qms-language-change'));}));
applyLanguage();
