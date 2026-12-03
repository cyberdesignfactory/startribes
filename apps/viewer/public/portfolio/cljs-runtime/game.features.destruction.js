goog.provide('game.features.destruction');
game.features.destruction.destruction = (function game$features$destruction$destruction(universe,t){
var _BANG_universe = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(universe);
var seq__35829_37984 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
var chunk__35830_37985 = null;
var count__35831_37986 = (0);
var i__35832_37987 = (0);
while(true){
if((i__35832_37987 < count__35831_37986)){
var vec__37223_37992 = chunk__35830_37985.cljs$core$IIndexed$_nth$arity$2(null, i__35832_37987);
var tribe_id_37993 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37223_37992,(0),null);
var tribe_37994 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37223_37992,(1),null);
var seq__37226_37997 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe_37994));
var chunk__37227_37998 = null;
var count__37228_37999 = (0);
var i__37229_38000 = (0);
while(true){
if((i__37229_38000 < count__37228_37999)){
var vec__37319_38012 = chunk__37227_37998.cljs$core$IIndexed$_nth$arity$2(null, i__37229_38000);
var base_id_38013 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37319_38012,(0),null);
var base_38014 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37319_38012,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(base_38014,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) <= 0.0)){
var seq__37327_38019 = cljs.core.seq(cljs.core.keys(new cljs.core.Keyword(null,"inv","inv",1526077438).cljs$core$IFn$_invoke$arity$1(base_38014)));
var chunk__37328_38020 = null;
var count__37329_38021 = (0);
var i__37330_38022 = (0);
while(true){
if((i__37330_38022 < count__37329_38021)){
var grade_id_38026 = chunk__37328_38020.cljs$core$IIndexed$_nth$arity$2(null, i__37330_38022);
var resource_id_38027 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38026),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38028 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_38014),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_38014,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38026], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38026,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38027], null),resource_38028);


var G__38029 = seq__37327_38019;
var G__38030 = chunk__37328_38020;
var G__38031 = count__37329_38021;
var G__38032 = (i__37330_38022 + (1));
seq__37327_38019 = G__38029;
chunk__37328_38020 = G__38030;
count__37329_38021 = G__38031;
i__37330_38022 = G__38032;
continue;
} else {
var temp__5823__auto___38033 = cljs.core.seq(seq__37327_38019);
if(temp__5823__auto___38033){
var seq__37327_38034__$1 = temp__5823__auto___38033;
if(cljs.core.chunked_seq_QMARK_(seq__37327_38034__$1)){
var c__5525__auto___38038 = cljs.core.chunk_first(seq__37327_38034__$1);
var G__38039 = cljs.core.chunk_rest(seq__37327_38034__$1);
var G__38040 = c__5525__auto___38038;
var G__38041 = cljs.core.count(c__5525__auto___38038);
var G__38042 = (0);
seq__37327_38019 = G__38039;
chunk__37328_38020 = G__38040;
count__37329_38021 = G__38041;
i__37330_38022 = G__38042;
continue;
} else {
var grade_id_38043 = cljs.core.first(seq__37327_38034__$1);
var resource_id_38044 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38043),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38045 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_38014),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_38014,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38043], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38043,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38044], null),resource_38045);


var G__38051 = cljs.core.next(seq__37327_38034__$1);
var G__38052 = null;
var G__38053 = (0);
var G__38054 = (0);
seq__37327_38019 = G__38051;
chunk__37328_38020 = G__38052;
count__37329_38021 = G__38053;
i__37330_38022 = G__38054;
continue;
}
} else {
}
}
break;
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_37993,new cljs.core.Keyword(null,"bases","bases",-1036892420)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([base_id_38013], 0));
} else {
}


