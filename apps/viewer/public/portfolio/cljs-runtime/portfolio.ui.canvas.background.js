goog.provide('portfolio.ui.canvas.background');
portfolio.ui.canvas.background.default_options = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"light-mode","light-mode",-1650913509),new cljs.core.Keyword(null,"title","title",636505583),"Light (.light-mode)",new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword("background","background-color","background/background-color",1902638780),"#fff",new cljs.core.Keyword("background","document-class","background/document-class",-2052010975),"light-mode",new cljs.core.Keyword("background","body-class","background/body-class",181741863),"light-mode"], null)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"dark-mode","dark-mode",491620517),new cljs.core.Keyword(null,"title","title",636505583),"Dark (.dark-mode)",new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword("background","background-color","background/background-color",1902638780),"#111111",new cljs.core.Keyword("background","document-class","background/document-class",-2052010975),"dark-mode",new cljs.core.Keyword("background","body-class","background/body-class",181741863),"dark-mode"], null)], null)], null);
portfolio.ui.canvas.background.prepare_canvas = (function portfolio$ui$canvas$background$prepare_canvas(data,el,p__46805){
var map__46806 = p__46805;
var map__46806__$1 = cljs.core.__destructure_map(map__46806);
var background_color = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46806__$1,new cljs.core.Keyword("background","background-color","background/background-color",1902638780));
var body_class = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46806__$1,new cljs.core.Keyword("background","body-class","background/body-class",181741863));
var document_class = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46806__$1,new cljs.core.Keyword("background","document-class","background/document-class",-2052010975));
var document_data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46806__$1,new cljs.core.Keyword("background","document-data","background/document-data",-1861116962));
(portfolio.ui.components.canvas.get_iframe(el).style.backgroundColor = background_color);

var body = portfolio.ui.components.canvas.get_iframe_body(el);
var seq__46811 = cljs.core.seq(new cljs.core.Keyword(null,"options","options",99638489).cljs$core$IFn$_invoke$arity$1(data));
var chunk__46812 = null;
var count__46813 = (0);
var i__46814 = (0);
while(true){
if((i__46814 < count__46813)){
var map__46940 = chunk__46812.cljs$core$IIndexed$_nth$arity$2(null, i__46814);
var map__46940__$1 = cljs.core.__destructure_map(map__46940);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46940__$1,new cljs.core.Keyword(null,"value","value",305978217));
if(cljs.core.empty_QMARK_(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value))){
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(body_class,new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value))){
body.classList.add(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value));
} else {
body.classList.remove(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value));
}
}

if(cljs.core.empty_QMARK_(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value))){
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(document_class,new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value))){
body.parentNode.classList.add(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value));
} else {
body.parentNode.classList.remove(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value));
}
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value),document_data)){
var seq__46949_47091 = cljs.core.seq(new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value));
var chunk__46950_47092 = null;
var count__46951_47093 = (0);
var i__46952_47094 = (0);
while(true){
if((i__46952_47094 < count__46951_47093)){
var vec__46968_47096 = chunk__46950_47092.cljs$core$IIndexed$_nth$arity$2(null, i__46952_47094);
var k_47097 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46968_47096,(0),null);
var v_47098 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46968_47096,(1),null);
body.parentNode.setAttribute(["data-",cljs.core.name(k_47097)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_47098));


