goog.provide('game.features.auto_targetting');
game.features.auto_targetting.nearest_id = (function game$features$auto_targetting$nearest_id(pos,candidates){
var _BANG_nearest_id = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var _BANG_shortest_distance = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((1000000));
var seq__35032_36103 = cljs.core.seq(candidates);
var chunk__35033_36104 = null;
var count__35034_36105 = (0);
var i__35035_36106 = (0);
while(true){
if((i__35035_36106 < count__35034_36105)){
var vec__35056_36110 = chunk__35033_36104.cljs$core$IIndexed$_nth$arity$2(null, i__35035_36106);
var id_36111 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35056_36110,(0),null);
var value_36112 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35056_36110,(1),null);
var distance_36117 = game.features.shared.distance_from_to(pos,new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(value_36112));
if((distance_36117 < cljs.core.deref(_BANG_shortest_distance))){
cljs.core.reset_BANG_(_BANG_shortest_distance,distance_36117);

cljs.core.reset_BANG_(_BANG_nearest_id,id_36111);
} else {
}


var G__36124 = seq__35032_36103;
var G__36125 = chunk__35033_36104;
var G__36126 = count__35034_36105;
var G__36127 = (i__35035_36106 + (1));
seq__35032_36103 = G__36124;
chunk__35033_36104 = G__36125;
count__35034_36105 = G__36126;
i__35035_36106 = G__36127;
continue;
} else {
var temp__5823__auto___36128 = cljs.core.seq(seq__35032_36103);
if(temp__5823__auto___36128){
var seq__35032_36132__$1 = temp__5823__auto___36128;
if(cljs.core.chunked_seq_QMARK_(seq__35032_36132__$1)){
var c__5525__auto___36133 = cljs.core.chunk_first(seq__35032_36132__$1);
var G__36134 = cljs.core.chunk_rest(seq__35032_36132__$1);
var G__36135 = c__5525__auto___36133;
var G__36136 = cljs.core.count(c__5525__auto___36133);
var G__36137 = (0);
seq__35032_36103 = G__36134;
chunk__35033_36104 = G__36135;
count__35034_36105 = G__36136;
i__35035_36106 = G__36137;
continue;
} else {
var vec__35083_36141 = cljs.core.first(seq__35032_36132__$1);
var id_36142 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35083_36141,(0),null);
var value_36143 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35083_36141,(1),null);
var distance_36144 = game.features.shared.distance_from_to(pos,new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(value_36143));
if((distance_36144 < cljs.core.deref(_BANG_shortest_distance))){
cljs.core.reset_BANG_(_BANG_shortest_distance,distance_36144);

cljs.core.reset_BANG_(_BANG_nearest_id,id_36142);
} else {
}


var G__36150 = cljs.core.next(seq__35032_36132__$1);
var G__36151 = null;
var G__36152 = (0);
var G__36153 = (0);
seq__35032_36103 = G__36150;
chunk__35033_36104 = G__36151;
count__35034_36105 = G__36152;
i__35035_36106 = G__36153;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_nearest_id);
});
game.features.auto_targetting.auto_targetting = (function game$features$auto_targetting$auto_targetting(world,t){
var _BANG_world = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(world);
var seq__35108_36157 = cljs.core.seq(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(world));
var chunk__35113_36158 = null;
var count__35114_36159 = (0);
var i__35115_36160 = (0);
while(true){
if((i__35115_36160 < count__35114_36159)){
var vec__35608_36167 = chunk__35113_36158.cljs$core$IIndexed$_nth$arity$2(null, i__35115_36160);
var tribe_id_36168 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35608_36167,(0),null);
var tribe_36169 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35608_36167,(1),null);
var seq__35116_36180 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe_36169));
var chunk__35117_36181 = null;
var count__35118_36182 = (0);
var i__35119_36183 = (0);
while(true){
if((i__35119_36183 < count__35118_36182)){
var vec__35701_36184 = chunk__35117_36181.cljs$core$IIndexed$_nth$arity$2(null, i__35119_36183);
var ship_id_36185 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35701_36184,(0),null);
var ship_36186 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35701_36184,(1),null);
if(cljs.core.fn_QMARK_(new cljs.core.Keyword(null,"action-fn","action-fn",1914929011).cljs$core$IFn$_invoke$arity$1(ship_36186))){
var action_36194 = (function (){var fexpr__35715 = new cljs.core.Keyword(null,"action-fn","action-fn",1914929011).cljs$core$IFn$_invoke$arity$1(ship_36186);
return (fexpr__35715.cljs$core$IFn$_invoke$arity$3 ? fexpr__35715.cljs$core$IFn$_invoke$arity$3(world,tribe_id_36168,ship_id_36185) : fexpr__35715.call(null, world,tribe_id_36168,ship_id_36185));
})();
var target_36195 = (function (){var G__35716 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(action_36194);
var G__35716__$1 = (((G__35716 instanceof cljs.core.Keyword))?G__35716.fqn:null);
switch (G__35716__$1) {
case "collect-resource":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"resource","resource",251898836),new cljs.core.Keyword(null,"grade-id","grade-id",612305627),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(action_36194),new cljs.core.Keyword(null,"id","id",-1388402092),game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36186),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(action_36194),new cljs.core.Keyword(null,"resources","resources",1632806811)], null)))], null);