var G__38059 = seq__37226_37997;
var G__38060 = chunk__37227_37998;
var G__38061 = count__37228_37999;
var G__38062 = (i__37229_38000 + (1));
seq__37226_37997 = G__38059;
chunk__37227_37998 = G__38060;
count__37228_37999 = G__38061;
i__37229_38000 = G__38062;
continue;
} else {
var temp__5823__auto___38063 = cljs.core.seq(seq__37226_37997);
if(temp__5823__auto___38063){
var seq__37226_38064__$1 = temp__5823__auto___38063;
if(cljs.core.chunked_seq_QMARK_(seq__37226_38064__$1)){
var c__5525__auto___38065 = cljs.core.chunk_first(seq__37226_38064__$1);
var G__38070 = cljs.core.chunk_rest(seq__37226_38064__$1);
var G__38071 = c__5525__auto___38065;
var G__38072 = cljs.core.count(c__5525__auto___38065);
var G__38073 = (0);
seq__37226_37997 = G__38070;
chunk__37227_37998 = G__38071;
count__37228_37999 = G__38072;
i__37229_38000 = G__38073;
continue;
} else {
var vec__37361_38075 = cljs.core.first(seq__37226_38064__$1);
var base_id_38076 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37361_38075,(0),null);
var base_38077 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37361_38075,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(base_38077,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) <= 0.0)){
var seq__37364_38087 = cljs.core.seq(cljs.core.keys(new cljs.core.Keyword(null,"inv","inv",1526077438).cljs$core$IFn$_invoke$arity$1(base_38077)));
var chunk__37365_38088 = null;
var count__37366_38089 = (0);
var i__37367_38090 = (0);
while(true){
if((i__37367_38090 < count__37366_38089)){
var grade_id_38098 = chunk__37365_38088.cljs$core$IIndexed$_nth$arity$2(null, i__37367_38090);
var resource_id_38100 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38098),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38101 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_38077),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_38077,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38098], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38098,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38100], null),resource_38101);


var G__38123 = seq__37364_38087;
var G__38124 = chunk__37365_38088;
var G__38125 = count__37366_38089;
var G__38126 = (i__37367_38090 + (1));
seq__37364_38087 = G__38123;
chunk__37365_38088 = G__38124;
count__37366_38089 = G__38125;
i__37367_38090 = G__38126;
continue;
} else {
var temp__5823__auto___38133__$1 = cljs.core.seq(seq__37364_38087);
if(temp__5823__auto___38133__$1){
var seq__37364_38134__$1 = temp__5823__auto___38133__$1;
if(cljs.core.chunked_seq_QMARK_(seq__37364_38134__$1)){
var c__5525__auto___38135 = cljs.core.chunk_first(seq__37364_38134__$1);
var G__38136 = cljs.core.chunk_rest(seq__37364_38134__$1);
var G__38137 = c__5525__auto___38135;
var G__38138 = cljs.core.count(c__5525__auto___38135);
var G__38139 = (0);
seq__37364_38087 = G__38136;
chunk__37365_38088 = G__38137;
count__37366_38089 = G__38138;
i__37367_38090 = G__38139;
continue;
} else {
var grade_id_38140 = cljs.core.first(seq__37364_38134__$1);
var resource_id_38141 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38140),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38142 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_38077),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_38077,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38140], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38140,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38141], null),resource_38142);


var G__38143 = cljs.core.next(seq__37364_38134__$1);
var G__38144 = null;
var G__38145 = (0);
var G__38146 = (0);
seq__37364_38087 = G__38143;
chunk__37365_38088 = G__38144;
count__37366_38089 = G__38145;
i__37367_38090 = G__38146;
continue;
}
} else {
}
}
break;
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_37993,new cljs.core.Keyword(null,"bases","bases",-1036892420)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([base_id_38076], 0));
} else {
}


var G__38150 = cljs.core.next(seq__37226_38064__$1);
var G__38151 = null;
var G__38152 = (0);
var G__38153 = (0);
seq__37226_37997 = G__38150;
chunk__37227_37998 = G__38151;
count__37228_37999 = G__38152;
i__37229_38000 = G__38153;
continue;
}
} else {
}
}
break;
}