var G__47102 = seq__46949_47091;
var G__47103 = chunk__46950_47092;
var G__47104 = count__46951_47093;
var G__47105 = (i__46952_47094 + (1));
seq__46949_47091 = G__47102;
chunk__46950_47092 = G__47103;
count__46951_47093 = G__47104;
i__46952_47094 = G__47105;
continue;
} else {
var temp__5823__auto___47106 = cljs.core.seq(seq__46949_47091);
if(temp__5823__auto___47106){
var seq__46949_47107__$1 = temp__5823__auto___47106;
if(cljs.core.chunked_seq_QMARK_(seq__46949_47107__$1)){
var c__5525__auto___47108 = cljs.core.chunk_first(seq__46949_47107__$1);
var G__47117 = cljs.core.chunk_rest(seq__46949_47107__$1);
var G__47118 = c__5525__auto___47108;
var G__47119 = cljs.core.count(c__5525__auto___47108);
var G__47120 = (0);
seq__46949_47091 = G__47117;
chunk__46950_47092 = G__47118;
count__46951_47093 = G__47119;
i__46952_47094 = G__47120;
continue;
} else {
var vec__46972_47121 = cljs.core.first(seq__46949_47107__$1);
var k_47122 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46972_47121,(0),null);
var v_47123 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46972_47121,(1),null);
body.parentNode.setAttribute(["data-",cljs.core.name(k_47122)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_47123));


var G__47124 = cljs.core.next(seq__46949_47107__$1);
var G__47125 = null;
var G__47126 = (0);
var G__47127 = (0);
seq__46949_47091 = G__47124;
chunk__46950_47092 = G__47125;
count__46951_47093 = G__47126;
i__46952_47094 = G__47127;
continue;
}
} else {
}
}
break;
}
} else {
var seq__46979_47128 = cljs.core.seq(cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value),cljs.core.keys(document_data)));
var chunk__46980_47129 = null;
var count__46981_47130 = (0);
var i__46982_47131 = (0);
while(true){
if((i__46982_47131 < count__46981_47130)){
var vec__46992_47132 = chunk__46980_47129.cljs$core$IIndexed$_nth$arity$2(null, i__46982_47131);
var k_47133 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46992_47132,(0),null);
var v_47134 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46992_47132,(1),null);
body.parentNode.removeAttribute(["data-",cljs.core.name(k_47133)].join(''));


var G__47135 = seq__46979_47128;
var G__47136 = chunk__46980_47129;
var G__47137 = count__46981_47130;
var G__47138 = (i__46982_47131 + (1));
seq__46979_47128 = G__47135;
chunk__46980_47129 = G__47136;
count__46981_47130 = G__47137;
i__46982_47131 = G__47138;
continue;
} else {
var temp__5823__auto___47139 = cljs.core.seq(seq__46979_47128);
if(temp__5823__auto___47139){
var seq__46979_47140__$1 = temp__5823__auto___47139;
if(cljs.core.chunked_seq_QMARK_(seq__46979_47140__$1)){
var c__5525__auto___47141 = cljs.core.chunk_first(seq__46979_47140__$1);
var G__47142 = cljs.core.chunk_rest(seq__46979_47140__$1);
var G__47143 = c__5525__auto___47141;
var G__47144 = cljs.core.count(c__5525__auto___47141);
var G__47145 = (0);
seq__46979_47128 = G__47142;
chunk__46980_47129 = G__47143;
count__46981_47130 = G__47144;
i__46982_47131 = G__47145;
continue;
} else {
var vec__47000_47146 = cljs.core.first(seq__46979_47140__$1);
var k_47147 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47000_47146,(0),null);
var v_47148 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47000_47146,(1),null);
body.parentNode.removeAttribute(["data-",cljs.core.name(k_47147)].join(''));


var G__47156 = cljs.core.next(seq__46979_47140__$1);
var G__47157 = null;
var G__47158 = (0);
var G__47159 = (0);
seq__46979_47128 = G__47156;
chunk__46980_47129 = G__47157;
count__46981_47130 = G__47158;
i__46982_47131 = G__47159;
continue;
}
} else {
}
}
break;
}
}