break;
case "visit-base":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36194),new cljs.core.Keyword(null,"id","id",-1388402092),game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36186),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35116_36180,chunk__35117_36181,count__35118_36182,i__35119_36183,seq__35108_36157,chunk__35113_36158,count__35114_36159,i__35115_36160,G__35716,G__35716__$1,action_36194,vec__35701_36184,ship_id_36185,ship_36186,vec__35608_36167,tribe_id_36168,tribe_36169,_BANG_world){
return (function (p1__35101_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(action_36194),new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__35101_SHARP_)));
});})(seq__35116_36180,chunk__35117_36181,count__35118_36182,i__35119_36183,seq__35108_36157,chunk__35113_36158,count__35114_36159,i__35115_36160,G__35716,G__35716__$1,action_36194,vec__35701_36184,ship_id_36185,ship_36186,vec__35608_36167,tribe_id_36168,tribe_36169,_BANG_world))
,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36194),new cljs.core.Keyword(null,"bases","bases",-1036892420)], null)))))], null);

break;
case "attack-ship":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"ship","ship",197863473),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36194),new cljs.core.Keyword(null,"id","id",-1388402092),(cljs.core.truth_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36194))?new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36194):game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36186),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36194),new cljs.core.Keyword(null,"ships","ships",-875113158)], null))))], null);

break;
case "attack-base":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36194),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36194)], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35716__$1)].join('')));

}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36168,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36185,new cljs.core.Keyword(null,"target","target",253001721)], null),target_36195);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36168,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36185,new cljs.core.Keyword(null,"action-title","action-title",858794780)], null),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(action_36194));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36168,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36185,new cljs.core.Keyword(null,"action-description","action-description",-2028930975)], null),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(action_36194));
} else {
}


var G__36232 = seq__35116_36180;
var G__36233 = chunk__35117_36181;
var G__36234 = count__35118_36182;
var G__36235 = (i__35119_36183 + (1));
seq__35116_36180 = G__36232;
chunk__35117_36181 = G__36233;
count__35118_36182 = G__36234;
i__35119_36183 = G__36235;
continue;
} else {
var temp__5823__auto___36236 = cljs.core.seq(seq__35116_36180);
if(temp__5823__auto___36236){
var seq__35116_36240__$1 = temp__5823__auto___36236;
if(cljs.core.chunked_seq_QMARK_(seq__35116_36240__$1)){
var c__5525__auto___36245 = cljs.core.chunk_first(seq__35116_36240__$1);
var G__36246 = cljs.core.chunk_rest(seq__35116_36240__$1);
var G__36247 = c__5525__auto___36245;
var G__36248 = cljs.core.count(c__5525__auto___36245);
var G__36249 = (0);
seq__35116_36180 = G__36246;
chunk__35117_36181 = G__36247;
count__35118_36182 = G__36248;
i__35119_36183 = G__36249;
continue;
} else {
var vec__35757_36250 = cljs.core.first(seq__35116_36240__$1);
var ship_id_36251 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35757_36250,(0),null);
var ship_36252 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35757_36250,(1),null);
if(cljs.core.fn_QMARK_(new cljs.core.Keyword(null,"action-fn","action-fn",1914929011).cljs$core$IFn$_invoke$arity$1(ship_36252))){
var action_36256 = (function (){var fexpr__35763 = new cljs.core.Keyword(null,"action-fn","action-fn",1914929011).cljs$core$IFn$_invoke$arity$1(ship_36252);
return (fexpr__35763.cljs$core$IFn$_invoke$arity$3 ? fexpr__35763.cljs$core$IFn$_invoke$arity$3(world,tribe_id_36168,ship_id_36251) : fexpr__35763.call(null, world,tribe_id_36168,ship_id_36251));
})();
var target_36257 = (function (){var G__35764 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(action_36256);
var G__35764__$1 = (((G__35764 instanceof cljs.core.Keyword))?G__35764.fqn:null);
switch (G__35764__$1) {
case "collect-resource":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"resource","resource",251898836),new cljs.core.Keyword(null,"grade-id","grade-id",612305627),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(action_36256),new cljs.core.Keyword(null,"id","id",-1388402092),game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36252),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(action_36256),new cljs.core.Keyword(null,"resources","resources",1632806811)], null)))], null);