var seq__37404_38154 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe_37994));
var chunk__37405_38155 = null;
var count__37406_38156 = (0);
var i__37407_38157 = (0);
while(true){
if((i__37407_38157 < count__37406_38156)){
var vec__37497_38158 = chunk__37405_38155.cljs$core$IIndexed$_nth$arity$2(null, i__37407_38157);
var ship_id_38159 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37497_38158,(0),null);
var ship_38160 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37497_38158,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship_38160,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) <= 0.0)){
var seq__37500_38161 = cljs.core.seq(cljs.core.keys(new cljs.core.Keyword(null,"inv","inv",1526077438).cljs$core$IFn$_invoke$arity$1(ship_38160)));
var chunk__37501_38162 = null;
var count__37502_38163 = (0);
var i__37503_38164 = (0);
while(true){
if((i__37503_38164 < count__37502_38163)){
var grade_id_38165 = chunk__37501_38162.cljs$core$IIndexed$_nth$arity$2(null, i__37503_38164);
var resource_id_38166 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38165),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38167 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38160),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38160,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38165], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38165,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38166], null),resource_38167);


var G__38180 = seq__37500_38161;
var G__38181 = chunk__37501_38162;
var G__38182 = count__37502_38163;
var G__38183 = (i__37503_38164 + (1));
seq__37500_38161 = G__38180;
chunk__37501_38162 = G__38181;
count__37502_38163 = G__38182;
i__37503_38164 = G__38183;
continue;
} else {
var temp__5823__auto___38188 = cljs.core.seq(seq__37500_38161);
if(temp__5823__auto___38188){
var seq__37500_38192__$1 = temp__5823__auto___38188;
if(cljs.core.chunked_seq_QMARK_(seq__37500_38192__$1)){
var c__5525__auto___38193 = cljs.core.chunk_first(seq__37500_38192__$1);
var G__38194 = cljs.core.chunk_rest(seq__37500_38192__$1);
var G__38195 = c__5525__auto___38193;
var G__38196 = cljs.core.count(c__5525__auto___38193);
var G__38197 = (0);
seq__37500_38161 = G__38194;
chunk__37501_38162 = G__38195;
count__37502_38163 = G__38196;
i__37503_38164 = G__38197;
continue;
} else {
var grade_id_38201 = cljs.core.first(seq__37500_38192__$1);
var resource_id_38202 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38201),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38203 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38160),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38160,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38201], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38201,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38202], null),resource_38203);


var G__38207 = cljs.core.next(seq__37500_38192__$1);
var G__38208 = null;
var G__38209 = (0);
var G__38210 = (0);
seq__37500_38161 = G__38207;
chunk__37501_38162 = G__38208;
count__37502_38163 = G__38209;
i__37503_38164 = G__38210;
continue;
}
} else {
}
}
break;
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_37993,new cljs.core.Keyword(null,"ships","ships",-875113158)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ship_id_38159], 0));
} else {
}


var G__38218 = seq__37404_38154;
var G__38219 = chunk__37405_38155;
var G__38220 = count__37406_38156;
var G__38221 = (i__37407_38157 + (1));
seq__37404_38154 = G__38218;
chunk__37405_38155 = G__38219;
count__37406_38156 = G__38220;
i__37407_38157 = G__38221;
continue;
} else {
var temp__5823__auto___38226 = cljs.core.seq(seq__37404_38154);
if(temp__5823__auto___38226){
var seq__37404_38228__$1 = temp__5823__auto___38226;
if(cljs.core.chunked_seq_QMARK_(seq__37404_38228__$1)){
var c__5525__auto___38229 = cljs.core.chunk_first(seq__37404_38228__$1);
var G__38231 = cljs.core.chunk_rest(seq__37404_38228__$1);
var G__38232 = c__5525__auto___38229;
var G__38233 = cljs.core.count(c__5525__auto___38229);
var G__38234 = (0);
seq__37404_38154 = G__38231;
chunk__37405_38155 = G__38232;
count__37406_38156 = G__38233;
i__37407_38157 = G__38234;
continue;
} else {
var vec__37549_38236 = cljs.core.first(seq__37404_38228__$1);
var ship_id_38237 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37549_38236,(0),null);
var ship_38238 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37549_38236,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship_38238,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) <= 0.0)){
var seq__37552_38246 = cljs.core.seq(cljs.core.keys(new cljs.core.Keyword(null,"inv","inv",1526077438).cljs$core$IFn$_invoke$arity$1(ship_38238)));
var chunk__37553_38247 = null;
var count__37554_38248 = (0);
var i__37555_38249 = (0);
while(true){
if((i__37555_38249 < count__37554_38248)){
var grade_id_38250 = chunk__37553_38247.cljs$core$IIndexed$_nth$arity$2(null, i__37555_38249);
var resource_id_38251 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38250),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38252 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38238),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38238,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38250], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38250,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38251], null),resource_38252);