var G__47160 = seq__46811;
var G__47161 = chunk__46812;
var G__47162 = count__46813;
var G__47163 = (i__46814 + (1));
seq__46811 = G__47160;
chunk__46812 = G__47161;
count__46813 = G__47162;
i__46814 = G__47163;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__46811);
if(temp__5823__auto__){
var seq__46811__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__46811__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__46811__$1);
var G__47165 = cljs.core.chunk_rest(seq__46811__$1);
var G__47166 = c__5525__auto__;
var G__47167 = cljs.core.count(c__5525__auto__);
var G__47168 = (0);
seq__46811 = G__47165;
chunk__46812 = G__47166;
count__46813 = G__47167;
i__46814 = G__47168;
continue;
} else {
var map__47013 = cljs.core.first(seq__46811__$1);
var map__47013__$1 = cljs.core.__destructure_map(map__47013);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47013__$1,new cljs.core.Keyword(null,"value","value",305978217));
if(cljs.core.empty_QMARK_(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value))){
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(body_class,new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value))){
body.classList.add(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value));
} else {
body.classList.remove(new cljs.core.Keyword("background","body-class","background/body-class",181741863).cljs$core$IFn$_invoke$arity$1(value));
}
}

if(cljs.core.empty_QMARK_(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value))){
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(document_class,new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value))){
body.parentNode.classList.add(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value));
} else {
body.parentNode.classList.remove(new cljs.core.Keyword("background","document-class","background/document-class",-2052010975).cljs$core$IFn$_invoke$arity$1(value));
}
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value),document_data)){
var seq__47014_47180 = cljs.core.seq(new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value));
var chunk__47015_47181 = null;
var count__47016_47182 = (0);
var i__47017_47183 = (0);
while(true){
if((i__47017_47183 < count__47016_47182)){
var vec__47033_47187 = chunk__47015_47181.cljs$core$IIndexed$_nth$arity$2(null, i__47017_47183);
var k_47188 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47033_47187,(0),null);
var v_47189 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47033_47187,(1),null);
body.parentNode.setAttribute(["data-",cljs.core.name(k_47188)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_47189));


var G__47190 = seq__47014_47180;
var G__47191 = chunk__47015_47181;
var G__47192 = count__47016_47182;
var G__47193 = (i__47017_47183 + (1));
seq__47014_47180 = G__47190;
chunk__47015_47181 = G__47191;
count__47016_47182 = G__47192;
i__47017_47183 = G__47193;
continue;
} else {
var temp__5823__auto___47194__$1 = cljs.core.seq(seq__47014_47180);
if(temp__5823__auto___47194__$1){
var seq__47014_47195__$1 = temp__5823__auto___47194__$1;
if(cljs.core.chunked_seq_QMARK_(seq__47014_47195__$1)){
var c__5525__auto___47196 = cljs.core.chunk_first(seq__47014_47195__$1);
var G__47197 = cljs.core.chunk_rest(seq__47014_47195__$1);
var G__47198 = c__5525__auto___47196;
var G__47199 = cljs.core.count(c__5525__auto___47196);
var G__47200 = (0);
seq__47014_47180 = G__47197;
chunk__47015_47181 = G__47198;
count__47016_47182 = G__47199;
i__47017_47183 = G__47200;
continue;
} else {
var vec__47045_47201 = cljs.core.first(seq__47014_47195__$1);
var k_47202 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47045_47201,(0),null);
var v_47203 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47045_47201,(1),null);
body.parentNode.setAttribute(["data-",cljs.core.name(k_47202)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(v_47203));


var G__47204 = cljs.core.next(seq__47014_47195__$1);
var G__47205 = null;
var G__47206 = (0);
var G__47207 = (0);
seq__47014_47180 = G__47204;
chunk__47015_47181 = G__47205;
count__47016_47182 = G__47206;
i__47017_47183 = G__47207;
continue;
}
} else {
}
}
break;
}
} else {
var seq__47049_47208 = cljs.core.seq(cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc,new cljs.core.Keyword("background","document-data","background/document-data",-1861116962).cljs$core$IFn$_invoke$arity$1(value),cljs.core.keys(document_data)));
var chunk__47050_47209 = null;
var count__47051_47210 = (0);
var i__47052_47211 = (0);
while(true){
if((i__47052_47211 < count__47051_47210)){
var vec__47071_47212 = chunk__47050_47209.cljs$core$IIndexed$_nth$arity$2(null, i__47052_47211);
var k_47213 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47071_47212,(0),null);
var v_47214 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47071_47212,(1),null);
body.parentNode.removeAttribute(["data-",cljs.core.name(k_47213)].join(''));