break;
case "visit-base":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36256),new cljs.core.Keyword(null,"id","id",-1388402092),game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36252),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35116_36180,chunk__35117_36181,count__35118_36182,i__35119_36183,seq__35108_36157,chunk__35113_36158,count__35114_36159,i__35115_36160,G__35764,G__35764__$1,action_36256,vec__35757_36250,ship_id_36251,ship_36252,seq__35116_36240__$1,temp__5823__auto___36236,vec__35608_36167,tribe_id_36168,tribe_36169,_BANG_world){
return (function (p1__35101_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(action_36256),new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__35101_SHARP_)));
});})(seq__35116_36180,chunk__35117_36181,count__35118_36182,i__35119_36183,seq__35108_36157,chunk__35113_36158,count__35114_36159,i__35115_36160,G__35764,G__35764__$1,action_36256,vec__35757_36250,ship_id_36251,ship_36252,seq__35116_36240__$1,temp__5823__auto___36236,vec__35608_36167,tribe_id_36168,tribe_36169,_BANG_world))
,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36256),new cljs.core.Keyword(null,"bases","bases",-1036892420)], null)))))], null);

break;
case "attack-ship":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"ship","ship",197863473),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36256),new cljs.core.Keyword(null,"id","id",-1388402092),(cljs.core.truth_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36256))?new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36256):game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36252),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36256),new cljs.core.Keyword(null,"ships","ships",-875113158)], null))))], null);

break;
case "attack-base":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36256),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36256)], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35764__$1)].join('')));

}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36168,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36251,new cljs.core.Keyword(null,"target","target",253001721)], null),target_36257);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36168,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36251,new cljs.core.Keyword(null,"action-title","action-title",858794780)], null),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(action_36256));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36168,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36251,new cljs.core.Keyword(null,"action-description","action-description",-2028930975)], null),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(action_36256));
} else {
}


var G__36291 = cljs.core.next(seq__35116_36240__$1);
var G__36292 = null;
var G__36293 = (0);
var G__36294 = (0);
seq__35116_36180 = G__36291;
chunk__35117_36181 = G__36292;
count__35118_36182 = G__36293;
i__35119_36183 = G__36294;
continue;
}
} else {
}
}
break;
}

var G__36298 = seq__35108_36157;
var G__36299 = chunk__35113_36158;
var G__36300 = count__35114_36159;
var G__36301 = (i__35115_36160 + (1));
seq__35108_36157 = G__36298;
chunk__35113_36158 = G__36299;
count__35114_36159 = G__36300;
i__35115_36160 = G__36301;
continue;
} else {
var temp__5823__auto___36308 = cljs.core.seq(seq__35108_36157);
if(temp__5823__auto___36308){
var seq__35108_36309__$1 = temp__5823__auto___36308;
if(cljs.core.chunked_seq_QMARK_(seq__35108_36309__$1)){
var c__5525__auto___36310 = cljs.core.chunk_first(seq__35108_36309__$1);
var G__36314 = cljs.core.chunk_rest(seq__35108_36309__$1);
var G__36315 = c__5525__auto___36310;
var G__36316 = cljs.core.count(c__5525__auto___36310);
var G__36317 = (0);
seq__35108_36157 = G__36314;
chunk__35113_36158 = G__36315;
count__35114_36159 = G__36316;
i__35115_36160 = G__36317;
continue;
} else {
var vec__35806_36318 = cljs.core.first(seq__35108_36309__$1);
var tribe_id_36319 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35806_36318,(0),null);
var tribe_36320 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35806_36318,(1),null);
var seq__35109_36321 = cljs.core.seq(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe_36320));
var chunk__35110_36322 = null;
var count__35111_36323 = (0);
var i__35112_36324 = (0);
while(true){
if((i__35112_36324 < count__35111_36323)){
var vec__35966_36334 = chunk__35110_36322.cljs$core$IIndexed$_nth$arity$2(null, i__35112_36324);
var ship_id_36335 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35966_36334,(0),null);
var ship_36336 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35966_36334,(1),null);
if(cljs.core.fn_QMARK_(new cljs.core.Keyword(null,"action-fn","action-fn",1914929011).cljs$core$IFn$_invoke$arity$1(ship_36336))){
var action_36337 = (function (){var fexpr__35986 = new cljs.core.Keyword(null,"action-fn","action-fn",1914929011).cljs$core$IFn$_invoke$arity$1(ship_36336);
return (fexpr__35986.cljs$core$IFn$_invoke$arity$3 ? fexpr__35986.cljs$core$IFn$_invoke$arity$3(world,tribe_id_36319,ship_id_36335) : fexpr__35986.call(null, world,tribe_id_36319,ship_id_36335));
})();
var target_36338 = (function (){var G__35987 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(action_36337);
var G__35987__$1 = (((G__35987 instanceof cljs.core.Keyword))?G__35987.fqn:null);
switch (G__35987__$1) {
case "collect-resource":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"resource","resource",251898836),new cljs.core.Keyword(null,"grade-id","grade-id",612305627),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(action_36337),new cljs.core.Keyword(null,"id","id",-1388402092),game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36336),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(action_36337),new cljs.core.Keyword(null,"resources","resources",1632806811)], null)))], null);