var G__38259 = seq__37552_38246;
var G__38260 = chunk__37553_38247;
var G__38261 = count__37554_38248;
var G__38262 = (i__37555_38249 + (1));
seq__37552_38246 = G__38259;
chunk__37553_38247 = G__38260;
count__37554_38248 = G__38261;
i__37555_38249 = G__38262;
continue;
} else {
var temp__5823__auto___38267__$1 = cljs.core.seq(seq__37552_38246);
if(temp__5823__auto___38267__$1){
var seq__37552_38268__$1 = temp__5823__auto___38267__$1;
if(cljs.core.chunked_seq_QMARK_(seq__37552_38268__$1)){
var c__5525__auto___38269 = cljs.core.chunk_first(seq__37552_38268__$1);
var G__38273 = cljs.core.chunk_rest(seq__37552_38268__$1);
var G__38274 = c__5525__auto___38269;
var G__38275 = cljs.core.count(c__5525__auto___38269);
var G__38276 = (0);
seq__37552_38246 = G__38273;
chunk__37553_38247 = G__38274;
count__37554_38248 = G__38275;
i__37555_38249 = G__38276;
continue;
} else {
var grade_id_38277 = cljs.core.first(seq__37552_38268__$1);
var resource_id_38278 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38277),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38279 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38238),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38238,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38277], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38277,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38278], null),resource_38279);


var G__38283 = cljs.core.next(seq__37552_38268__$1);
var G__38284 = null;
var G__38285 = (0);
var G__38286 = (0);
seq__37552_38246 = G__38283;
chunk__37553_38247 = G__38284;
count__37554_38248 = G__38285;
i__37555_38249 = G__38286;
continue;
}
} else {
}
}
break;
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_37993,new cljs.core.Keyword(null,"ships","ships",-875113158)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ship_id_38237], 0));
} else {
}


var G__38289 = cljs.core.next(seq__37404_38228__$1);
var G__38291 = null;
var G__38292 = (0);
var G__38293 = (0);
seq__37404_38154 = G__38289;
chunk__37405_38155 = G__38291;
count__37406_38156 = G__38292;
i__37407_38157 = G__38293;
continue;
}
} else {
}
}
break;
}