var G__47217 = seq__47049_47208;
var G__47218 = chunk__47050_47209;
var G__47219 = count__47051_47210;
var G__47220 = (i__47052_47211 + (1));
seq__47049_47208 = G__47217;
chunk__47050_47209 = G__47218;
count__47051_47210 = G__47219;
i__47052_47211 = G__47220;
continue;
} else {
var temp__5823__auto___47221__$1 = cljs.core.seq(seq__47049_47208);
if(temp__5823__auto___47221__$1){
var seq__47049_47222__$1 = temp__5823__auto___47221__$1;
if(cljs.core.chunked_seq_QMARK_(seq__47049_47222__$1)){
var c__5525__auto___47223 = cljs.core.chunk_first(seq__47049_47222__$1);
var G__47225 = cljs.core.chunk_rest(seq__47049_47222__$1);
var G__47226 = c__5525__auto___47223;
var G__47227 = cljs.core.count(c__5525__auto___47223);
var G__47228 = (0);
seq__47049_47208 = G__47225;
chunk__47050_47209 = G__47226;
count__47051_47210 = G__47227;
i__47052_47211 = G__47228;
continue;
} else {
var vec__47075_47234 = cljs.core.first(seq__47049_47222__$1);
var k_47235 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47075_47234,(0),null);
var v_47236 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47075_47234,(1),null);
body.parentNode.removeAttribute(["data-",cljs.core.name(k_47235)].join(''));


var G__47237 = cljs.core.next(seq__47049_47222__$1);
var G__47238 = null;
var G__47239 = (0);
var G__47240 = (0);
seq__47049_47208 = G__47237;
chunk__47050_47209 = G__47238;
count__47051_47210 = G__47239;
i__47052_47211 = G__47240;
continue;
}
} else {
}
}
break;
}
}