break;
case "visit-base":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36337),new cljs.core.Keyword(null,"id","id",-1388402092),game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36336),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35109_36321,chunk__35110_36322,count__35111_36323,i__35112_36324,seq__35108_36157,chunk__35113_36158,count__35114_36159,i__35115_36160,G__35987,G__35987__$1,action_36337,vec__35966_36334,ship_id_36335,ship_36336,vec__35806_36318,tribe_id_36319,tribe_36320,seq__35108_36309__$1,temp__5823__auto___36308,_BANG_world){
return (function (p1__35101_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(action_36337),new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__35101_SHARP_)));
});})(seq__35109_36321,chunk__35110_36322,count__35111_36323,i__35112_36324,seq__35108_36157,chunk__35113_36158,count__35114_36159,i__35115_36160,G__35987,G__35987__$1,action_36337,vec__35966_36334,ship_id_36335,ship_36336,vec__35806_36318,tribe_id_36319,tribe_36320,seq__35108_36309__$1,temp__5823__auto___36308,_BANG_world))
,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36337),new cljs.core.Keyword(null,"bases","bases",-1036892420)], null)))))], null);

break;
case "attack-ship":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"ship","ship",197863473),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36337),new cljs.core.Keyword(null,"id","id",-1388402092),(cljs.core.truth_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36337))?new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36337):game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36336),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36337),new cljs.core.Keyword(null,"ships","ships",-875113158)], null))))], null);

break;
case "attack-base":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36337),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36337)], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35987__$1)].join('')));

}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36319,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36335,new cljs.core.Keyword(null,"target","target",253001721)], null),target_36338);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36319,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36335,new cljs.core.Keyword(null,"action-title","action-title",858794780)], null),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(action_36337));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36319,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36335,new cljs.core.Keyword(null,"action-description","action-description",-2028930975)], null),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(action_36337));
} else {
}