var G__38294 = seq__35829_37984;
var G__38295 = chunk__35830_37985;
var G__38296 = count__35831_37986;
var G__38297 = (i__35832_37987 + (1));
seq__35829_37984 = G__38294;
chunk__35830_37985 = G__38295;
count__35831_37986 = G__38296;
i__35832_37987 = G__38297;
continue;
} else {
var temp__5823__auto___38298 = cljs.core.seq(seq__35829_37984);
if(temp__5823__auto___38298){
var seq__35829_38299__$1 = temp__5823__auto___38298;
if(cljs.core.chunked_seq_QMARK_(seq__35829_38299__$1)){
var c__5525__auto___38300 = cljs.core.chunk_first(seq__35829_38299__$1);
var G__38301 = cljs.core.chunk_rest(seq__35829_38299__$1);
var G__38302 = c__5525__auto___38300;
var G__38303 = cljs.core.count(c__5525__auto___38300);
var G__38304 = (0);
seq__35829_37984 = G__38301;
chunk__35830_37985 = G__38302;
count__35831_37986 = G__38303;
i__35832_37987 = G__38304;
continue;
} else {
var vec__37598_38305 = cljs.core.first(seq__35829_38299__$1);
var tribe_id_38306 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37598_38305,(0),null);
var tribe_38307 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37598_38305,(1),null);
var seq__37601_38311 = cljs.core.seq(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe_38307));
var chunk__37602_38312 = null;
var count__37603_38313 = (0);
var i__37604_38314 = (0);
while(true){
if((i__37604_38314 < count__37603_38313)){
var vec__37676_38315 = chunk__37602_38312.cljs$core$IIndexed$_nth$arity$2(null, i__37604_38314);
var base_id_38316 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37676_38315,(0),null);
var base_38317 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37676_38315,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(base_38317,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) <= 0.0)){
var seq__37682_38318 = cljs.core.seq(cljs.core.keys(new cljs.core.Keyword(null,"inv","inv",1526077438).cljs$core$IFn$_invoke$arity$1(base_38317)));
var chunk__37683_38319 = null;
var count__37684_38320 = (0);
var i__37685_38321 = (0);
while(true){
if((i__37685_38321 < count__37684_38320)){
var grade_id_38327 = chunk__37683_38319.cljs$core$IIndexed$_nth$arity$2(null, i__37685_38321);
var resource_id_38329 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38327),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38330 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_38317),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_38317,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38327], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38327,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38329], null),resource_38330);


var G__38339 = seq__37682_38318;
var G__38340 = chunk__37683_38319;
var G__38341 = count__37684_38320;
var G__38342 = (i__37685_38321 + (1));
seq__37682_38318 = G__38339;
chunk__37683_38319 = G__38340;
count__37684_38320 = G__38341;
i__37685_38321 = G__38342;
continue;
} else {
var temp__5823__auto___38346__$1 = cljs.core.seq(seq__37682_38318);
if(temp__5823__auto___38346__$1){
var seq__37682_38348__$1 = temp__5823__auto___38346__$1;
if(cljs.core.chunked_seq_QMARK_(seq__37682_38348__$1)){
var c__5525__auto___38349 = cljs.core.chunk_first(seq__37682_38348__$1);
var G__38350 = cljs.core.chunk_rest(seq__37682_38348__$1);
var G__38351 = c__5525__auto___38349;
var G__38352 = cljs.core.count(c__5525__auto___38349);
var G__38353 = (0);
seq__37682_38318 = G__38350;
chunk__37683_38319 = G__38351;
count__37684_38320 = G__38352;
i__37685_38321 = G__38353;
continue;
} else {
var grade_id_38354 = cljs.core.first(seq__37682_38348__$1);
var resource_id_38360 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38354),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38362 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_38317),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_38317,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38354], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38354,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38360], null),resource_38362);


var G__38364 = cljs.core.next(seq__37682_38348__$1);
var G__38365 = null;
var G__38366 = (0);
var G__38367 = (0);
seq__37682_38318 = G__38364;
chunk__37683_38319 = G__38365;
count__37684_38320 = G__38366;
i__37685_38321 = G__38367;
continue;
}
} else {
}
}
break;
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_38306,new cljs.core.Keyword(null,"bases","bases",-1036892420)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([base_id_38316], 0));
} else {
}