var G__47241 = cljs.core.next(seq__46811__$1);
var G__47242 = null;
var G__47243 = (0);
var G__47244 = (0);
seq__46811 = G__47241;
chunk__46812 = G__47242;
count__46813 = G__47243;
i__46814 = G__47244;
continue;
}
} else {
return null;
}
}
break;
}
});
portfolio.ui.canvas.background.create_background_tool = (function portfolio$ui$canvas$background$create_background_tool(config){
var options = (function (){var or__5002__auto__ = new cljs.core.Keyword("background","options","background/options",1180140427).cljs$core$IFn$_invoke$arity$1(config);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return portfolio.ui.canvas.background.default_options;
}
})();
return portfolio.ui.canvas.addons.create_toolbar_menu_button(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword("canvas","background","canvas/background",-533817437),new cljs.core.Keyword(null,"persist?","persist?",-1772568760),true,new cljs.core.Keyword(null,"persist-key","persist-key",892698184),cljs.core.hash(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("background","options","background/options",1180140427).cljs$core$IFn$_invoke$arity$1(config),new cljs.core.Keyword("background","default-option-id","background/default-option-id",-1599012737).cljs$core$IFn$_invoke$arity$1(config)], null)),new cljs.core.Keyword(null,"title","title",636505583),"Background",new cljs.core.Keyword(null,"icon","icon",1679606541),(function (){
phosphor.icons.load_icon_BANG_(new cljs.core.Keyword("phosphor.regular","palette","phosphor.regular/palette",-491808122),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"xmlns","xmlns",-1862095571),"http://www.w3.org/2000/svg",new cljs.core.Keyword(null,"viewBox","viewBox",-469489477),"0 0 256 256"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rect","rect",-108902628),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"width","width",-384071477),"256",new cljs.core.Keyword(null,"height","height",1025178622),"256",new cljs.core.Keyword(null,"fill","fill",883462889),"none"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"path","path",-188191168),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"d","d",1972142424),"M128,192a24,24,0,0,1,24-24h46.21a24,24,0,0,0,23.4-18.65A96.48,96.48,0,0,0,224,127.17c-.45-52.82-44.16-95.7-97-95.17a96,96,0,0,0-95,96c0,41.81,26.73,73.44,64,86.61A24,24,0,0,0,128,192Z",new cljs.core.Keyword(null,"fill","fill",883462889),"none",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"currentColor",new cljs.core.Keyword(null,"stroke-linecap","stroke-linecap",-1201103248),"round",new cljs.core.Keyword(null,"stroke-linejoin","stroke-linejoin",-1810816406),"round",new cljs.core.Keyword(null,"stroke-width","stroke-width",716836435),"16"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"circle","circle",1903212362),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"cx","cx",1272694324),"128",new cljs.core.Keyword(null,"cy","cy",755331060),"76",new cljs.core.Keyword(null,"r","r",-471384190),"12"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"circle","circle",1903212362),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"cx","cx",1272694324),"84",new cljs.core.Keyword(null,"cy","cy",755331060),"100",new cljs.core.Keyword(null,"r","r",-471384190),"12"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"circle","circle",1903212362),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"cx","cx",1272694324),"84",new cljs.core.Keyword(null,"cy","cy",755331060),"156",new cljs.core.Keyword(null,"r","r",-471384190),"12"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"circle","circle",1903212362),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"cx","cx",1272694324),"172",new cljs.core.Keyword(null,"cy","cy",755331060),"100",new cljs.core.Keyword(null,"r","r",-471384190),"12"], null)], null)], null));

return new cljs.core.Keyword("phosphor.regular","palette","phosphor.regular/palette",-491808122);
})()
,new cljs.core.Keyword(null,"options","options",99638489),(function (){var or__5002__auto__ = new cljs.core.Keyword("background","options","background/options",1180140427).cljs$core$IFn$_invoke$arity$1(config);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return options;
}
})(),new cljs.core.Keyword(null,"default-value","default-value",232220170),new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(cljs.core.first((function (){var or__5002__auto__ = (function (){var temp__5823__auto__ = new cljs.core.Keyword("background","default-option-id","background/default-option-id",-1599012737).cljs$core$IFn$_invoke$arity$1(config);
if(cljs.core.truth_(temp__5823__auto__)){
var id = temp__5823__auto__;
return cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.createAsIfByAssoc([id]),new cljs.core.Keyword(null,"id","id",-1388402092)),options);
} else {
return null;
}
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return options;
}
})())),new cljs.core.Keyword(null,"prepare-canvas","prepare-canvas",1340591613),new cljs.core.Var(function(){return portfolio.ui.canvas.background.prepare_canvas;},new cljs.core.Symbol("portfolio.ui.canvas.background","prepare-canvas","portfolio.ui.canvas.background/prepare-canvas",-1224444684,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"arglists","arglists",1661989754),new cljs.core.Keyword(null,"doc","doc",1913296891),new cljs.core.Keyword(null,"test","test",577538877)],[new cljs.core.Symbol(null,"portfolio.ui.canvas.background","portfolio.ui.canvas.background",1900476903,null),new cljs.core.Symbol(null,"prepare-canvas","prepare-canvas",-1313844156,null),"portfolio/ui/canvas/background.cljs",21,1,18,18,cljs.core.list(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"data","data",1407862150,null),new cljs.core.Symbol(null,"el","el",22330409,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("background","keys","background/keys",-1876510524),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"background-color","background-color",-2084001743,null),new cljs.core.Symbol(null,"body-class","body-class",1006967324,null),new cljs.core.Symbol(null,"document-class","document-class",915506966,null),new cljs.core.Symbol(null,"document-data","document-data",-1586333417,null)], null)], null)], null)),null,(cljs.core.truth_(portfolio.ui.canvas.background.prepare_canvas)?portfolio.ui.canvas.background.prepare_canvas.cljs$lang$test:null)]))], null));
});

//# sourceMappingURL=portfolio.ui.canvas.background.js.map