var G__36365 = seq__35109_36321;
var G__36366 = chunk__35110_36322;
var G__36367 = count__35111_36323;
var G__36368 = (i__35112_36324 + (1));
seq__35109_36321 = G__36365;
chunk__35110_36322 = G__36366;
count__35111_36323 = G__36367;
i__35112_36324 = G__36368;
continue;
} else {
var temp__5823__auto___36375__$1 = cljs.core.seq(seq__35109_36321);
if(temp__5823__auto___36375__$1){
var seq__35109_36376__$1 = temp__5823__auto___36375__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35109_36376__$1)){
var c__5525__auto___36377 = cljs.core.chunk_first(seq__35109_36376__$1);
var G__36378 = cljs.core.chunk_rest(seq__35109_36376__$1);
var G__36379 = c__5525__auto___36377;
var G__36380 = cljs.core.count(c__5525__auto___36377);
var G__36381 = (0);
seq__35109_36321 = G__36378;
chunk__35110_36322 = G__36379;
count__35111_36323 = G__36380;
i__35112_36324 = G__36381;
continue;
} else {
var vec__36035_36382 = cljs.core.first(seq__35109_36376__$1);
var ship_id_36383 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36035_36382,(0),null);
var ship_36384 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36035_36382,(1),null);
if(cljs.core.fn_QMARK_(new cljs.core.Keyword(null,"action-fn","action-fn",1914929011).cljs$core$IFn$_invoke$arity$1(ship_36384))){
var action_36385 = (function (){var fexpr__36041 = new cljs.core.Keyword(null,"action-fn","action-fn",1914929011).cljs$core$IFn$_invoke$arity$1(ship_36384);
return (fexpr__36041.cljs$core$IFn$_invoke$arity$3 ? fexpr__36041.cljs$core$IFn$_invoke$arity$3(world,tribe_id_36319,ship_id_36383) : fexpr__36041.call(null, world,tribe_id_36319,ship_id_36383));
})();
var target_36386 = (function (){var G__36045 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(action_36385);
var G__36045__$1 = (((G__36045 instanceof cljs.core.Keyword))?G__36045.fqn:null);
switch (G__36045__$1) {
case "collect-resource":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"resource","resource",251898836),new cljs.core.Keyword(null,"grade-id","grade-id",612305627),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(action_36385),new cljs.core.Keyword(null,"id","id",-1388402092),game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36384),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),new cljs.core.Keyword(null,"grade-id","grade-id",612305627).cljs$core$IFn$_invoke$arity$1(action_36385),new cljs.core.Keyword(null,"resources","resources",1632806811)], null)))], null);

break;
case "visit-base":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36385),new cljs.core.Keyword(null,"id","id",-1388402092),game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36384),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(((function (seq__35109_36321,chunk__35110_36322,count__35111_36323,i__35112_36324,seq__35108_36157,chunk__35113_36158,count__35114_36159,i__35115_36160,G__36045,G__36045__$1,action_36385,vec__36035_36382,ship_id_36383,ship_36384,seq__35109_36376__$1,temp__5823__auto___36375__$1,vec__35806_36318,tribe_id_36319,tribe_36320,seq__35108_36309__$1,temp__5823__auto___36308,_BANG_world){
return (function (p1__35101_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(action_36385),new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(cljs.core.second(p1__35101_SHARP_)));
});})(seq__35109_36321,chunk__35110_36322,count__35111_36323,i__35112_36324,seq__35108_36157,chunk__35113_36158,count__35114_36159,i__35115_36160,G__36045,G__36045__$1,action_36385,vec__36035_36382,ship_id_36383,ship_36384,seq__35109_36376__$1,temp__5823__auto___36375__$1,vec__35806_36318,tribe_id_36319,tribe_36320,seq__35108_36309__$1,temp__5823__auto___36308,_BANG_world))
,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36385),new cljs.core.Keyword(null,"bases","bases",-1036892420)], null)))))], null);

break;
case "attack-ship":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"ship","ship",197863473),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36385),new cljs.core.Keyword(null,"id","id",-1388402092),(cljs.core.truth_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36385))?new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36385):game.features.auto_targetting.nearest_id(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(ship_36384),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(world,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36385),new cljs.core.Keyword(null,"ships","ships",-875113158)], null))))], null);

break;
case "attack-base":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"base","base",185279322),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976),new cljs.core.Keyword(null,"tribe-id","tribe-id",-608605976).cljs$core$IFn$_invoke$arity$1(action_36385),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(action_36385)], null);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__36045__$1)].join('')));

}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36319,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36383,new cljs.core.Keyword(null,"target","target",253001721)], null),target_36386);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36319,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36383,new cljs.core.Keyword(null,"action-title","action-title",858794780)], null),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(action_36385));

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_world,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id_36319,new cljs.core.Keyword(null,"ships","ships",-875113158),ship_id_36383,new cljs.core.Keyword(null,"action-description","action-description",-2028930975)], null),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(action_36385));
} else {
}


var G__36448 = cljs.core.next(seq__35109_36376__$1);
var G__36449 = null;
var G__36450 = (0);
var G__36451 = (0);
seq__35109_36321 = G__36448;
chunk__35110_36322 = G__36449;
count__35111_36323 = G__36450;
i__35112_36324 = G__36451;
continue;
}
} else {
}
}
break;
}

var G__36452 = cljs.core.next(seq__35108_36309__$1);
var G__36453 = null;
var G__36454 = (0);
var G__36455 = (0);
seq__35108_36157 = G__36452;
chunk__35113_36158 = G__36453;
count__35114_36159 = G__36454;
i__35115_36160 = G__36455;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_world);
});

//# sourceMappingURL=game.features.auto_targetting.js.map
