const initialTrips=[
{id:"feb7",date:"2/7",day:"日",flyer:"strawberry_2027-02-07.png",title:"いちご狩り＆初詣＆合同誕生日会",area:"船橋・松戸・柴又方面",items:[
["10:00〜11:00","いちごガーデン'ohelo papa'（オヘロパパ）","船橋市小野田町743／047-460-9122"],
["12:00〜12:30","セブンイレブン 松戸小山店【買物】","松戸市小山495-1"],
["12:40〜14:40","柴又帝釈天【参拝・買物】","東京都葛飾区柴又"],
["15:00〜18:00","マカロニ市場 松戸店【食事・合同誕生日会】","松戸市松戸新田67-1／047-711-6136"]
],note:"一番人気・全11品ボリュームプラン 3,960円（税込）／人。乾杯ドリンク（スパークリングワイン・ハウスワイン・ソフトドリンクから選択）、選べるピッツァ、選べるパスタ、選べるパエリア、マカロニグラタン、生ハム盛り、ムールフリッツ、シーザーサラダ、市場サラダ、タコのカルパッチョ、ガーリックトースト、2種のアイスケーキ。",map:"いちごガーデン ohelo papa 船橋"},
{id:"mar14",date:"3/14",day:"日",title:"千葉鋸山編",area:"千葉県・房総方面",flyer:"nokogiri_2027-03-14.png",items:[
["9:00","湾岸幕張PA（下り）スターバックス前【集合】","千葉県千葉市美浜区幕張西2-1-4"],
["9:45","市原SA【トイレ休憩】","千葉県市原市海保中木々曽1154-1"],
["10:50〜12:00","鋸山散策・鋸山日本寺【散策】","千葉県安房郡鋸南町元名184（鋸山山頂駐車場）。大仏・羅漢・百尺観音・山頂展望台（地獄のぞき）"],
["12:15〜12:40","燈籠坂大師の切通しトンネル【散策】","千葉県富津市萩生8-2／0439-80-1291"],
["13:00〜13:40","東京湾観音【参拝】","千葉県富津市小久保1588／0439-62-1222"],
["14:00〜14:45","満天富士【昼食】","千葉県富津市川名1690-1／0439-27-1014"],
["15:15〜16:00","はちみつとミードのはちみつ工房【見学・買い物】","千葉県君津市大井305-1"],
["16:10","房総四季の蔵【買い物】","千葉県君津市三直170-1／0439-57-7011"]
],note:"湾岸線は渋滞しますので、30分位余裕をもって家を出発しましょう。",map:"鋸山 日本寺 千葉県鋸南町"},
{id:"apr18",date:"4/18",day:"日",flyer:"nasu_2027-04-18.png",title:"那須編・1日目",area:"羽生・栃木・那須塩原方面",items:[
["9:00〜9:20","東北自動車道 羽生PA（下り）スターバックス前【集合】","埼玉県羽生市"],
["10:00〜11:30","蔵の街遊覧船【散策】","栃木市倭町2-6／0287-23-2003。ワンコと一緒に舟に乗って散策"],
["12:30〜13:30","千本松牧場（ファームレストラン）【昼食】","那須塩原市千本松799／0287-36-1025"],
["14:00〜15:00","ペニーレイン 那須店【買い物】","那須町湯本656-2／0287-76-1960"],
["15:30〜16:20","もみじ谷大吊橋【散策】","那須塩原市1425-6／0287-34-1037"],
["16:30","大江戸温泉物語 わんわんリゾート 那須塩原【到着】","那須塩原市塩原705"]
],note:"宿泊先へ到着。",map:"蔵の街遊覧船 栃木市"},
{id:"apr19",date:"4/19",day:"月",flyer:"nasu_2027-04-19.png",title:"那須編・2日目",area:"那須塩原・大田原・益子・桜川方面",items:[
["9:00","大江戸温泉物語 わんわんリゾート 那須塩原【出発】","那須塩原市塩原705"],
["9:40〜10:20","道の駅 那須与一の郷【買い物】","栃木県大田原市南金丸1584-6／0287-23-8641。物産館の「ミドリヤ百年スパイス」がおすすめ"],
["11:00〜11:40","龍門の滝【散策】","栃木県那須烏山市滝414。男釜・女釜の大蛇伝説で知られる滝"],
["12:20〜13:20","壺々炉 益子焼＆カフェレストラン【昼食】","栃木県芳賀郡益子町城内坂138／0285-72-2261。テラス席はペットOK"],
["13:25〜14:00","益子笠間観光センター（益子焼窯元共販センター）【買い物】","栃木県芳賀郡益子町大字益子706-2／0285-72-4444"],
["14:30","雨引観音（雨引山楽法寺）【散策】","茨城県桜川市本木1／0296-58-5009"],
["15:30","現地解散","お疲れさまでした"]
],note:"雨引観音は坂東三十三観音霊場の第24番札所。",map:"道の駅 那須与一の郷 大田原市"},
{id:"may16",date:"5/16",day:"日",title:"三浦半島編",area:"横須賀・三浦方面",flyer:"miura_2027-05-16.png",items:[
["9:00","首都高湾岸線 大黒PA【集合】","神奈川県横浜市"],
["9:40〜10:30","横須賀ドブ板通り【散策】","駐車場：ONE PARK横須賀本町2丁目／横須賀市本町2丁目13-2"],
["10:40〜11:40","うみかぜ公園【散策】","横須賀市平成町3-23／046-826-2899"],
["12:30〜13:30","三崎港 海の幸【昼食】","三浦市三崎3-12-14／046-881-3170"],
["13:40〜14:40","うらりマルシェ【買い物】","三浦市三崎5-3-1／046-881-6721"],
["15:00〜15:30","#ジハングン ヨコスカ【散策】","北下海岸通り臨時駐車場／横須賀市野比2-9-9"],
["16:30〜17:00","くりはま花の国【散策】","横須賀市神明町1／第1駐車場／046-833-8282"]
],note:"ワンコはリードやカートを活用し、各施設のルールに従って散策。昼食・買い物の際はワンコ同伴条件を事前にご確認ください。",map:"横須賀ドブ板通り"},
{id:"jun6",date:"6/6",day:"日",flyer:"sawara_2027-06-06.png",title:"佐原編",area:"千葉県香取市方面",items:[
["10:00〜11:30","水郷佐原あやめパーク【現地入口集合】","香取市扇島1837-2／0478-56-0411"],
["11:50","東海パーキング【駐車】","香取市イ485-2"],
["12:00〜13:00","小江戸さわら舟めぐり","香取市佐原イ1730-3"],
["13:00〜14:00","Noodles Labo 香蕎庵（こうきょうあん）【昼食】","香取市佐原イ3412-1"],
["14:00〜15:00","佐原散策＆買物","cafe netemoで着物に着替え"],
["15:30〜16:00","道の駅 水の郷 佐原","香取市佐原イ3981-2"]
],note:"佐原の水郷と小江戸の町並みを満喫しましょう。",map:"水郷佐原あやめパーク 香取市"}
,
{id:"sep5",date:"9/5",day:"日",title:"梨狩り編",area:"松戸・柴又方面",flyer:"pear_2027-09-05.png",items:[
["09:50","野口農園【現地集合】","千葉県松戸市六実3丁目51-1／047-387-6639。10:00から梨狩り開始。ワンコカートのみOK"],
["11:30","しろいぬカフェ【昼食】","千葉県松戸市五香3丁目7-1／047-710-9980。チキンカレーが人気。ドッグラン併設"],
["13:30","セブンイレブン 松戸小山店【買い物】","松戸市小山495-1"],
["14:00","柴又帝釈天【参拝・散策】","東京都葛飾区柴又。お詣りと参道散策"],
["15:00","柴又駅近くで買い物","①八百勝（都内一安い八百屋） ②福茂 柴又店（焼き鳥テイクアウト5本で千円）"]
],note:"みんなで楽しい思い出をいっぱい作ろうね♪",map:"野口農園 松戸市六実"},

{id:"sep26",date:"9/26",day:"日",flyer:"九十九里成田編_行程表.webp",title:"九十九里成田編",area:"千葉県・九十九里／東金／成田方面",items:[
["8:00","湾岸幕張PA（下り）スターバックス前【集合】","千葉県千葉市美浜区浜田2-102"],
["9:00〜9:30","あられちゃん家 千葉工場直売店【買い物】","多種多様な米菓・お菓子が激安"],
["9:45〜10:15","げんきの里ひまわり【買い物】","キョンの肉販売"],
["10:30〜11:00","中里海水浴場【散策】","千葉県九十九里町・中里海岸"],
["11:30〜12:30","活き活き家 東金店【昼食】","千葉県東金市"],
["13:20〜13:50","ひこうきの丘【見学】","千葉県芝山町・成田空港周辺"],
["14:15〜16:00","成田山新勝寺【参拝・買い物】","解散場所：なごみの米屋 門前店駐車場／千葉県成田市東町622-6"],
["16:00","現地解散","お疲れさまでした"]
],note:"あられちゃん家は多種多様な米菓・お菓子が激安。げんきの里ひまわりではキョンの肉を販売しています。",map:"成田山新勝寺 千葉県成田市"}



];
const KEY="tsudoiToursV7";
let trips=loadTrips();
function deletedTripIds(){try{return JSON.parse(localStorage.getItem("tsudoiToursDeletedV1")||"[]")}catch{return[]}}
function loadTrips(){const deleted=deletedTripIds();try{const old=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem("tsudoiToursV6"));if(Array.isArray(old)&&old.length){const kept=old.filter(t=>t.id!=="sep26"&&t.id!=="sep27"&&!deleted.includes(t.id));const merged=kept.map(t=>{const fresh=initialTrips.find(x=>x.id===t.id);return fresh?{...t,...fresh}:t});initialTrips.forEach(t=>{if(!deleted.includes(t.id)&&!merged.some(x=>x.id===t.id))merged.push(t)});return merged}return initialTrips.filter(t=>!deleted.includes(t.id))}catch{return initialTrips.filter(t=>!deleted.includes(t.id))}}
function saveTrips(){localStorage.setItem(KEY,JSON.stringify(trips))}
const $=s=>document.querySelector(s), list=$("#trip-list");
function mapUrl(q){return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q)}
function renderTrips(){list.innerHTML=trips.map((t,i)=>`<button class="trip" data-trip="${i}"><span class="date"><b>${esc(t.date)}</b><small>2027年 ${esc(t.day)}</small></span><span class="trip-info"><b>${esc(t.title)}</b><small>${esc(t.area)} ・ 行程・地図・共有</small></span><span class="arrow">›</span></button>`).join("");document.querySelectorAll("[data-trip]").forEach(b=>b.addEventListener("click",()=>showTrip(+b.dataset.trip)));}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function tripText(t){return `【つどいツアーズ】${t.title}\n2027年 ${t.date}（${t.day}）／${t.area}\n${t.items.map(x=>`${x[0]} ${x[1]} ${x[2]}`).join("\n")}\n${t.note}`;}
async function shareText(text){if(navigator.share){try{await navigator.share({title:"つどいツアーズ",text});return}catch(e){if(e.name==="AbortError")return}}try{await navigator.clipboard.writeText(text);alert("共有用の文章をコピーしました。LINEなどに貼り付けて送れます。")}catch{prompt("この文章をコピーして共有してください",text)}}
function showTrip(i){const t=trips[i];$("#panel-title").textContent=t.title;$("#panel-body").innerHTML=`${t.flyer?`<img src="./${esc(t.flyer)}" alt="${esc(t.title)} 行程表" style="display:block;width:100%;height:auto;border-radius:16px;margin:0 0 16px">`:""}<p><b>2027年 ${esc(t.date)}（${esc(t.day)}）</b>　${esc(t.area)}</p><p class="subhead">旅行行程</p>${t.items.map(x=>`<div class="dayitem"><b>${esc(x[0])}　${esc(x[1])}</b><p>${esc(x[2])}</p><a class="maplink" target="_blank" rel="noopener" href="${mapUrl(x[1]+" "+x[2])}">📍 地図を開く</a></div>`).join("")}<p class="muted">${esc(t.note)}</p><a class="maplink" target="_blank" rel="noopener" href="${mapUrl(t.map)}">🗺️ 主な目的地</a><button class="action primary" id="share-trip">共有する</button>`;$("#share-trip").onclick=()=>shareText(tripText(t));$("#panel").scrollIntoView({behavior:"smooth"});}
const checklist=["リード・ハーネス","お水・食器","フード・おやつ","トイレ用品・マナー袋","カート・キャリー","ワクチン等の必要書類","タオル・ウェットティッシュ","飼い主さんの持ち物"];
function showPanel(key){let title="",body="";
if(key==="annual"){title="2027年度 年間スケジュール";body=`<div style="border-radius:18px;overflow:hidden;background:linear-gradient(145deg,#e7f7ff,#fff8e8);padding:12px;border:1px solid #d9e9e7">
<div style="text-align:center;padding:14px 5px;background:linear-gradient(110deg,#087eaa,#155b91);border-radius:14px;color:white;margin-bottom:12px">
<div style="font-size:clamp(22px,6vw,34px);font-weight:900;letter-spacing:.04em">ゆかいな仲間たち</div>
<div style="display:inline-block;margin-top:5px;padding:4px 18px;border-radius:20px;background:#ffe34d;color:#17446c;font-weight:900;font-size:20px">2027年度</div>
<div style="font-size:clamp(20px,5vw,28px);font-weight:900;color:#fff2a3;margin-top:5px">★ 年間スケジュール ★</div></div>
<div style="display:flex;flex-direction:column;gap:9px">
<div style="display:flex;align-items:center;gap:13px;background:white;border:2px solid #ef9abb;border-radius:14px;padding:12px;min-width:0"><b style="flex:0 0 66px;text-align:center;background:#e83e87;color:white;border-radius:10px;padding:12px 4px;font-size:20px">2月</b><div style="min-width:0;flex:1"><b style="font-size:18px">2/7(日)</b><div style="font-size:17px;overflow-wrap:normal">🍓 いちご狩り＆誕生日会</div></div></div>
<div style="display:flex;align-items:center;gap:13px;background:white;border:2px solid #59b96b;border-radius:14px;padding:12px;min-width:0"><b style="flex:0 0 66px;text-align:center;background:#25a64a;color:white;border-radius:10px;padding:12px 4px;font-size:20px">3月</b><div style="min-width:0;flex:1"><b style="font-size:18px">3/14(日)</b><div style="font-size:17px">⛰️ 鋸山ツアーズ</div></div></div>
<div style="display:flex;align-items:center;gap:13px;background:white;border:2px solid #e6a0c3;border-radius:14px;padding:12px;min-width:0"><b style="flex:0 0 66px;text-align:center;background:#df4b8b;color:white;border-radius:10px;padding:12px 4px;font-size:20px">4月</b><div style="min-width:0;flex:1"><b style="font-size:18px">4/18(日)〜19(月)</b><div style="font-size:17px">那須ツアーズ</div></div></div>
<div style="display:flex;align-items:center;gap:13px;background:white;border:2px solid #69bf7c;border-radius:14px;padding:12px;min-width:0"><b style="flex:0 0 66px;text-align:center;background:#279f4b;color:white;border-radius:10px;padding:12px 4px;font-size:20px">5月</b><div style="min-width:0;flex:1"><b style="font-size:18px">5/16(日)</b><div style="font-size:17px">三浦半島ツアーズ</div></div></div>
<div style="display:flex;align-items:center;gap:13px;background:white;border:2px solid #74b8e8;border-radius:14px;padding:12px;min-width:0"><b style="flex:0 0 66px;text-align:center;background:#268acb;color:white;border-radius:10px;padding:12px 4px;font-size:20px">6月</b><div style="min-width:0;flex:1"><b style="font-size:18px">6/6(日)</b><div style="font-size:17px">佐原ツアーズ</div></div></div>
<div style="display:flex;align-items:center;gap:13px;background:white;border:2px solid #e6b84f;border-radius:14px;padding:12px;min-width:0"><b style="flex:0 0 66px;text-align:center;background:#e49b16;color:white;border-radius:10px;padding:12px 4px;font-size:20px">9月</b><div style="min-width:0;flex:1"><b style="font-size:18px">9/5(日)</b><div style="font-size:17px;margin-bottom:6px">梨狩りツアーズ</div><b style="font-size:18px">9/26(日)</b><div style="font-size:17px">九十九里＆成田ツアーズ</div></div></div>
<div style="display:flex;align-items:center;gap:13px;background:white;border:2px solid #b18adf;border-radius:14px;padding:12px;min-width:0"><b style="flex:0 0 66px;text-align:center;background:#8b45c5;color:white;border-radius:10px;padding:12px 4px;font-size:20px">10月</b><div style="min-width:0;flex:1"><b style="font-size:18px">10/31(日)</b><div style="font-size:17px">🎎 寅さんサミット</div></div></div>
</div><div style="text-align:center;margin-top:13px;color:#286b4c;font-weight:800">🐾 わんこと一緒に楽しい一年を！</div></div><p class="muted">2027年度の旅行予定一覧です。詳細は「旅行予定」から確認できます。</p>`;}if(key==="checklist"){title="持ち物リスト";body=checklist.map((x,i)=>`<label class="checkrow"><input type="checkbox" data-check="${i}"> ${x}</label>`).join("")}
if(key==="dogs"){title="ワンちゃん紹介";body=`<div class="dog-list"><article class="dog-card"><img src="./dog_momo.jpg" alt="桃" loading="lazy"><b>桃</b></article><article class="dog-card"><img src="./dog_tsudoi.jpg" alt="つどい" loading="lazy"><b>つどい</b></article><article class="dog-card"><img src="./dog_ten.jpg" alt="てん" loading="lazy"><b>てん</b></article><article class="dog-card"><img src="./dog_taro.jpg" alt="タロー" loading="lazy"><b>タロー</b></article><article class="dog-card"><img src="./dog_jonjon.jpg" alt="じょんじょん" loading="lazy"><b>じょんじょん</b></article></div><p class="muted">旅の仲間たち。参加メンバーは旅行ごとに確認してください。</p>`}
if(key==="news"){title="お知らせ";body="<p>🔔 つどいツアーズへようこそ！</p><p class='muted'>集合時間・行程変更などの最新連絡は主催者からの案内をご確認ください。</p>"}
if(key==="about"){title="アプリについて";body="<p>つどいツアーズは、ワンちゃんと飼い主さんの旅行を楽しく便利にするアプリです。</p><p class='muted'>このv7は端末内保存を中心とした試作版です。参加者全員で同じデータを共有するには、別途クラウドサーバーの設定が必要です。</p>"}
if(key==="album"){title="旅行アルバム";body=`<p>写真をこの端末内に保存できます。</p><div class="toolbar"><input id="photo-input" type="file" accept="image/*" multiple><button class="action" id="clear-photos">写真を全削除</button></div><div id="photos" class="photos"></div><p class="muted">写真はこのブラウザ内に保存されます。ほかの参加者とは共有されません。</p>`}
if(key==="admin"){title="管理・バックアップ";body=`<p>旅行予定を編集したり、データをバックアップして別の端末へ引き継げます。</p><div class="toolbar"><button class="action primary" id="export-data">データを書き出す</button><label class="action">バックアップを読み込む<input id="import-data" type="file" accept="application/json" hidden></label><button class="action" id="reset-data">初期データに戻す</button></div><p class="subhead">旅行予定を編集</p><div id="edit-list"></div><p class="muted">変更はこの端末のブラウザに保存されます。読み込みは現在の旅行予定を置き換えます。</p>`}
$("#panel-title").textContent=title;$("#panel-body").innerHTML=body;$("#panel").scrollIntoView({behavior:"smooth"});
if(key==="checklist")document.querySelectorAll("[data-check]").forEach(el=>{el.checked=localStorage.getItem("ts-v4-check-"+el.dataset.check)==="1";el.onchange=()=>localStorage.setItem("ts-v4-check-"+el.dataset.check,el.checked?"1":"0")});
if(key==="album")initAlbum();if(key==="admin")initAdmin();
}
function initAdmin(){const edit=$("#edit-list");edit.innerHTML=trips.map((t,i)=>`<details><summary>${esc(t.date)}　${esc(t.title)}</summary><label class="field">旅行名<input data-f="title" data-i="${i}" value="${esc(t.title)}"></label><label class="field">日付（例：7/12）<input data-f="date" data-i="${i}" value="${esc(t.date)}"></label><label class="field">曜日<input data-f="day" data-i="${i}" value="${esc(t.day)}"></label><label class="field">エリア<input data-f="area" data-i="${i}" value="${esc(t.area)}"></label><label class="field">行程（1行に「時間｜場所｜住所」）<textarea data-f="items" data-i="${i}">${esc(t.items.map(x=>x.join("｜")).join("\n"))}</textarea></label><label class="field">備考<textarea data-f="note" data-i="${i}">${esc(t.note)}</textarea></label><label class="field">地図検索キーワード<input data-f="map" data-i="${i}" value="${esc(t.map)}"></label><button class="action primary" data-save="${i}">この旅行を保存</button> <button class="action" data-delete="${i}" style="background:#b42318;color:white;border-color:#b42318">この旅行を削除</button></details>`).join("");
edit.querySelectorAll("[data-delete]").forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.delete;const t=trips[i];if(!t)return;if(!confirm(`「${t.date} ${t.title}」を旅行予定から削除しますか？\nこの端末のアプリから表示されなくなります。`))return;const deleted=deletedTripIds();if(t.id&&!deleted.includes(t.id)){deleted.push(t.id);localStorage.setItem("tsudoiToursDeletedV1",JSON.stringify(deleted));}trips.splice(i,1);saveTrips();renderTrips();showPanel("admin");alert("旅行予定を削除しました。");});
edit.querySelectorAll("[data-save]").forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.save;const get=f=>edit.querySelector(`[data-f="${f}"][data-i="${i}"]`).value;const rows=get("items").split("\n").map(x=>x.split("｜")).filter(x=>x[0]?.trim()).map(x=>[x[0]||"",x[1]||"",x[2]||""]);trips[i]={...trips[i],title:get("title"),date:get("date"),day:get("day"),area:get("area"),items:rows,note:get("note"),map:get("map")};saveTrips();renderTrips();showPanel("admin");alert("旅行予定を保存しました。");});
$("#export-data").onclick=()=>{const blob=new Blob([JSON.stringify({version:4,trips},null,2)],{type:"application/json"});download(blob,"tsudoi-tours-backup.json")};
$("#import-data").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!Array.isArray(d.trips)||!d.trips.every(t=>t.title&&Array.isArray(t.items)))throw Error();localStorage.removeItem("tsudoiToursDeletedV1");trips=d.trips;saveTrips();renderTrips();showPanel("admin");alert("バックアップを読み込みました。");}catch{alert("読み込めないファイルです。つどいツアーズのバックアップJSONを選んでください。")}};
$("#reset-data").onclick=()=>{if(confirm("この端末の旅行予定を初期状態に戻しますか？")){localStorage.removeItem("tsudoiToursDeletedV1");trips=initialTrips;saveTrips();renderTrips();showPanel("admin")}};
}
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href)}
function initAlbum(){const req=indexedDB.open("tsudoiToursAlbumV4",1);req.onupgradeneeded=()=>req.result.createObjectStore("photos",{keyPath:"id",autoIncrement:true});req.onsuccess=()=>{const db=req.result;db.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=e=>drawPhotos(e.target.result);$("#photo-input").onchange=async e=>{for(const f of e.target.files){db.transaction("photos","readwrite").objectStore("photos").add({name:f.name,type:f.type,data:await f.arrayBuffer()})}setTimeout(()=>db.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=e=>drawPhotos(e.target.result),250)};$("#clear-photos").onclick=()=>{if(confirm("保存写真をすべて削除しますか？")){db.transaction("photos","readwrite").objectStore("photos").clear();drawPhotos([])}}}}
function drawPhotos(items){const box=$("#photos");if(!box)return;box.innerHTML="";items.forEach(p=>{const img=document.createElement("img");img.alt=p.name;img.src=URL.createObjectURL(new Blob([p.data],{type:p.type}));box.appendChild(img)})}
document.querySelectorAll("[data-panel]").forEach(b=>b.onclick=()=>showPanel(b.dataset.panel));
document.querySelectorAll("[data-nav]").forEach(b=>b.onclick=()=>{document.querySelectorAll("nav button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");if(b.dataset.nav==="trips")$("#trip-list").scrollIntoView({behavior:"smooth"});else if(b.dataset.nav!=="home")showPanel(b.dataset.nav);else window.scrollTo({top:0,behavior:"smooth"})});
renderTrips();if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