var G__38369 = seq__37601_38311;
var G__38370 = chunk__37602_38312;
var G__38371 = count__37603_38313;
var G__38372 = (i__37604_38314 + (1));
seq__37601_38311 = G__38369;
chunk__37602_38312 = G__38370;
count__37603_38313 = G__38371;
i__37604_38314 = G__38372;
continue;
} else {
var temp__5823__auto___38375__$1 = cljs.core.seq(seq__37601_38311);
if(temp__5823__auto___38375__$1){
var seq__37601_38382__$1 = temp__5823__auto___38375__$1;
if(cljs.core.chunked_seq_QMARK_(seq__37601_38382__$1)){
var c__5525__auto___38383 = cljs.core.chunk_first(seq__37601_38382__$1);
var G__38384 = cljs.core.chunk_rest(seq__37601_38382__$1);
var G__38385 = c__5525__auto___38383;
var G__38386 = cljs.core.count(c__5525__auto___38383);
var G__38387 = (0);
seq__37601_38311 = G__38384;
chunk__37602_38312 = G__38385;
count__37603_38313 = G__38386;
i__37604_38314 = G__38387;
continue;
} else {
var vec__37717_38391 = cljs.core.first(seq__37601_38382__$1);
var base_id_38392 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37717_38391,(0),null);
var base_38393 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37717_38391,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(base_38393,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) <= 0.0)){
var seq__37727_38402 = cljs.core.seq(cljs.core.keys(new cljs.core.Keyword(null,"inv","inv",1526077438).cljs$core$IFn$_invoke$arity$1(base_38393)));
var chunk__37728_38403 = null;
var count__37729_38404 = (0);
var i__37730_38405 = (0);
while(true){
if((i__37730_38405 < count__37729_38404)){
var grade_id_38410 = chunk__37728_38403.cljs$core$IIndexed$_nth$arity$2(null, i__37730_38405);
var resource_id_38411 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38410),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38412 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_38393),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_38393,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38410], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38410,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38411], null),resource_38412);


var G__38413 = seq__37727_38402;
var G__38414 = chunk__37728_38403;
var G__38415 = count__37729_38404;
var G__38416 = (i__37730_38405 + (1));
seq__37727_38402 = G__38413;
chunk__37728_38403 = G__38414;
count__37729_38404 = G__38415;
i__37730_38405 = G__38416;
continue;
} else {
var temp__5823__auto___38417__$2 = cljs.core.seq(seq__37727_38402);
if(temp__5823__auto___38417__$2){
var seq__37727_38418__$1 = temp__5823__auto___38417__$2;
if(cljs.core.chunked_seq_QMARK_(seq__37727_38418__$1)){
var c__5525__auto___38419 = cljs.core.chunk_first(seq__37727_38418__$1);
var G__38420 = cljs.core.chunk_rest(seq__37727_38418__$1);
var G__38421 = c__5525__auto___38419;
var G__38422 = cljs.core.count(c__5525__auto___38419);
var G__38423 = (0);
seq__37727_38402 = G__38420;
chunk__37728_38403 = G__38421;
count__37729_38404 = G__38422;
i__37730_38405 = G__38423;
continue;
} else {
var grade_id_38424 = cljs.core.first(seq__37727_38418__$1);
var resource_id_38425 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38424),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38426 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(base_38393),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(base_38393,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38424], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38424,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38425], null),resource_38426);


var G__38427 = cljs.core.next(seq__37727_38418__$1);
var G__38428 = null;
var G__38429 = (0);
var G__38430 = (0);
seq__37727_38402 = G__38427;
chunk__37728_38403 = G__38428;
count__37729_38404 = G__38429;
i__37730_38405 = G__38430;
continue;
}
} else {
}
}
break;
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_38306,new cljs.core.Keyword(null,"bases","bases",-1036892420)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([base_id_38392], 0));
} else {
}


var G__38431 = cljs.core.next(seq__37601_38382__$1);
var G__38432 = null;
var G__38433 = (0);
var G__38434 = (0);
seq__37601_38311 = G__38431;
chunk__37602_38312 = G__38432;
count__37603_38313 = G__38433;
i__37604_38314 = G__38434;
continue;
}
} else {
}
}
break;
}

var seq__37761_38435 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe_38307));
var chunk__37762_38436 = null;
var count__37763_38437 = (0);
var i__37764_38438 = (0);
while(true){
if((i__37764_38438 < count__37763_38437)){
var vec__37856_38439 = chunk__37762_38436.cljs$core$IIndexed$_nth$arity$2(null, i__37764_38438);
var ship_id_38440 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37856_38439,(0),null);
var ship_38441 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37856_38439,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship_38441,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) <= 0.0)){
var seq__37879_38442 = cljs.core.seq(cljs.core.keys(new cljs.core.Keyword(null,"inv","inv",1526077438).cljs$core$IFn$_invoke$arity$1(ship_38441)));
var chunk__37880_38443 = null;
var count__37881_38444 = (0);
var i__37882_38445 = (0);
while(true){
if((i__37882_38445 < count__37881_38444)){
var grade_id_38449 = chunk__37880_38443.cljs$core$IIndexed$_nth$arity$2(null, i__37882_38445);
var resource_id_38450 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38449),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38451 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38441),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38441,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38449], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38449,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38450], null),resource_38451);


var G__38465 = seq__37879_38442;
var G__38466 = chunk__37880_38443;
var G__38467 = count__37881_38444;
var G__38468 = (i__37882_38445 + (1));
seq__37879_38442 = G__38465;
chunk__37880_38443 = G__38466;
count__37881_38444 = G__38467;
i__37882_38445 = G__38468;
continue;
} else {
var temp__5823__auto___38473__$1 = cljs.core.seq(seq__37879_38442);
if(temp__5823__auto___38473__$1){
var seq__37879_38475__$1 = temp__5823__auto___38473__$1;
if(cljs.core.chunked_seq_QMARK_(seq__37879_38475__$1)){
var c__5525__auto___38476 = cljs.core.chunk_first(seq__37879_38475__$1);
var G__38478 = cljs.core.chunk_rest(seq__37879_38475__$1);
var G__38479 = c__5525__auto___38476;
var G__38480 = cljs.core.count(c__5525__auto___38476);
var G__38481 = (0);
seq__37879_38442 = G__38478;
chunk__37880_38443 = G__38479;
count__37881_38444 = G__38480;
i__37882_38445 = G__38481;
continue;
} else {
var grade_id_38486 = cljs.core.first(seq__37879_38475__$1);
var resource_id_38487 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38486),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38488 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38441),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38441,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38486], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38486,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38487], null),resource_38488);


var G__38491 = cljs.core.next(seq__37879_38475__$1);
var G__38492 = null;
var G__38493 = (0);
var G__38494 = (0);
seq__37879_38442 = G__38491;
chunk__37880_38443 = G__38492;
count__37881_38444 = G__38493;
i__37882_38445 = G__38494;
continue;
}
} else {
}
}
break;
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_38306,new cljs.core.Keyword(null,"ships","ships",-875113158)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ship_id_38440], 0));
} else {
}


var G__38499 = seq__37761_38435;
var G__38500 = chunk__37762_38436;
var G__38501 = count__37763_38437;
var G__38502 = (i__37764_38438 + (1));
seq__37761_38435 = G__38499;
chunk__37762_38436 = G__38500;
count__37763_38437 = G__38501;
i__37764_38438 = G__38502;
continue;
} else {
var temp__5823__auto___38503__$1 = cljs.core.seq(seq__37761_38435);
if(temp__5823__auto___38503__$1){
var seq__37761_38507__$1 = temp__5823__auto___38503__$1;
if(cljs.core.chunked_seq_QMARK_(seq__37761_38507__$1)){
var c__5525__auto___38508 = cljs.core.chunk_first(seq__37761_38507__$1);
var G__38509 = cljs.core.chunk_rest(seq__37761_38507__$1);
var G__38510 = c__5525__auto___38508;
var G__38511 = cljs.core.count(c__5525__auto___38508);
var G__38512 = (0);
seq__37761_38435 = G__38509;
chunk__37762_38436 = G__38510;
count__37763_38437 = G__38511;
i__37764_38438 = G__38512;
continue;
} else {
var vec__37926_38513 = cljs.core.first(seq__37761_38507__$1);
var ship_id_38514 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37926_38513,(0),null);
var ship_38515 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37926_38513,(1),null);
if((cljs.core.get.cljs$core$IFn$_invoke$arity$3(ship_38515,new cljs.core.Keyword(null,"energy","energy",129856526),1.0) <= 0.0)){
var seq__37932_38516 = cljs.core.seq(cljs.core.keys(new cljs.core.Keyword(null,"inv","inv",1526077438).cljs$core$IFn$_invoke$arity$1(ship_38515)));
var chunk__37933_38517 = null;
var count__37934_38518 = (0);
var i__37935_38519 = (0);
while(true){
if((i__37935_38519 < count__37934_38518)){
var grade_id_38520 = chunk__37933_38517.cljs$core$IIndexed$_nth$arity$2(null, i__37935_38519);
var resource_id_38521 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38520),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38522 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38515),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38515,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38520], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38520,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38521], null),resource_38522);


var G__38523 = seq__37932_38516;
var G__38524 = chunk__37933_38517;
var G__38525 = count__37934_38518;
var G__38526 = (i__37935_38519 + (1));
seq__37932_38516 = G__38523;
chunk__37933_38517 = G__38524;
count__37934_38518 = G__38525;
i__37935_38519 = G__38526;
continue;
} else {
var temp__5823__auto___38527__$2 = cljs.core.seq(seq__37932_38516);
if(temp__5823__auto___38527__$2){
var seq__37932_38528__$1 = temp__5823__auto___38527__$2;
if(cljs.core.chunked_seq_QMARK_(seq__37932_38528__$1)){
var c__5525__auto___38529 = cljs.core.chunk_first(seq__37932_38528__$1);
var G__38530 = cljs.core.chunk_rest(seq__37932_38528__$1);
var G__38531 = c__5525__auto___38529;
var G__38532 = cljs.core.count(c__5525__auto___38529);
var G__38533 = (0);
seq__37932_38516 = G__38530;
chunk__37933_38517 = G__38531;
count__37934_38518 = G__38532;
i__37935_38519 = G__38533;
continue;
} else {
var grade_id_38534 = cljs.core.first(seq__37932_38528__$1);
var resource_id_38536 = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(grade_id_38534),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand_int((1000000)))].join('');
var resource_38537 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_38515),new cljs.core.Keyword(null,"amount","amount",364489504),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ship_38515,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"inv","inv",1526077438),grade_id_38534], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_universe,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id_38534,new cljs.core.Keyword(null,"resources","resources",1632806811),resource_id_38536], null),resource_38537);


var G__38551 = cljs.core.next(seq__37932_38528__$1);
var G__38552 = null;
var G__38553 = (0);
var G__38554 = (0);
seq__37932_38516 = G__38551;
chunk__37933_38517 = G__38552;
count__37934_38518 = G__38553;
i__37935_38519 = G__38554;
continue;
}
} else {
}
}
break;
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(_BANG_universe,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_38306,new cljs.core.Keyword(null,"ships","ships",-875113158)], null),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ship_id_38514], 0));
} else {
}


var G__38556 = cljs.core.next(seq__37761_38507__$1);
var G__38557 = null;
var G__38558 = (0);
var G__38559 = (0);
seq__37761_38435 = G__38556;
chunk__37762_38436 = G__38557;
count__37763_38437 = G__38558;
i__37764_38438 = G__38559;
continue;
}
} else {
}
}
break;
}


var G__38560 = cljs.core.next(seq__35829_38299__$1);
var G__38561 = null;
var G__38562 = (0);
var G__38563 = (0);
seq__35829_37984 = G__38560;
chunk__35830_37985 = G__38561;
count__35831_37986 = G__38562;
i__35832_37987 = G__38563;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_universe);
});

//# sourceMappingURL=game.features.destruction.js.map
